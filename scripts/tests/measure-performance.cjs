// Local, cold-cache UI measurements. External resources and API calls are simulated.
const express = require('express');
const compression = require('compression');
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const registry = require('../../config/page-registry.json');
const app = express();
app.use(compression());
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

async function main() {
    const server = await new Promise(resolve => {
        const instance = app.listen(0, '127.0.0.1', () => resolve(instance));
    });
    let browser;
    try {
        browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: true });
        const rows = [];
        for (const width of [390, 1440]) {
            for (const name of ['index', 'courses', 'profile', 'support', 'exams']) {
                for (let run = 1; run <= 3; run++) {
                    const context = await browser.newContext({ viewport: { width, height: 850 } });
                    await context.addInitScript(() => {
                        localStorage.setItem('currentUser', JSON.stringify({
                            _id: '000000000000000000000001', name: 'طالب تجريبي', role: 'student'
                        }));
                        sessionStorage.setItem('edge_loader_seen', '1');
                        window.__performancePreview = { lcp: 0, cls: 0 };
                        try {
                            new PerformanceObserver(list => {
                                for (const entry of list.getEntries()) window.__performancePreview.lcp = entry.startTime;
                            }).observe({ type: 'largest-contentful-paint', buffered: true });
                            new PerformanceObserver(list => {
                                for (const entry of list.getEntries()) {
                                    if (!entry.hadRecentInput) window.__performancePreview.cls += entry.value;
                                }
                            }).observe({ type: 'layout-shift', buffered: true });
                        } catch (_) {}
                    });
                    await context.route('**/*', route => {
                        const url = new URL(route.request().url());
                        if (url.hostname !== '127.0.0.1') return route.abort();
                        if (/^\/api\/(users|codes|videos|teachers|courses)$/.test(url.pathname)) return route.fulfill({ json: [] });
                        if (url.pathname.includes('/api/')) return route.fulfill({
                            json: { success: true, data: [], tickets: [], courses: [], teachers: [],
                                user: { _id: '000000000000000000000001', role: 'student' } }
                        });
                        return route.continue();
                    });
                    const page = await context.newPage();
                    try {
                        const cdp = await context.newCDPSession(page);
                        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
                        await cdp.send('Network.enable');
                        await cdp.send('Network.emulateNetworkConditions', {
                            offline: false, latency: 100, downloadThroughput: 1.6 * 1024 * 1024 / 8,
                            uploadThroughput: 750 * 1024 / 8
                        });
                        await page.goto('http://127.0.0.1:' + server.address().port + '/' + name,
                            { waitUntil: 'load', timeout: 30000 });
                        await page.waitForTimeout(1000);
                        const metrics = await page.evaluate(() => {
                            const resources = performance.getEntriesByType('resource');
                            const nav = performance.getEntriesByType('navigation')[0];
                            const bytes = type => resources.filter(r => new RegExp('\\.' + type + '(?:\\?|$)').test(r.name))
                                .reduce((sum, r) => sum + r.encodedBodySize, 0);
                            return {
                                domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
                                loadMs: Math.round(nav.loadEventEnd),
                                fcpMs: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0),
                                lcpMs: Math.round(window.__performancePreview.lcp),
                                cls: Number(window.__performancePreview.cls.toFixed(3)),
                                jsBytes: bytes('js'), cssBytes: bytes('css'),
                                resourceBytes: resources.reduce((sum, r) => sum + r.encodedBodySize, 0),
                                resources: resources.length
                            };
                        });
                        rows.push({ name, width, run, ...metrics });
                    } catch (error) {
                        rows.push({ name, width, run, error: error.message });
                    } finally {
                        await context.close();
                    }
                }
            }
        }
        const label = process.env.PERF_LABEL || 'current';
        if (!/^[a-z-]+$/.test(label)) throw Error('Invalid report label');
        const output = path.join(root, 'reports', 'performance-' + label + '.json');
        fs.mkdirSync(path.dirname(output), { recursive: true });
        fs.writeFileSync(output, JSON.stringify({
            conditions: 'Local cold cache, 4x CPU slowdown, 100ms latency, 1.6Mbps down. External resources blocked; API fixtures.',
            rows
        }, null, 2) + '\n');
        console.log('Saved ' + rows.length + ' measurements to ' + output);
        if (rows.some(row => row.error)) process.exitCode = 1;
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
