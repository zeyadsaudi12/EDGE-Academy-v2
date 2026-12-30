const assert = require('node:assert/strict');
const path = require('node:path');
const express = require('express');
const { chromium } = require('playwright-core');

async function main() {
    const root = path.resolve(__dirname, '../..');
    const app = express();
    for (const folder of ['public/assets/dist', 'public/assets']) {
        app.use(express.static(path.join(root, folder)));
        for (const type of ['js', 'css']) {
            app.use('/' + type, express.static(path.join(root, folder, type)));
            app.use(express.static(path.join(root, folder, type)));
        }
    }
    app.get('/support', (_, res) => res.sendFile(path.join(root, 'public/pages/student/support.html')));
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    let browser;
    try {
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: true });
        const context = await browser.newContext();
        await context.addInitScript(() => localStorage.setItem('currentUser', JSON.stringify({
            _id: 'fixture-student', role: 'student', email: 'student@example.com'
        })));
        const tickets = ['one', 'two'].map(id => ({ id, subject: id, status: 'open', messages: [] }));
        await context.route('**/api/support/**', async route => {
            const request = route.request();
            const pathname = new URL(request.url()).pathname;
            const ticket = tickets.find(item => pathname.endsWith('/' + item.id));
            if (request.method() === 'POST') return route.fulfill({ json: { success: true, ticket: tickets[0] } });
            return route.fulfill({ json: ticket ? { success: true, ticket } : { success: true, tickets } });
        });
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:${server.address().port}/support`);
        await page.locator('#newTicketButton').click();
        await page.locator('#newTicketForm [name=subject]').fill('Draft subject');
        await page.locator('#newTicketForm [name=message]').fill('Draft details');
        await page.reload();
        assert.equal(await page.locator('#newTicketForm [name=subject]').inputValue(), 'Draft subject');
        assert.equal(await page.locator('#newTicketForm [name=message]').inputValue(), 'Draft details');
        await page.locator('#newTicketForm button[type=submit]').click();
        await page.locator('#supportTicketList [data-ticket-id=one]').click();
        await page.locator('#supportReplyMessage').fill('First reply draft');
        await page.reload();
        await page.locator('#supportReplyMessage').waitFor({ state: 'visible' });
        assert.equal(await page.locator('#supportReplyMessage').inputValue(), 'First reply draft');
        await page.locator('#supportTicketList [data-ticket-id=two]').click();
        assert.equal(await page.locator('#supportReplyMessage').inputValue(), '');
        await page.locator('#supportTicketList [data-ticket-id=one]').click();
        assert.equal(await page.locator('#supportReplyMessage').inputValue(), 'First reply draft');
        await page.locator('#supportReplyForm button[type=submit]').click();
        assert.equal(await page.evaluate(() => Object.keys(sessionStorage).filter(key => key.startsWith('edge:support-draft:') && !key.endsWith(':selected')).length), 0);
        console.log('Support draft restoration, ticket switching and clearing passed.');
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
