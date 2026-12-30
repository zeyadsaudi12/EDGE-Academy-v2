const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const { chromium } = require('playwright-core');

async function main() {
    const root = path.resolve(__dirname, '../..');
    const app = express();
    for (const base of ['public/assets/dist', 'public/assets']) {
        app.use(express.static(path.join(root, base)));
        for (const dir of ['css', 'js']) {
            app.use('/' + dir, express.static(path.join(root, base, dir)));
            app.use(express.static(path.join(root, base, dir)));
        }
    }
    app.use('/imges', express.static(path.join(root, 'public/assets/images')));
    app.use('/fonts', express.static(path.join(root, 'public/assets/fonts')));
    app.get('/', (_, res) => res.sendFile(path.join(root, 'public/pages/home/index.html')));
    app.get('/admin', (_, res) => res.sendFile(path.join(root, 'public/pages/admin/admin.html')));
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    let browser;
    try {
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
        for (const width of [390, 1440]) {
            const context = await browser.newContext({ viewport: { width, height: 900 } });
            await context.addInitScript(() => sessionStorage.setItem('edge_loader_seen', '1'));
            await context.route('**/*', route => {
                const url = new URL(route.request().url());
                if (url.hostname !== '127.0.0.1') return route.abort();
                if (url.pathname.startsWith('/api/')) return route.fulfill({ json: { success: true } });
                return route.continue();
            });
            const page = await context.newPage();
            await page.goto('http://127.0.0.1:' + server.address().port + '/');
            await page.locator('#edgeLoadingScreen').waitFor({ state: 'hidden' });
            await page.locator('.home-orbit-scene img').waitFor({ state: 'visible' });
            const dimensions = await page.evaluate(() => ({
                viewport: innerWidth, width: document.documentElement.scrollWidth,
                imageLoaded: document.querySelector('.home-orbit-scene img').naturalWidth > 0
            }));
            assert.equal(dimensions.imageLoaded, true);
            assert.ok(dimensions.width <= dimensions.viewport + 2, JSON.stringify(dimensions));
            fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
            await page.screenshot({ path: path.join(root, 'reports', 'home-orbit-' + width + '.png'), animations: 'disabled' });
            await page.locator('#masarChatbotBtn').click();
            assert.equal(await page.locator('#masarChatbotBtn').getAttribute('aria-expanded'), 'true');
            await page.locator('#chatbotCloseBtn').click();
            assert.equal(await page.locator('#masarChatbotBtn').getAttribute('aria-expanded'), 'false');
            await page.locator('#masarChatbotWindow').waitFor({ state: 'hidden' });
            await context.close();
        }
        const admin = await browser.newContext({ viewport: { width: 1440, height: 900 } });
        await admin.addInitScript(() => {
            sessionStorage.setItem('edge_loader_seen', '1');
            localStorage.setItem('currentUser', JSON.stringify({ _id: 'fixture-admin', role: 'admin' }));
        });
        await admin.route('**/*', route => {
            const url = new URL(route.request().url());
            if (url.hostname !== '127.0.0.1') return route.abort();
            if (url.pathname.startsWith('/api/')) return route.fulfill({ json: { success: true } });
            return route.continue();
        });
        const adminPage = await admin.newPage();
        await adminPage.goto('http://127.0.0.1:' + server.address().port + '/admin');
        const group = adminPage.locator('.admin-nav-group').filter({ hasText: 'المحتوى التعليمي' });
        assert.equal(await group.getAttribute('open'), null);
        await group.locator('summary').click();
        assert.notEqual(await group.getAttribute('open'), null);
        await group.locator('.nav-add-course').click();
        assert.equal(await adminPage.locator('#section-add-course').isVisible(), true);
        await admin.close();
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
