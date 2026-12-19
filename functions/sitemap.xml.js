// /sitemap.xml：在靜態 sitemap.xml 後面自動加上所有已發布文章的網址 (見 functions/_lib/article-handler.js)
import { sitemapHandler } from './_lib/article-handler.js';

export const onRequestGet = sitemapHandler();
