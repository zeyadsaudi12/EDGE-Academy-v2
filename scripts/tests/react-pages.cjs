const express = require('express');
const path = require('path');
const { chromium } = require('playwright-core');
const registry = require('../../config/page-registry.json');
const app = express();
app.use('/react/assets', express.static('public/react/assets'));
app.use('/imges', express.static('public/assets/images'));
app.use('/fonts', express.static('public/assets/fonts'));
app.use(express.static('public/assets/dist/css'));
app.use(express.static('public/assets/dist/js'));
app.use('/css', express.static('public/assets/dist/css'));
app.use('/css', express.static('public/assets/css'));
app.use('/js', express.static('public/assets/dist/js'));
app.get('/:page', (req,res,next) => registry[req.params.page] ? res.sendFile(path.resolve('public/react/pages',req.params.page+'.html')) : next());
app.get('/', (_,res) => res.sendFile(path.resolve('public/react/pages/index.html')));
(async () => {
    const server = app.listen(0,'127.0.0.1');
    await new Promise(resolve => server.on('listening',resolve));
    let browser;
    try {
        browser = await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true});
        const failures = [];
        for (const name of Object.keys(registry)) {
            const page = await browser.newPage({viewport:{width:390,height:850}});
            const errors = [];
            let supportTicket = null;
            page.on('pageerror', e => errors.push(e.message));
            page.on('console', msg => {
                if (/hydration|did not match|server HTML|error occurred during hydration|Minified React error/i.test(msg.text())) errors.push(msg.text());
            });
            await page.addInitScript(name => {
                if (name !== 'index') localStorage.setItem('currentUser',JSON.stringify({_id:'student1',name:'Student',role:'student'}));
                sessionStorage.setItem('edge_loader_seen','1');
            }, name);
            await page.route('**/*', route => {
                const url = new URL(route.request().url());
                if (url.hostname !== '127.0.0.1') return route.abort();
                if (url.pathname.startsWith('/api/')) {
                    if (url.pathname === '/api/support/mine') {
                        if (route.request().method() === 'POST') {
                            const body = route.request().postDataJSON();
                            supportTicket = { id: 'ticket1', ...body, status: 'open', messages: [{ message: body.message, senderRole: 'student' }] };
                            return route.fulfill({json:{success:true,ticket:supportTicket}});
                        }
                        return route.fulfill({json:{success:true,tickets:supportTicket ? [supportTicket] : []}});
                    }
                    if (url.pathname === '/api/support/mine/ticket1') return route.fulfill({json:{success:true,ticket:supportTicket}});
                    if (url.pathname === '/api/support/mine/ticket1/messages') {
                        const body = route.request().postDataJSON();
                        supportTicket.messages.push({message:body.message,senderRole:'student'});
                        return route.fulfill({json:{success:true,ticket:supportTicket}});
                    }
                    if (url.pathname === '/api/users/student1') return route.fulfill({json:{success:true,user:{_id:'student1',name:'Student',subscribedCourses:[{courseId:'c1'}]}}});
                    if (url.pathname === '/api/courses') return route.fulfill({json:[{_id:'c1',title:'Course 1'}]});
                    if (url.pathname === '/api/courses/c1/videos') return route.fulfill({json:{success:true,course:{_id:'c1',title:'Course 1',isFreeOpen:true},videos:[{_id:'v1',title:'Lecture 1'}],isEnrolled:false}});
                    if (url.pathname === '/api/teachers/t1') return route.fulfill({json:{_id:'t1',name:'Teacher 1',subjectAr:'Math'}});
                    if (url.pathname === '/api/teachers/follower-counts') return route.fulfill({json:{t1:2}});
                    if (url.pathname === '/api/teachers') return route.fulfill({json:[{_id:'t1',name:'Teacher 1',subjectAr:'Math'}]});
                    if (url.pathname === '/api/videos') return route.fulfill({json:[]});
                    return route.fulfill({json:{success:true,results:[],data:[]}});
                }
                return route.continue();
            });
            try {
                await page.goto('http://127.0.0.1:'+server.address().port+'/'+name+(name === 'teacher-profile' ? '?id=t1' : name === 'course-view' ? '?id=c1' : ''));
                if (name === 'student-dashboard') {
                    await page.locator('.sd-hero').waitFor({timeout:7000});
                    await page.locator('#sd-tab-courses').click();
                    await page.getByText('Course 1',{exact:true}).waitFor({timeout:7000});
                }
                if (name === 'courses') {
                    await page.getByText('Course 1', { exact: true }).first().waitFor();
                    await page.locator('.courses-search-input').fill('missing course');
                    await page.getByText('لا توجد نتائج حالياً', { exact: true }).waitFor();
                    await page.locator('.courses-search-input').fill('Course 1');
                    await page.getByText('Course 1', { exact: true }).first().waitFor();
                }
                if (name === 'support') {
                    await page.getByRole('button', {name:'فتح تذكرة جديدة'}).click();
                    await page.locator('input[name=subject]').fill('مشكلة تجريبية');
                    await page.locator('input[name=contactEmail]').fill('student@example.com');
                    await page.locator('textarea[name=message]').fill('تفاصيل المشكلة التجريبية');
                    await page.getByRole('button', {name:'إرسال الطلب'}).click();
                    await page.locator('.support-thread-title').getByText('مشكلة تجريبية').waitFor();
                    await page.locator('.support-reply textarea').fill('رد تجريبي');
                    await page.getByRole('button', {name:'إرسال الرد'}).click();
                    await page.getByText('رد تجريبي', {exact:true}).waitFor();
                }
                if (name === 'teacher-profile') await page.getByRole('heading', {name:'Teacher 1'}).waitFor();
                if (name === 'index') {
                    await page.locator('.home-react-section').first().getByText('Teacher 1', {exact:true}).waitFor();
                    await page.locator('.home-react-section').last().getByText('Course 1', {exact:true}).waitFor();
                }
                if (name === 'course-view') {
                    await page.getByText('Lecture 1', {exact:true}).waitFor();
                    await page.getByRole('button', {name:'اشترك مجاناً'}).click();
                    await page.getByRole('dialog').waitFor();
                    await page.getByRole('button', {name:'إلغاء',exact:true}).click();
                }
                await page.waitForTimeout(250);
            } catch(e) { errors.push(e.message); }
            if(errors.length) failures.push({name,errors});
            await page.close();
        }
        console.log(JSON.stringify(failures,null,2));
        if(failures.length) process.exitCode=1;
    } finally { if(browser) await browser.close(); server.close(); }
})().catch(e => {console.error(e);process.exitCode=1;});

