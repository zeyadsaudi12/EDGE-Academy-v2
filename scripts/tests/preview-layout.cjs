// Local UI preview with fixture data. Set CHROME_PATH to use an installed Chrome.
const express = require('express');
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const registry = require('../../config/page-registry.json');
const app = express();

for (const directory of ['js', 'css']) {
    for (const base of ['public/assets/dist', 'public/assets']) {
        const folder = path.join(root, base, directory);
        app.use('/' + directory, express.static(folder, { redirect: false }));
        app.use(express.static(folder, { redirect: false }));
    }
}
app.use('/imges', express.static(path.join(root, 'public/assets/images')));
app.use('/fonts', express.static(path.join(root, 'public/assets/fonts')));
app.get('/:page', (req, res) => {
    const relative = registry[req.params.page];
    if (!relative) return res.sendStatus(404);
    res.sendFile(path.join(root, 'public/pages', relative));
});
app.get('/', (req, res) => res.sendFile(path.join(root, 'public/pages', registry.index)));

async function main() {
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    let browser;
    try {
        const port = server.address().port;
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: true });
        const results = [];
        for (const width of [320, 390, 768, 1440]) {
            const names = Object.keys(registry);
            for (let i = 0; i < names.length; i += 4) {
                await Promise.all(names.slice(i, i + 4).map(async name => {
                    const role = name === 'admin' ? 'admin' : name === 'teacher-dashboard' ? 'teacher'
                        : name.startsWith('assistant') ? 'assistant' : 'student';
                    const context = await browser.newContext({ viewport: { width, height: 800 } });
                    await context.addInitScript(role => {
                        localStorage.setItem('currentUser', JSON.stringify({
                            _id: '000000000000000000000001', name: 'طالب تجريبي',
                            email: 'student@example.com', role
                        }));
                        sessionStorage.setItem('edge_loader_seen', '1');
                    }, role);
                    await context.route('**/*', route => {
                        const url = new URL(route.request().url());
                        if (url.hostname !== '127.0.0.1') return route.abort();
                        if (/^\/api\/(users|codes|videos|teachers|courses)$/.test(url.pathname)) {
                            return route.fulfill({ json: [] });
                        }
                        if (url.pathname.includes('/api/')) return route.fulfill({
                            json: { success: true, data: [], tickets: [], courses: [], teachers: [],
                                user: { _id: '000000000000000000000001', role } }
                        });
                        return route.continue();
                    });
                    const page = await context.newPage();
                    const errors = [];
                    page.on('pageerror', error => errors.push(error.message));
                    try {
                        await page.goto('http://127.0.0.1:' + port + '/' + name, { waitUntil: 'domcontentloaded', timeout: 15000 });
                        await page.waitForTimeout(250);
                        let formOpened = null;
                        if (name === 'support') {
                            await page.locator('#newTicketButton').click({ timeout: 4000 });
                            formOpened = await page.locator('#newTicketForm').isVisible();
                        }
                        const dimensions = await page.evaluate(() => ({
                            viewport: innerWidth,
                            documentWidth: document.documentElement.scrollWidth
                        }));
                        const actual = new URL(page.url()).pathname;
                        results.push({ name, width, actual, redirected: actual !== '/' + name, ...dimensions, formOpened, errors });
                    } catch (error) {
                        results.push({ name, width, error: error.message, errors });
                    } finally {
                        await context.close();
                    }
                }));
            }
        }
        const output = path.join(root, 'reports/layout-preview.json');
        fs.mkdirSync(path.dirname(output), { recursive: true });
        fs.writeFileSync(output, JSON.stringify(results.sort((a, b) => a.name.localeCompare(b.name) || a.width - b.width), null, 2) + '\n');
        const issues = results.filter(r => r.error || r.errors.length || r.documentWidth > r.width + 2 || r.formOpened === false);
        const redirects = results.filter(r => r.redirected).length;
        console.log(results.length + ' previews, ' + issues.length + ' errors, ' + redirects + ' redirects. Report: ' + output);
        if (issues.length) process.exitCode = 1;
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
