// site.js — 全站共用：手機選單、團隊彈窗、聯絡表單

(function () {
    // --- 動態內容：新聞 (news-data.js) 與觀點文章 (perspectives-data.js) ---
    // 放在這裡而不是寫在 HTML 裡，讓 Content-Security-Policy 可以禁止所有行內腳本
    if (typeof renderNews === 'function') {
        renderNews('home-news-container', 3);
        renderNews('page-news-container');
    }
    if (typeof renderPerspectives === 'function') {
        renderPerspectives('perspectives-container');
    }
    if (typeof renderArticle === 'function' && document.getElementById('article-body')) {
        renderArticle();
    }

    // --- 語言切換選單 ---
    // 切換語言時保留目前的網址參數與錨點 (例如文章頁的 ?a=代號、首頁的 #contact)
    // 點下去的當下才組網址，所以頁面載入後才點過的錨點也會帶過去
    document.querySelectorAll('.lang-menu a').forEach(link => {
        const base = link.getAttribute('href').split(/[?#]/)[0];
        const update = () => link.setAttribute('href', base + location.search + location.hash);
        update();
        ['pointerdown', 'focus', 'click'].forEach(type => link.addEventListener(type, update));
    });
    // 點選單外面或按 Esc 收起
    const langSwitches = document.querySelectorAll('.lang-switch');
    document.addEventListener('click', (e) => {
        langSwitches.forEach(d => { if (d.open && !d.contains(e.target)) d.open = false; });
    });
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        langSwitches.forEach(d => {
            if (d.open) { d.open = false; d.querySelector('summary').focus(); }
        });
    });

    // --- 手機選單 ---
    const toggle = document.querySelector('.menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (toggle && navMenu) {
        const setMenuOpen = (open) => {
            navMenu.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
        };
        toggle.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('active')));
        // 點選連結後自動收起選單
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenuOpen(false));
        });
        // 點選單外面或按 Esc 也收起
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !toggle.contains(e.target)) setMenuOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                setMenuOpen(false);
                toggle.focus();
            }
        });
    }

    // --- 團隊彈窗 (About 頁) ---
    let lastFocused = null;

    function openModal(modal) {
        lastFocused = document.activeElement;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // 禁止背景滾動
        modal.querySelector('.close').focus();
    }

    function closeModal(modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // 恢復背景滾動
        if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll('[data-modal]').forEach(trigger => {
        const modal = document.getElementById(trigger.dataset.modal);
        if (!modal) return;
        trigger.addEventListener('click', () => openModal(modal));
        // 鍵盤 Enter / 空白鍵也能開啟
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(modal);
            }
        });
    });

    document.querySelectorAll('.modal').forEach(modal => {
        // 點擊外部或 × 關閉
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('.close')) closeModal(modal);
        });
    });

    // Esc 關閉；Tab 鍵只在彈窗內循環
    document.addEventListener('keydown', (e) => {
        const openOne = document.querySelector('.modal.open');
        if (!openOne) return;
        if (e.key === 'Escape') {
            closeModal(openOne);
            return;
        }
        if (e.key === 'Tab') {
            const focusables = openOne.querySelectorAll('button, a[href]');
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        }
    });

    // --- 聯絡表單 (首頁) ---
    // 送到 /api/contact，由 functions/api/contact.js 在伺服器端驗證 Turnstile 後再轉送 Google Form
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = document.getElementById('submitBtn');
    const status = document.getElementById('formStatus');
    const btnLabel = submitBtn.textContent;

    // 表單訊息：依頁面語言 (<html lang>) 顯示；伺服器回傳 code，對應到這裡的文字
    const FORM_TEXT = {
        en: {
            verify: 'Please complete the security verification.',
            sending: 'Sending...',
            success: 'Thank you! Your message has been sent. We will get back to you shortly.',
            network: 'Network error. Please check your connection and try again.',
            invalid: 'Invalid request.',
            too_long: 'Message is too long.',
            missing: 'Please fill in all fields.',
            bad_email: 'Please enter a valid email address.',
            unavailable: 'The contact form is temporarily unavailable. Please try again later.',
            verify_failed: 'Security verification failed. Please try again.',
            send_failed: 'Sorry, your message could not be sent. Please try again later.'
        },
        zh: {
            verify: '請先完成安全驗證。',
            sending: '傳送中…',
            success: '感謝您的來信！訊息已成功送出，我們會盡快與您聯繫。',
            network: '網路連線異常，請檢查連線後再試一次。',
            invalid: '請求無效。',
            too_long: '訊息內容過長。',
            missing: '請填寫所有欄位。',
            bad_email: '請輸入有效的 Email 地址。',
            unavailable: '聯絡表單暫時無法使用，請稍後再試。',
            verify_failed: '安全驗證未通過，請再試一次。',
            send_failed: '很抱歉，訊息未能送出，請稍後再試。'
        },
        ja: {
            verify: 'セキュリティ認証を完了してください。',
            sending: '送信中…',
            success: 'お問い合わせありがとうございます。メッセージを送信しました。担当者より折り返しご連絡いたします。',
            network: 'ネットワークエラーが発生しました。接続をご確認のうえ、再度お試しください。',
            invalid: '無効なリクエストです。',
            too_long: 'メッセージが長すぎます。',
            missing: 'すべての項目をご入力ください。',
            bad_email: '有効なメールアドレスをご入力ください。',
            unavailable: '現在お問い合わせフォームをご利用いただけません。しばらくしてから再度お試しください。',
            verify_failed: 'セキュリティ認証に失敗しました。再度お試しください。',
            send_failed: '申し訳ございません。メッセージを送信できませんでした。しばらくしてから再度お試しください。'
        },
        ko: {
            verify: '보안 인증을 완료해 주세요.',
            sending: '전송 중…',
            success: '문의해 주셔서 감사합니다. 메시지가 전송되었으며, 빠른 시일 내에 연락드리겠습니다.',
            network: '네트워크 오류가 발생했습니다. 연결 상태를 확인한 후 다시 시도해 주세요.',
            invalid: '잘못된 요청입니다.',
            too_long: '메시지가 너무 깁니다.',
            missing: '모든 항목을 입력해 주세요.',
            bad_email: '올바른 이메일 주소를 입력해 주세요.',
            unavailable: '현재 문의 양식을 이용할 수 없습니다. 잠시 후 다시 시도해 주세요.',
            verify_failed: '보안 인증에 실패했습니다. 다시 시도해 주세요.',
            send_failed: '죄송합니다. 메시지를 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.'
        }
    };
    const t = FORM_TEXT[(document.documentElement.lang || 'en').slice(0, 2).toLowerCase()] || FORM_TEXT.en;

    function showStatus(message, type) {
        status.textContent = message;
        status.className = 'form-status form-full' + (type ? ' ' + type : '');
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = new FormData(form);
        if (!data.get('cf-turnstile-response')) {
            showStatus(t.verify, 'error');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = t.sending;
        showStatus('', '');

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { 'Accept': 'application/json' }
            });
            const result = await res.json().catch(() => ({}));

            if (res.ok && result.ok) {
                form.reset();
                showStatus(t.success, 'success');
            } else {
                showStatus(t[result.code] || t.send_failed, 'error');
            }
        } catch (err) {
            showStatus(t.network, 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = btnLabel;
            // Turnstile token 只能用一次，送出後重置
            if (window.turnstile) window.turnstile.reset();
        }
    });
})();
