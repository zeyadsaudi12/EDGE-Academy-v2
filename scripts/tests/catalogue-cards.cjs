const express = require('express');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');

async function main() {
    const darkPhotoPreview = process.env.CARD_DARK_PHOTO === '1';
    const root = path.resolve(__dirname, '../..');
    const app = express();
    for (const base of ['public/assets/dist', 'public/assets']) {
        app.use(express.static(path.join(root, base)));
        for (const type of ['css', 'js']) {
            app.use('/' + type, express.static(path.join(root, base, type)));
            app.use(express.static(path.join(root, base, type)));
        }
    }
    app.use('/imges', express.static(path.join(root, 'public/assets/images')));
    const registry = require('../../config/page-registry.json');
    app.get('/:page', (req, res) => registry[req.params.page]
        ? res.sendFile(path.join(root, 'public/pages', registry[req.params.page])) : res.sendStatus(404));
    app.get('/', (_, res) => res.sendFile(path.join(root, 'public/pages/home/index.html')));
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    const teachers = ['أحمد محمد', 'سارة محمود', 'محمد عبد الرحمن'].map((name, i) => ({
        _id: (i + 1).toString(16).padStart(24, '0'), name, subjectAr: ['الرياضيات', 'الفيزياء', 'اللغة العربية'][i],
        imagePath: darkPhotoPreview ? '/imges/st.jpg' : '/imges/man.webp', grades: ['الصف الثالث الثانوي']
    }));
    const courses = teachers.map((teacher, i) => ({
        _id: 'course' + i, title: ['أساسيات الرياضيات للصف الثالث الثانوي', 'مراجعة الفيزياء الشاملة', 'اللغة العربية من البداية'][i],
        description: 'شرح مبسط ومراجعة لأهم الأفكار مع تدريبات متنوعة تساعدك على فهم الدرس.',
        teacherId: teacher._id, teacherName: teacher.name, imagePath: '/imges/1.webp',
        grades: teacher.grades, price: i * 50, videoCount: 8, subscriberCount: 35
    }));
    const videos = courses.map((course, i) => ({ ...course, _id: 'video' + i, title: 'محاضرة ' + course.title, viewCount: 120 }));
    let browser;
    try {
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
        for (const width of [390, 1440]) {
            let directoryCard;
            const context = await browser.newContext({ viewport: { width, height: 900 } });
            await context.addInitScript(dark => {
                sessionStorage.setItem('edge_loader_seen', '1');
                if (dark) localStorage.setItem('theme', 'dark');
            }, darkPhotoPreview);
            await context.route('**/*', route => {
                const url = new URL(route.request().url());
                if (url.hostname !== '127.0.0.1') return route.abort();
                if (url.pathname.startsWith('/api/')) {
                    if (url.pathname === '/api/site-appearance') {
                        return route.fulfill({ json: { success: true, settings: {
                            teacherImageStyle: 'banner', teacherImageFit: 'contain', teacherImageHeight: 220
                        } } });
                    }
                    const data = { '/api/teachers': teachers, ['/api/teachers/' + teachers[0]._id]: teachers[0], '/api/courses': courses, '/api/videos': videos }[url.pathname] || [];
                    return route.fulfill({ json: data });
                }
                return route.continue();
            });
            for (const [pageName, selector] of [['courses', '#coursesGrid'], ['teachers', '#allTeachersGrid'], ['index', '#latest-videos'], ['teacher-profile?id=' + teachers[0]._id, '#tpCoursesGrid']]) {
                if (darkPhotoPreview && pageName !== 'teachers') continue;
                const page = await context.newPage();
                await page.goto('http://127.0.0.1:' + server.address().port + '/' + pageName);
                const grid = page.locator(selector);
                await grid.locator('.course-card, .teacher-card').first().waitFor({ state: 'visible', timeout: 10000 });
                const cardMetrics = card => {
                    const image = card.querySelector('.teacher-avatar-container');
                    const meta = card.querySelector('.teacher-card-meta');
                    const rect = element => {
                        const box = element.getBoundingClientRect();
                        return [Math.round(box.width), Math.round(box.height)];
                    };
                    return { card: rect(card), image: rect(image), meta: rect(meta),
                        fit: getComputedStyle(image.querySelector('img')).objectFit,
                        radius: getComputedStyle(card).borderRadius };
                };
                if (pageName === 'teachers') {
                    await page.locator('html[data-site-teacher-image="banner"]').waitFor();
                    directoryCard = await grid.locator('.teacher-card').first().evaluate(cardMetrics);
                    assert.equal(directoryCard.image[0], directoryCard.image[1], 'Teacher image must be square');
                    assert.equal(directoryCard.fit, 'cover');
                }
                await grid.scrollIntoViewIfNeeded();
                fs.mkdirSync(path.join(root, 'reports'), { recursive: true });
                await page.screenshot({ path: path.join(root, 'reports', 'cards-' + pageName.split('?')[0] + '-' + width + (darkPhotoPreview ? '-dark' : '') + '.png'), animations: 'disabled' });
                if (pageName === 'index') {
                    await page.locator('#teachersGrid .teacher-card').first().waitFor({ state: 'visible' });
                    await page.locator('html[data-site-teacher-image="banner"]').waitFor();
                    const homeCard = await page.locator('#teachersGrid .teacher-card').first().evaluate(cardMetrics);
                    assert.deepEqual(homeCard, directoryCard, 'Home and directory teacher cards must match');
                    await page.locator('#teachersGrid').scrollIntoViewIfNeeded();
                    await page.screenshot({ path: path.join(root, 'reports', 'cards-home-teachers-' + width + '.png'), animations: 'disabled' });
                }
                console.log(pageName, width, await grid.locator('.course-card, .teacher-card').count(), 'cards');
                await page.close();
            }
            await context.close();
        }
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
