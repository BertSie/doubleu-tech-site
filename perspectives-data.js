// perspectives-data.js — Insights 頁「Perspectives 觀點文章」的資料
//
// ===== 如何新增一篇文章 =====
// 1. 複製下面「範本」那一段 { ... }，貼到 perspectivesData 陣列的最上面 (新文章放最前面)
// 2. 填寫欄位：
//    slug       文章網址代號，只能用英文小寫、數字和 - (例如 'taiwan-odm-supply-chain')
//               文章網址會是 perspective.html?a=這個代號
//    title      標題
//    date       發布日期，格式 'YYYY-MM-DD'
//    category   分類 (例如 'Market Entry'、'Trade Shows'、'Semiconductor')
//    author     作者
//    summary    一到兩句摘要 (會顯示在列表卡片和 Google 搜尋結果)
//    published  true = 公開；false = 草稿，網站上看不到
//    cover      (選填) 封面圖，例如 'assets/images/perspectives/文章代號/cover.jpg' (建議 1200×630)
//               會顯示在文章卡片上方和文章開頭
//    body       內文，用簡單的 Markdown 寫：
//                 ## 大標題        ### 小標題
//                 - 項目符號       1. 編號清單
//                 **粗體**         *斜體*
//                 [連結文字](https://網址)
//                 ![圖片說明](assets/images/perspectives/文章代號/圖片檔名.jpg)
//                   ↑ 圖片要獨立一行；「圖片說明」會顯示在圖片下方
//                 > 引言
//               段落之間空一行。內文前後的 ` 符號不要刪掉，內文裡也不要用 ` 這個符號。
// 3. 存檔後上傳到 GitHub，網站就會自動更新
//
// ===== 範本 (複製這段) =====
// {
//     slug: 'your-article-slug',
//     title: 'Your Article Title',
//     date: '2026-12-01',
//     category: 'Market Entry',
//     author: 'Bert Sie',
//     summary: 'One or two sentences about what readers will learn.',
//     published: true,
//     body: `
// ## First heading
//
// Your first paragraph.
//
// - First point
// - Second point
// `
// },

const perspectivesData = [
    // 新文章貼在這裡
];

// ---------- 以下為顯示用程式，一般不需要修改 ----------
// 其他語言 (選填)：文章裡加 zh / ja / ko: { title, summary, body }，中文、日文、韓文版網站就會顯示翻譯；沒填就顯示英文。

const PERSP_LANG = ['zh', 'ja', 'ko'].includes((document.documentElement.lang || 'en').slice(0, 2).toLowerCase())
    ? document.documentElement.lang.slice(0, 2).toLowerCase() : 'en';

// 各語言網站的網址前綴 (canonical 用)
const PERSP_PREFIX = { en: '', zh: '/zh-tw', ja: '/ja', ko: '/ko' }[PERSP_LANG];

const PERSP_UI = {
    en: {
        emptyTitle: 'First article coming soon',
        emptyText: "Practical perspectives on entering Taiwan's tech supply chain — published monthly.",
        read: 'Read article', allNews: 'All news', allPersp: 'All perspectives',
        news: 'News', persp: 'Perspectives', notFound: 'Article not found', moved: 'This article may have moved.',
        press: 'Press Release', by: 'By', minRead: (n) => `${n} min read`, source: 'Original release:'
    },
    zh: {
        emptyTitle: '第一篇文章即將推出',
        emptyText: '進入台灣科技供應鏈的實戰觀點，每月更新。',
        read: '閱讀文章', allNews: '所有新聞', allPersp: '所有觀點文章',
        news: '新聞', persp: '觀點', notFound: '找不到這篇文章', moved: '這篇文章可能已經移動。',
        press: '新聞稿', by: '作者', minRead: (n) => `閱讀時間約 ${n} 分鐘`, source: '新聞稿原文：'
    },
    ja: {
        emptyTitle: '最初の記事を近日公開予定',
        emptyText: '台湾のテック・サプライチェーン参入に役立つ実践的な視点を、毎月お届けします。',
        read: '記事を読む', allNews: 'ニュース一覧', allPersp: 'コラム一覧',
        news: 'ニュース', persp: 'コラム', notFound: '記事が見つかりません', moved: 'この記事は移動した可能性があります。',
        press: 'プレスリリース', by: '著者：', minRead: (n) => `約${n}分で読めます`, source: 'プレスリリース原文：'
    },
    ko: {
        emptyTitle: '첫 번째 아티클이 곧 공개됩니다',
        emptyText: '대만 테크 공급망 진출을 위한 실전 인사이트를 매월 전해 드립니다.',
        read: '아티클 보기', allNews: '전체 뉴스', allPersp: '전체 아티클',
        news: '뉴스', persp: '아티클', notFound: '아티클을 찾을 수 없습니다', moved: '이 아티클은 이동되었을 수 있습니다.',
        press: '보도자료', by: '작성자', minRead: (n) => `읽는 시간 약 ${n}분`, source: '보도자료 원문:'
    }
}[PERSP_LANG];

// 取得目前語言的欄位 (沒有翻譯就用英文)
function perspText(item, field) {
    return (item[PERSP_LANG] && item[PERSP_LANG][field]) || item[field];
}

function getPublishedPerspectives() {
    return perspectivesData
        .filter(item => item.published !== false)
        .sort((a, b) => b.date.localeCompare(a.date));
}

function formatPerspectiveDate(dateStr) {
    const [y, m] = dateStr.split('-').map(Number);
    if (PERSP_LANG === 'zh') return `${y} 年 ${m} 月`;
    if (PERSP_LANG === 'ja') return `${y}年${m}月`;
    if (PERSP_LANG === 'ko') return `${y}년 ${m}월`;
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${months[m - 1]} ${y}`;
}

// 閱讀時間：英文以字數計 (每分鐘 220 字)，中日韓以字元數計 (每分鐘約 450 字)
function readingMinutes(text) {
    const words = PERSP_LANG === 'en' ? text.trim().split(/\s+/).length : text.replace(/\s+/g, '').length / 2;
    return Math.max(1, Math.round(words / 220));
}

function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 只允許 http(s)、mailto 和站內相對路徑，避免 javascript: 之類的連結
// 站內圖片 (assets/...) 一律轉成根目錄路徑，讓各語言資料夾底下的頁面也找得到
function safeUrl(url) {
    url = String(url || '').trim();
    if (/^assets\//i.test(url)) return '/' + url;
    // 外部網址 (http/https)、mailto、站內路徑 (/ 開頭但不能是 // 或 /\，那其實是外部網址)、站內頁面 (xxx.html)
    return /^(https?:\/\/[^\s]+|mailto:[^\s]+|\/(?![\/\\])[^\s]*|\.\/[^\s]*|[a-z0-9-]+\.html([?#][^\s]*)?)$/i.test(url) ? url : '#';
}

function figureHtml(src, caption) {
    const alt = escapeHtml(caption || '');
    return `<figure><img src="${escapeHtml(safeUrl(src))}" alt="${alt}" loading="lazy">${caption ? `<figcaption>${alt}</figcaption>` : ''}</figure>`;
}

// 簡易 Markdown → HTML
function markdownToHtml(md) {
    // 粗體 / 斜體只套用在文字上，不碰已產生的 HTML 標籤 (避免網址裡的 * 弄壞連結)
    const emphasis = (html) => html.split(/(<[^>]+>)/).map(part => part.startsWith('<') ? part : part
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')).join('');
    const inline = (s) => emphasis(escapeHtml(s)
        .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img src="${safeUrl(src)}" alt="${alt}" loading="lazy">`)
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, href) => {
            const url = safeUrl(href);
            const external = /^https?:\/\//i.test(url);
            return `<a href="${url}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${text}</a>`;
        }));

    let html = '';
    let para = [];
    let list = null;

    // 中日文段落換行時不要插入空格
    const joiner = PERSP_LANG === 'zh' || PERSP_LANG === 'ja' ? '' : ' ';
    const flushPara = () => {
        if (para.length) { html += `<p>${inline(para.join(joiner))}</p>`; para = []; }
    };
    const closeList = () => {
        if (list) { html += `</${list}>`; list = null; }
    };

    for (const raw of md.replace(/\r/g, '').trim().split('\n')) {
        const line = raw.trim();
        let m;

        if (!line) { flushPara(); closeList(); continue; }

        // 獨立一行的圖片 → 圖片 + 圖說
        if ((m = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
            flushPara(); closeList();
            html += figureHtml(m[2], m[1]);
            continue;
        }

        if ((m = line.match(/^(#{2,3})\s+(.*)/))) {
            flushPara(); closeList();
            const tag = m[1].length === 2 ? 'h2' : 'h3';
            html += `<${tag}>${inline(m[2])}</${tag}>`;
            continue;
        }

        if ((m = line.match(/^>\s?(.*)/))) {
            flushPara(); closeList();
            html += `<blockquote>${inline(m[1])}</blockquote>`;
            continue;
        }

        const ul = line.match(/^[-*]\s+(.*)/);
        const ol = line.match(/^\d+\.\s+(.*)/);
        if (ul || ol) {
            flushPara();
            const type = ul ? 'ul' : 'ol';
            if (list !== type) { closeList(); html += `<${type}>`; list = type; }
            html += `<li>${inline((ul || ol)[1])}</li>`;
            continue;
        }

        closeList();
        para.push(line);
    }
    flushPara();
    closeList();
    return html;
}

// Insights 頁：文章卡片列表
function renderPerspectives(containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let items = getPublishedPerspectives();
    if (limit) items = items.slice(0, limit);

    if (!items.length) {
        container.innerHTML = `
            <div class="persp-empty">
                <strong>${PERSP_UI.emptyTitle}</strong>
                ${PERSP_UI.emptyText}
            </div>`;
        return;
    }

    container.innerHTML = '<div class="persp-grid">' + items.map(item => `
        <a href="${PERSP_PREFIX}/perspective?a=${encodeURIComponent(item.slug)}" class="persp-card">
            ${item.cover ? `<img class="persp-cover" src="${escapeHtml(safeUrl(item.cover))}" alt="" loading="lazy">` : ''}
            <div class="persp-meta">${escapeHtml(item.category)} <span>· ${formatPerspectiveDate(item.date)}</span></div>
            <h3>${escapeHtml(perspText(item, 'title'))}</h3>
            <p>${escapeHtml(perspText(item, 'summary'))}</p>
            <span class="read-more-btn">${PERSP_UI.read} &rarr;</span>
        </a>`).join('') + '</div>';
}

// 在 <head> 裡新增或更新一個標籤，例如 <link rel="canonical" href="...">
function setHeadTag(tag, keyAttr, keyValue, valueAttr, value) {
    let el = document.head.querySelector(`${tag}[${keyAttr}="${keyValue}"]`);
    if (!el) {
        el = document.createElement(tag);
        el.setAttribute(keyAttr, keyValue);
        document.head.appendChild(el);
    }
    el.setAttribute(valueAttr, value);
}

// 文章頁：?a=slug 顯示觀點文章；?n=slug 顯示站內新聞稿 (news-data.js 裡有 body 的那幾則)
function renderArticle() {
    const params = new URLSearchParams(location.search);
    const isNews = params.has('n');
    const hero = document.getElementById('article-hero');
    const body = document.getElementById('article-body');

    const item = isNews
        ? (typeof newsData !== 'undefined' ? newsData.find(n => n.slug && n.body && n.slug === params.get('n')) : null)
        : getPublishedPerspectives().find(p => p.slug === params.get('a'));

    const back = isNews
        ? `<a href="${PERSP_PREFIX}/insights#news" class="read-more-btn">&larr; ${PERSP_UI.allNews}</a>`
        : `<a href="${PERSP_PREFIX}/insights#perspectives" class="read-more-btn">&larr; ${PERSP_UI.allPersp}</a>`;

    if (!item) {
        document.title = `${PERSP_UI.notFound} | Double U`;
        setHeadTag('meta', 'name', 'robots', 'content', 'noindex');
        hero.innerHTML = `
            <span class="sub-title">${isNews ? PERSP_UI.news : PERSP_UI.persp}</span>
            <h1>${PERSP_UI.notFound}</h1>
            <p class="summary">${PERSP_UI.moved} ${back}</p>`;
        body.innerHTML = '';
        return;
    }

    const title = perspText(item, 'title');
    const summary = isNews ? perspText(item, 'desc') : perspText(item, 'summary');
    const text = perspText(item, 'body');
    document.title = `${title} | Double U ${isNews ? PERSP_UI.news : PERSP_UI.persp}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', summary);

    // 正式網址 (canonical)：讓 Google 知道 www.doubleu-tech.com 才是正本，不要收錄 pages.dev 等重複網址
    const canonical = `https://www.doubleu-tech.com${PERSP_PREFIX}/perspective?${isNews ? 'n' : 'a'}=${encodeURIComponent(item.slug)}`;
    setHeadTag('link', 'rel', 'canonical', 'href', canonical);
    setHeadTag('meta', 'property', 'og:url', 'content', canonical);

    const meta = isNews
        ? `${PERSP_UI.press} <span>· ${escapeHtml(typeof newsDate === 'function' ? newsDate(item) : item.date)}</span>`
        : `${escapeHtml(item.category)} <span>· ${formatPerspectiveDate(item.date)}</span>`;
    const byline = isNews
        ? ''
        : `<p class="article-byline">${PERSP_UI.by} <strong>${escapeHtml(item.author || 'Double U')}</strong> · ${PERSP_UI.minRead(readingMinutes(text))}</p>`;

    hero.innerHTML = `
        ${back}
        <div class="persp-meta" style="margin-top: 25px;">${meta}</div>
        <h1>${escapeHtml(title)}</h1>
        <p class="summary">${escapeHtml(summary)}</p>
        ${byline}`;

    const cover = isNews ? item.image : item.cover;
    const coverAlt = isNews ? (item.imageAlt || '') : '';
    let html = cover ? figureHtml(cover, coverAlt).replace('<figure>', '<figure class="article-cover">') : '';
    html += markdownToHtml(text);
    if (isNews && item.link && item.link !== '#') {
        html += `<p class="article-source">${PERSP_UI.source} <a href="${escapeHtml(safeUrl(item.link))}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.link)}</a></p>`;
    }
    body.innerHTML = html;
}