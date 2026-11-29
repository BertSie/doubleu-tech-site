// functions/api/contact.js — Cloudflare Pages Function：處理聯絡表單 POST /api/contact
//
// 表單流程：瀏覽器 → /api/contact → 伺服器端驗證 Turnstile → 轉送 Google Form
// 必須在 Cloudflare 設定 Secret：TURNSTILE_SECRET_KEY
//   (Cloudflare Dashboard → Workers & Pages → 此專案 → Settings → Variables and Secrets，設定後要重新部署)
// 必須在 Cloudflare 設定 Secret：GOOGLE_FORM_URL — Google Form 的網址 (填寫頁或預先填入連結皆可)
//   表單網址只存在 Cloudflare，不寫在公開程式碼裡，機器人就無法繞過網站直接灌 Google Form

// 把任何 Google Form 網址 (viewform / 預先填入連結 / formResponse) 轉成送出用的 formResponse 網址
function toFormResponseUrl(url) {
    const match = String(url || '').match(/\/forms\/(?:u\/\d+\/)?d\/e\/([A-Za-z0-9_-]+)/);
    return match ? `https://docs.google.com/forms/d/e/${match[1]}/formResponse` : null;
}

// 網站欄位 → Google Form 欄位 ID
const FORM_FIELDS = {
    name: 'entry.685019771',
    email: 'entry.98934424',
    subject: 'entry.1262646125',
    message: 'entry.512682809'
};

const MAX_LENGTH = { name: 200, email: 200, subject: 300, message: 5000 };

// Turnstile token 只接受在這些網域取得的 (避免別的網站拿到的 token 拿來這裡用)
const ALLOWED_HOSTNAMES = ['www.doubleu-tech.com', 'doubleu-tech.com'];

const SEND_FAILED = { ok: false, code: 'send_failed', error: 'Sorry, your message could not be sent. Please try again later.' };

export async function onRequestPost(context) {
    return handleContact(context.request, context.env);
}

async function handleContact(request, env) {
    // --- 只接受從本網站送出的表單 (擋掉其他網站代送) ---
    const origin = request.headers.get('Origin');
    if (origin) {
        let sameSite = false;
        try { sameSite = new URL(origin).host === new URL(request.url).host; } catch { /* 格式錯誤視為不同網站 */ }
        if (!sameSite) return json({ ok: false, code: 'invalid', error: 'Invalid request.' }, 403);
    }

    // --- 內容過大直接拒絕 ---
    if (Number(request.headers.get('Content-Length') || 0) > 20000) {
        return json({ ok: false, code: 'too_long', error: 'Message is too long.' }, 413);
    }

    let form;
    try {
        form = await request.formData();
    } catch {
        return json({ ok: false, code: 'invalid', error: 'Invalid request.' }, 400);
    }

    // --- Honeypot：機器人填了隱藏欄位 → 假裝成功，但不轉送 ---
    if (String(form.get('b_website') || '').trim() !== '') {
        return json({ ok: true });
    }

    // --- 欄位檢查 ---
    const values = {};
    for (const key of Object.keys(FORM_FIELDS)) {
        const raw = form.get(key);
        // 只接受文字欄位 (拒絕夾帶檔案)
        if (raw !== null && typeof raw !== 'string') {
            return json({ ok: false, code: 'invalid', error: 'Invalid request.' }, 400);
        }
        // 換行統一成 \n 再算長度 (瀏覽器的 maxlength 也是這樣算)
        const value = String(raw || '').replace(/\r\n?/g, '\n').trim();
        if (!value) {
            return json({ ok: false, code: 'missing', error: 'Please fill in all fields.' }, 400);
        }
        if (value.length > MAX_LENGTH[key]) {
            return json({ ok: false, code: 'too_long', error: 'Message is too long.' }, 400);
        }
        values[key] = value;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
        return json({ ok: false, code: 'bad_email', error: 'Please enter a valid email address.' }, 400);
    }

    // --- 伺服器設定檢查 ---
    const formResponseUrl = toFormResponseUrl(env.GOOGLE_FORM_URL);
    if (!env.TURNSTILE_SECRET_KEY || !formResponseUrl) {
        console.error('TURNSTILE_SECRET_KEY or GOOGLE_FORM_URL is missing or invalid');
        return json({ ok: false, code: 'unavailable', error: 'The contact form is temporarily unavailable. Please try again later.' }, 500);
    }

    // --- Turnstile 伺服器端驗證 ---
    const verifyFailed = () => json({ ok: false, code: 'verify_failed', error: 'Security verification failed. Please try again.' }, 403);
    const token = form.get('cf-turnstile-response');
    if (typeof token !== 'string' || !token || token.length > 2048) return verifyFailed();

    let outcome;
    try {
        const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            body: new URLSearchParams({
                secret: env.TURNSTILE_SECRET_KEY,
                response: token,
                remoteip: request.headers.get('CF-Connecting-IP') || ''
            }),
            signal: AbortSignal.timeout(8000)
        });
        outcome = await verifyRes.json();
    } catch (err) {
        console.error('Turnstile verification request failed', err);
        return json(SEND_FAILED, 502);
    }
    if (!outcome || !outcome.success) {
        console.error('Turnstile verification failed', outcome && outcome['error-codes']);
        return verifyFailed();
    }
    if (!ALLOWED_HOSTNAMES.includes(outcome.hostname)) {
        console.error('Turnstile token issued for another hostname', outcome.hostname);
        return verifyFailed();
    }

    // --- 轉送 Google Form ---
    const body = new URLSearchParams();
    for (const [key, entryId] of Object.entries(FORM_FIELDS)) {
        body.set(entryId, values[key]);
    }

    try {
        const googleRes = await fetch(formResponseUrl, { method: 'POST', body, redirect: 'manual', signal: AbortSignal.timeout(10000) });
        // 被導向 Google 登入頁 = 表單權限被改成需要登入，資料其實沒有存進去
        const location = googleRes.headers.get('Location') || '';
        if (googleRes.status >= 400 || /accounts\.google\.com|ServiceLogin/i.test(location)) {
            console.error('Google Form did not accept the response', googleRes.status, location);
            return json(SEND_FAILED, 502);
        }
    } catch (err) {
        console.error('Google Form request failed', err);
        return json(SEND_FAILED, 502);
    }

    return json({ ok: true });
}

// API 回應不會套用 _headers，所以安全標頭在這裡加
function json(data, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'"
        }
    });
}