// /ko/perspective?a=代號：伺服器端先放好文章標題、分享預覽與內文 (見 functions/_lib/article-handler.js)
import { articleHandler } from '../_lib/article-handler.js';

export const onRequestGet = articleHandler('ko');
