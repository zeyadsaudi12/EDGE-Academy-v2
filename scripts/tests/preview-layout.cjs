// Local UI preview with fixture data. Set CHROME_PATH to use an installed Chrome.
const express = require('express');
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const registry = require('../../config/page-registry.json');
const { teacher, video, previewResponse } = require('./layout-fixtures.cjs');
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
        const supportPreview = process.env.SUPPORT_PREVIEW === '1';
        for (const width of (supportPreview ? [390, 1024] : [320, 390, 768, 1440])) {
            const names = supportPreview ? ['support', 'profile'] : Object.keys(registry);
            for (let i = 0; i < names.length; i += 4) {
                await Promise.all(names.slice(i, i + 4).map(async name => {
                    const role = name === 'admin' ? 'admin' : name === 'teacher-dashboard' ? 'teacher'
                        : name === 'attendance' ? 'assistant'
                        : name.startsWith('assistant') ? 'assistant' : 'student';
                    const context = await browser.newContext({ viewport: { width, height: 800 } });
                    await context.addInitScript(({ role, teacherId }) => {
                        localStorage.setItem('currentUser', JSON.stringify({
                            _id: '000000000000000000000001', name: 'طالب تجريبي',
                            email: 'student@example.com', role, ...(role === 'teacher' || role === 'assistant' ? { teacherId } : {})
                        }));
                        sessionStorage.setItem('edge_loader_seen', '1');
                    }, { role, teacherId: teacher._id });
                    await context.route('**/*', route => {
                        const url = new URL(route.request().url());
                        if (url.hostname !== '127.0.0.1') return route.abort();
                        if (['support', 'profile'].includes(name)) {
                            const response = previewResponse(url.pathname);
                            if (response) return route.fulfill({ json: response });
                        }
                        if (['attendance', 'teacher-dashboard', 'watch'].includes(name)) {
                            const response = previewResponse(url.pathname);
                            if (response) return route.fulfill({ json: response });
                        }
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
                        const query = name === 'watch' ? '?videoId=' + video._id : '';
                        await page.goto('http://127.0.0.1:' + port + '/' + name + query, { waitUntil: 'domcontentloaded', timeout: 15000 });
                        await page.waitForTimeout(250);
                        const supportLayout = supportPreview && name === 'support' ? await page.evaluate(() => {
                            const top = document.querySelector('.support-topbar').getBoundingClientRect();
                            const intro = document.querySelector('.support-intro-card').getBoundingClientRect();
                            return { topbarBottom: top.bottom, introTop: intro.top };
                        }) : null;
                        let formOpened = null;
                        if (supportPreview && name === 'profile') {
                            const sidebarToggle = page.locator('#profileSidebarToggleBtn');
                            if (await sidebarToggle.isVisible()) await sidebarToggle.click();
                            await page.locator('button[onclick*="tab-support"]').click();
                            const frame = page.frameLocator('#profileSupportFrame');
                            await frame.locator('#newTicketButton').waitFor({ state: 'visible' });
                            await frame.locator('#newTicketButton').click();
                            formOpened = await frame.locator('#newTicketForm').isVisible();
                            await page.locator('#profileSupportFrame').scrollIntoViewIfNeeded();
                            await page.screenshot({ path: path.join(root, 'reports', 'support-profile-' + width + '.png') });
                        }
                        if (name === 'support') {
                            if (supportPreview) {
                                await page.locator('.support-ticket').first().waitFor({ state: 'visible' });
                                await page.screenshot({ path: path.join(root, 'reports', 'support-list-' + width + '.png') });
                                await page.locator('.support-ticket').first().click();
                                await page.locator('.support-message').first().waitFor({ state: 'visible' });
                                await page.screenshot({ path: path.join(root, 'reports', 'support-thread-' + width + '.png') });
                                if (width <= 760) await page.locator('#backToTickets').click();
                            }
                            await page.locator('#newTicketButton').click({ timeout: 4000 });
                            formOpened = await page.locator('#newTicketForm').isVisible();
                        }
                        let fixtureRendered = null;
                        if (name === 'teacher-dashboard') {
                            await page.locator('#dashContent').waitFor({ state: 'visible', timeout: 5000 });
                            fixtureRendered = true;
                        } else if (name === 'watch') {
                            await page.getByText(video.title, { exact: true }).first().waitFor({ state: 'visible', timeout: 5000 });
                            fixtureRendered = true;
                        } else if (name === 'attendance') {
                            const schedule = teacher.schedule[0];
                            await page.locator('#setup-center').selectOption(schedule.center, { timeout: 5000 });
                            await page.locator('#setup-grade').selectOption(schedule.grade);
                            await page.locator('#setup-day').selectOption(schedule.day);
                            await page.locator('#setup-time').selectOption(schedule.time);
                            await page.locator('#mode-video').check();
                            await page.locator('#setup-video option').filter({ hasText: video.title }).first()
                                .waitFor({ state: 'attached', timeout: 5000 });
                            fixtureRendered = true;
                        }
                        const dimensions = await page.evaluate(() => ({
                            viewport: innerWidth,
                            documentWidth: document.documentElement.scrollWidth
                        }));
                        if (supportLayout) dimensions.supportLayout = supportLayout;
                        const actual = new URL(page.url()).pathname;
                        results.push({ name, width, actual, redirected: actual !== '/' + name, ...dimensions, formOpened, fixtureRendered, errors });
                    } catch (error) {
                        results.push({ name, width, error: error.message, errors });
                    } finally {
                        await context.close();
                    }
                }));
            }
        }
        const output = path.join(root, supportPreview ? 'reports/support-preview.json' : 'reports/layout-preview.json');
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
