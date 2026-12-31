const express = require('express');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

const app = express();
app.use('/css', express.static('public/assets/dist/css'));
app.use('/js', express.static('public/assets/dist/js'));
app.use('/imges', express.static('public/assets/images'));
app.get('/script.js', (_, res) => res.sendFile(path.resolve('public/assets/dist/js/script.js')));
app.get('/style.css', (_, res) => res.sendFile(path.resolve('public/assets/dist/css/style.css')));
app.get('/edge-components.css', (_, res) => res.sendFile(path.resolve('public/assets/dist/css/edge-components.css')));
app.get('/student-dashboard', (_, res) => res.sendFile(path.resolve('public/pages/student/student-dashboard.html')));
app.get('/api/users/:id', (_, res) => res.json({ success: true, user: {
    _id: 'student1', firstName: 'Student', subscribedCourses: [{ courseId: 'c1' }],
    subscribedVideos: [], watchedVideos: [], followedTeachers: ['t1']
} }));
app.get('/api/courses', (_, res) => res.json([{ _id: 'c1', title: 'Course 1' }, { _id: 'c2', title: 'Other' }]));
app.get('/api/videos', (_, res) => res.json([{ _id: 'v1', courseId: 'c1', title: 'Lecture 1' }]));
app.get('/api/teachers', (_, res) => res.json([{ _id: 't1', name: 'Teacher 1' }]));
app.get('/api/exams/student/:id/results', (_, res) => res.json({ success: true, results: [{ examTitle: 'Exam 1', percentage: 80 }] }));

(async () => {
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    let browser;
    try {
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: true });
        for (const width of [320, 390, 768, 1440]) {
            const page = await browser.newPage({ viewport: { width, height: 850 } });
            const errors = [];
            page.on('pageerror', error => errors.push(error.message));
            await page.addInitScript(() => localStorage.setItem('currentUser', JSON.stringify({ _id: 'student1', role: 'student' })));
            await page.goto('http://127.0.0.1:' + server.address().port + '/student-dashboard');
            await page.locator('.sd-hero').waitFor();
            await page.waitForFunction(() => [...document.querySelectorAll('.sd-stat strong')].every(node => node.textContent !== '—'));
            const hero = await page.locator('.sd-hero').elementHandle();
            const initialUrl = page.url();
            await page.locator('.student-logout-btn').waitFor({ state: 'visible' });
            assert.equal(await page.locator('#userMenu .logout-btn').count(), 0);
            assert.equal(await page.locator('#userDropdownArea a.user-menu-btn').getAttribute('href'), 'profile');
            for (const [section, expected] of [['courses', 'Course 1'], ['lectures', 'Lecture 1'], ['results', 'Exam 1'], ['teachers', 'Teacher 1']]) {
                await page.locator('[data-section=' + section + ']').click();
                await page.waitForFunction(key => document.querySelector('[data-section=' + key + ']')?.getAttribute('aria-selected') === 'true', section);
                await page.getByText(expected, { exact: true }).waitFor();
                assert.equal(page.url(), initialUrl);
                assert.equal(await hero.evaluate(node => node.isConnected), true);
            }
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
            await page.locator('.theme-toggle').click();
            assert.deepEqual(errors, []);
            await page.waitForFunction(() => document.body.classList.contains('dark-mode'), null, { timeout: 3000 });
            assert.equal(await page.locator('.theme-toggle').getAttribute('aria-pressed'), 'true');
            await page.locator('.theme-toggle').click();
            assert.equal(await page.locator('.theme-toggle').getAttribute('aria-pressed'), 'false');
            console.log('Dashboard passed at ' + width);
            await page.close();
        }
    } finally {
        if (browser) await browser.close();
        server.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
