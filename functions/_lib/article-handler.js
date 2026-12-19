// 文章頁 (/perspective?a=代號、/perspective?n=代號，以及 /ja/、/ko/ 版本) 的伺服器端處理
// 資料直接讀網站上的 perspectives-data.js 與 news-data.js：新增文章、推上 GitHub 後自動生效，不必另外產生頁面。
import persp from '../../perspectives-data.js';
import news from '../../news-data.js';
import { rewriteArticleHtml, noindexBlankPage, sitemapEntries } from './article-seo.js';

const PREFIX = { en: '', ja: '/ja', ko: '/ko' };

function build(lang, kind, slug) {
    return persp.buildArticle({ lang, kind, slug, news: news.newsData, newsDateFn: news.newsDate });
}

function htmlResponse(body, res, status) {
    const headers = new Headers(res.headers);
    headers.delete('content-length');
    headers.delete('etag');
    return new Response(body, { status, headers });
}

export function articleHandler(lang) {
    return async (context) => {
        const res = await context.next();
        try {
            if (res.status !== 200 || !(res.headers.get('content-type') || '').includes('text/html')) return res;
            const url = new URL(context.request.url);
            const kind = url.searchParams.has('n') ? 'n' : (url.searchParams.has('a') ? 'a' : '');
            const template = await res.clone().text();

            if (!kind) return htmlResponse(noindexBlankPage(template), res, 200);

            const a = build(lang, kind, url.searchParams.get(kind));
            return htmlResponse(rewriteArticleHtml(template, a, { prefix: PREFIX[lang] }), res, a.found ? 200 : 404);
        } catch (err) {
            // 出錯時退回原本的靜態頁 (瀏覽器端 JavaScript 仍會正常顯示文章)
            console.error('article render failed', err);
            return res;
        }
    };
}

export function sitemapHandler() {
    return async (context) => {
        const res = await context.next();
        try {
            if (res.status !== 200) return res;
            const xml = await res.clone().text();
            const articles = [
                ...persp.getPublishedPerspectives().map(p => build('en', 'a', p.slug)),
                ...news.newsData.filter(n => n.slug && n.body).map(n => build('en', 'n', n.slug))
            ];
            const entries = sitemapEntries(articles);
            if (!entries) return res;
            return htmlResponse(xml.replace('</urlset>', () => entries + '\n</urlset>'), res, 200);
        } catch (err) {
            console.error('sitemap render failed', err);
            return res;
        }
    };
}
