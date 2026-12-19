// 把 perspective.html 範本改寫成「某一篇文章」的完整頁面。
// 搜尋引擎、LinkedIn、LINE、Facebook 讀到的 HTML 就已經有正確的標題、摘要、分享圖和內文，
// 不必等瀏覽器執行 JavaScript。
// a = perspectives-data.js 的 buildArticle() 結果；這個檔案不 import 任何東西，方便在瀏覽器裡測試。

const SITE = 'https://www.doubleu-tech.com';
const OG_LOCALE = { en: 'en_US', ja: 'ja_JP', ko: 'ko_KR' };

function attr(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// 取代第一個符合的標籤；找不到就在 </head> 前補上
function upsertHeadTag(html, pattern, tag) {
    return pattern.test(html) ? html.replace(pattern, () => tag) : html.replace('</head>', () => `    ${tag}\n</head>`);
}

export function rewriteArticleHtml(html, a, opts) {
    const prefix = opts.prefix || '';

    if (!a.found) {
        html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${attr(a.pageTitle)}</title>`);
        html = upsertHeadTag(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">');
        return fillBody(html, a);
    }

    const query = `?${a.isNews ? 'n' : 'a'}=${encodeURIComponent(a.item.slug)}`;
    const image = a.image || `${SITE}/assets/images/og-image.png`;

    html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${attr(a.pageTitle)}</title>`);
    html = upsertHeadTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${attr(a.summary)}">`);

    // 各語言版本：拿掉範本裡指向空白文章頁的 hreflang，換成這篇文章實際有的語言
    html = html.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*">\r?\n?/g, '');
    const alt = a.alternates.map(x => `<link rel="alternate" hreflang="${x.lang}" href="${attr(x.url)}">`);
    alt.push(`<link rel="alternate" hreflang="x-default" href="${attr(a.alternates[0].url)}">`);
    const head = [
        `<link rel="canonical" href="${attr(a.canonical)}">`,
        ...alt,
        `<meta property="og:url" content="${attr(a.canonical)}">`,
        `<meta property="og:description" content="${attr(a.summary)}">`,
        `<meta name="twitter:title" content="${attr(a.title)}">`,
        `<meta name="twitter:description" content="${attr(a.summary)}">`,
        `<meta name="twitter:image" content="${attr(image)}">`,
        `<script type="application/ld+json">${jsonLd(a, image)}</script>`
    ];
    if (a.datePublished) head.push(`<meta property="article:published_time" content="${a.datePublished}">`);
    html = html.replace(/<link rel="canonical"[^>]*>\s*/g, '').replace(/<meta property="og:(url|description)"[^>]*>\s*/g, '');
    html = html.replace('</head>', () => '    ' + head.join('\n    ') + '\n</head>');

    html = html.replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${attr(a.title)}">`);
    html = html.replace(/<meta property="og:image"[^>]*>/, () => `<meta property="og:image" content="${attr(image)}">`);
    html = html.replace(/<meta property="og:locale" [^>]*>/, () => `<meta property="og:locale" content="${OG_LOCALE[a.lang] || 'en_US'}">`);

    // 語言切換選單直接帶上文章代號 (不用等 JavaScript)
    html = html.replace(/(<ul class="lang-menu">[\s\S]*?<\/ul>)/, (menu) =>
        menu.replace(/href="((?:\/ja|\/ko)?\/perspective)"/g, (m, p) => `href="${p}${query}"`));

    return fillBody(html, a);
}

function fillBody(html, a) {
    html = html.replace(/(<div class="container" id="article-hero">)(<\/div>)/, (m, open, close) => open + a.heroHtml + '\n    ' + close);
    html = html.replace(/(<article class="article-body" id="article-body">)(<\/article>)/, (m, open, close) => open + a.bodyHtml + close);
    return html;
}

function jsonLd(a, image) {
    const data = {
        '@context': 'https://schema.org',
        '@type': a.isNews ? 'NewsArticle' : 'BlogPosting',
        headline: a.title,
        description: a.summary,
        image: [image],
        inLanguage: a.lang,
        mainEntityOfPage: a.canonical,
        url: a.canonical,
        publisher: {
            '@type': 'Organization',
            '@id': `${SITE}/#organization`,
            name: 'Double U',
            logo: { '@type': 'ImageObject', url: `${SITE}/assets/images/icon-512.png` }
        }
    };
    if (a.datePublished) data.datePublished = a.datePublished;
    if (a.author) data.author = { '@type': a.author === 'Double U' ? 'Organization' : 'Person', name: a.author };
    // 避免內容裡出現 </script> 提早結束標籤
    return JSON.stringify(data).replace(/</g, '\\u003c');
}

// sitemap.xml 要加的文章網址 (每種語言一筆，彼此標註 hreflang)
// articles = buildArticle() 結果的陣列 (英文版即可，各語言網址在 alternates 裡)
export function sitemapEntries(articles) {
    const xml = (s) => attr(s).replace(/'/g, '&apos;');
    const out = [];
    for (const a of articles) {
        if (!a.found) continue;
        const links = a.alternates.map(x => `      <xhtml:link rel="alternate" hreflang="${x.lang}" href="${xml(x.url)}"/>`);
        links.push(`      <xhtml:link rel="alternate" hreflang="x-default" href="${xml(a.alternates[0].url)}"/>`);
        for (const x of a.alternates) {
            out.push([
                '   <url>',
                `      <loc>${xml(x.url)}</loc>`,
                ...links,
                a.datePublished ? `      <lastmod>${a.datePublished}</lastmod>` : '',
                '      <changefreq>yearly</changefreq>',
                `      <priority>${x.lang === 'en' ? '0.8' : '0.7'}</priority>`,
                '   </url>'
            ].filter(Boolean).join('\n'));
        }
    }
    return out.join('\n');
}

// 空白文章頁 (沒有 ?a= 或 ?n=) 不需要被搜尋引擎收錄
export function noindexBlankPage(html) {
    return upsertHeadTag(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">');
}
