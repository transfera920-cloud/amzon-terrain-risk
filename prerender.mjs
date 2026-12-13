// 建置時把頁面內容寫進 dist/index.html，不執行 JavaScript 的爬蟲也讀得到
import {readFileSync, writeFileSync, rmSync} from 'node:fs';
import {render} from './dist-ssr/entry-server.js';

const file = 'dist/index.html';
const html = readFileSync(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error('找不到 #root，預先渲染失敗');
writeFileSync(file, html.replace(marker, () => `<div id="root">${render()}</div>`));
rmSync('dist-ssr', {recursive: true, force: true});
