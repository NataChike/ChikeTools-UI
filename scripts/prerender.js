import puppeteer from 'puppeteer';
import { preview } from 'vite';
import fs from 'fs';
import path from 'path';

// パスごとのtitle/descriptionをここで一元管理
const routes = [
    { path: '/', title: 'ちけの便利ツール', description: 'ちけの便利ツールは、ドラゴンクエストXなどのゲームや日常に役立つ無料ツールを提供し、管理人がブログも投稿しているサイトです。' },
    { path: '/manager-profile', title: '管理者プロフィール | ちけの便利ツール', description: 'ちけの便利ツールを運営している「ちけ」のプロフィールページです。' },
    { path: '/contact', title: 'お問い合わせ | ちけの便利ツール', description: 'ちけの便利ツールのお問い合わせページです。' },
    { path: '/privacy-policy', title: 'プライバシーポリシー | ちけの便利ツール', description: 'ちけの便利ツールのプライバシーポリシーページです。' },
    { path: '/terms', title: '利用規約 | ちけの便利ツール', description: 'ちけの便利ツールの利用規約ページです。' },
];

const server = await preview({ preview: { port: 4173 } });
const baseUrl = `http://localhost:4173`;

const browser = await puppeteer.launch({
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium-browser',
});

for (const route of routes) {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', (req) => {
        const url = req.url();
        const blocked = ['googlesyndication.com', 'doubleclick.net', 'google.com/recaptcha', 'googleadservices.com'];
        if (blocked.some((domain) => url.includes(domain))) {
            req.abort();
        } else {
            req.continue();
        }
    });

    await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 300));

    let html = await page.content();
    html = html.replace(/http:\/\/localhost:4173/g, 'https://chiketools.com');

    // Helmetのタイミング問題で重複したtitle/description/canonicalを一旦すべて除去
    html = html.replace(/<title>.*?<\/title>/g, '');
    html = html.replace(/<meta[^>]*name="description"[^>]*>/g, '');
    html = html.replace(/<link[^>]*rel="canonical"[^>]*>/g, '');

    // 正しい値だけを1セット挿入
    const canonicalUrl = `https://chiketools.com${route.path}`;
    const tags = `<title data-rh="true">${route.title}</title>\n<meta data-rh="true" name="description" content="${route.description}">\n<link data-rh="true" rel="canonical" href="${canonicalUrl}">\n`;
    html = html.replace('</head>', `${tags}</head>`);

    const outFile = route.path === '/' ? 'dist/index.html' : `dist${route.path}.html`;
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, html);

    console.log(`✔ prerendered: ${route.path}`);
    await page.close();
}

await browser.close();
await server.httpServer.close();