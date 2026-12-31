(() => {
    const sections = ['home', 'courses', 'lectures', 'results', 'teachers'];
    const content = document.getElementById('sd-content');
    const welcome = document.getElementById('sd-welcome');
    const status = document.getElementById('sd-status');
    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    function link(text, href, className = 'sd-action') {
        const node = element('a', className, text);
        node.href = href;
        return node;
    }
    function idOf(value, key) {
        const id = typeof value === 'object' && value ? (value[key] || value._id) : value;
        return String(id?._id || id || '');
    }
    function imagePath(path) {
        if (typeof path !== 'string' || !path) return '/imges/st.jpg';
        try {
            const url = new URL(path, location.origin + '/');
            return ['http:', 'https:'].includes(url.protocol) ? url.href : '/imges/st.jpg';
        } catch { return '/imges/st.jpg'; }
    }
    async function getJson(path) {
        const response = await fetch(path, { credentials: 'same-origin', cache: 'no-store' });
        if (!response.ok) throw new Error('تعذر تحميل البيانات');
        return response.json();
    }
    let user;
    try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch { user = null; }
    if (!user?._id) {
        status.replaceChildren(element('p', '', 'سجّل الدخول لعرض لوحة الطالب.'), link('تسجيل الدخول', 'login'));
        return;
    }

    let data = { courses: [], lectures: [], results: [], teachers: [] };
    let errors = new Set();
    let pending = new Set();
    let active = sections.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
    function selectSection(section) {
        if (!sections.includes(section)) return;
        active = section;
        const hash = section === 'home' ? '' : '#' + section;
        if (location.hash !== hash) {
            const oldURL = location.href;
            history.replaceState(null, '', location.pathname + location.search + hash);
            window.dispatchEvent(new HashChangeEvent('hashchange', { oldURL, newURL: location.href }));
        }
        render(false);
    }
    window.addEventListener('hashchange', () => {
        active = sections.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
        render(false);
    });
    function empty(message, action, href) {
        const box = element('div', 'sd-empty');
        box.append(element('p', '', message));
        if (action) box.append(link(action, href));
        return box;
    }
    function retryBox() {
        const box = empty('تعذر تحميل هذا القسم الآن.');
        const button = element('button', 'sd-retry', 'إعادة المحاولة');
        button.type = 'button';
        button.addEventListener('click', load);
        box.append(button);
        return box;
    }
    function card(item, kind) {
        const article = element('article', 'sd-card');
        const image = element('img', 'sd-card-image');
        image.src = imagePath(item.imagePath || item.image);
        image.alt = '';
        image.loading = 'lazy';
        image.addEventListener('error', () => { image.src = '/imges/st.jpg'; }, { once: true });
        const body = element('div', 'sd-card-body');
        const title = item.title || item.name || (kind === 'teachers' ? 'معلم' : 'محتوى تعليمي');
        body.append(element('h3', '', title));
        const subtitle = item.teacherName || item.subjectAr || item.subject || '';
        if (subtitle) body.append(element('span', 'sd-muted', subtitle));
        const id = encodeURIComponent(item._id);
        const href = kind === 'courses' ? 'course-view?id=' + id
            : kind === 'teachers' ? 'teacher-profile?id=' + id
            : item.courseId ? 'course-view?id=' + encodeURIComponent(idOf(item.courseId))
            : 'watch?videoId=' + id + '&code=ALREADY_SUBSCRIBED';
        body.append(link(kind === 'courses' ? 'فتح الكورس' : kind === 'teachers' ? 'صفحة المعلم'
            : item.courseId ? 'فتح الكورس' : 'مشاهدة المحاضرة', href));
        article.append(image, body);
        return article;
    }
    const labels = { courses: 'كورساتي', lectures: 'محاضراتي', results: 'نتائج الامتحانات', teachers: 'المعلمون المتابعون' };
    const emptyText = {
        courses: ['لم تشترك في أي كورس بعد.', 'استكشاف الكورسات', 'courses'],
        lectures: ['لا توجد محاضرات في مكتبتك حتى الآن.', 'استكشاف الكورسات', 'courses'],
        results: ['لم تسجل أي نتائج امتحانات بعد.', 'تصفح الامتحانات', 'exams'],
        teachers: ['لم تتابع أي معلم بعد.', 'استكشاف المعلمين', 'teachers']
    };
    function section(kind, preview = false) {
        const block = element('section', 'sd-section');
        const head = element('div', 'sd-section-head');
        head.append(element(preview ? 'h2' : 'h1', '', labels[kind]));
        if (preview) {
            const all = element('button', 'sd-action', 'عرض الكل ←');
            all.type = 'button';
            all.addEventListener('click', () => selectSection(kind));
            head.append(all);
        }
        block.append(head);
        if (pending.has(kind)) { block.append(empty('جاري تحميل البيانات...')); return block; }
        if (errors.has(kind)) { block.append(retryBox()); return block; }
        const items = preview ? data[kind].slice(0, 4) : data[kind];
        if (!items.length) { block.append(empty(...emptyText[kind])); return block; }
        const grid = element('div', 'sd-grid');
        items.forEach(item => {
            if (kind === 'results') {
                const panel = element('article', 'sd-panel sd-result');
                const detail = element('div');
                detail.append(element('h3', '', item.examTitle || 'امتحان إلكتروني'),
                    element('span', 'sd-muted', item.subject || 'مادة دراسية'));
                panel.append(detail, element('strong', '', (Number(item.percentage) || 0) + '%'));
                grid.append(panel);
            } else grid.append(card(item, kind));
        });
        block.append(grid);
        if (kind === 'courses' && !preview) block.append(link('استكشاف جميع الكورسات', 'courses'));
        if (kind === 'results') block.append(link('تصفح الامتحانات', 'exams'));
        if (kind === 'teachers' && !preview) block.append(link('جميع المعلمين', 'teachers'));
        return block;
    }
    function render(updateHero = true) {
        content.replaceChildren();
        welcome.hidden = false;
        if (updateHero) {
            welcome.replaceChildren();
            const hero = element('section', 'sd-hero');
            const intro = element('div', 'sd-intro');
            const copy = element('div', 'sd-intro-copy');
            const name = user.firstName || user.name || 'الطالب';
            copy.append(element('div', 'sd-eyebrow', 'لوحة الطالب · EDGE Academy'),
                element('h1', '', 'أهلاً بك يا ' + name),
                element('p', '', 'تابع كورساتك ومحاضراتك ونتائجك من مكان واحد.'),
                link('استكشاف الكورسات', 'courses'));
            const robot = element('img', 'sd-robot');
            robot.src = '/imges/edge-student-robot.webp';
            robot.alt = '';
            robot.width = 560;
            robot.height = 560;
            robot.decoding = 'async';
            intro.append(copy, robot);
            const summary = element('div', 'sd-summary');
            summary.append(element('h2', '', 'ملخص نشاطك الدراسي'));
            const stats = element('div', 'sd-stats');
            [['courses', 'كورساتي'], ['lectures', 'محاضراتي'], ['results', 'نتائج الامتحانات'], ['teachers', 'المعلمون']].forEach(([key, label]) => {
                const stat = element('div', 'sd-stat');
                stat.append(element('strong', '', pending.has(key) || errors.has(key) ? '—' : String(data[key].length)), element('span', '', label));
                stats.append(stat);
            });
            summary.append(stats);
            hero.append(intro, summary);
            welcome.append(hero);
        }
        if (active === 'home') {
            content.append(section('courses', true), section('lectures', true), section('results', true));
            const exams = element('section', 'sd-section');
            exams.append(element('h2', '', 'التقييمات والاختبارات'), link('تصفح الامتحانات', 'exams'));
            content.append(exams);
            const tasks = element('section', 'sd-section');
            tasks.append(element('h2', '', 'المهام والواجبات'));
            const assignments = Array.isArray(user.assignments) ? user.assignments : Array.isArray(user.homework) ? user.homework : [];
            if (assignments.length) {
                const list = element('ul', 'sd-panel');
                assignments.forEach(task => list.append(element('li', '', typeof task === 'string' ? task : task.title || task.name || 'واجب')));
                tasks.append(list);
            } else tasks.append(empty('لا توجد مهام أو واجبات مسجلة حالياً.'));
            content.append(tasks);
        } else content.append(section(active));
    }
    async function load() {
        status.hidden = true;
        content.hidden = false;
        errors = new Set();
        pending = new Set(['courses', 'lectures', 'results', 'teachers']);
        render();
        try {
            const profile = await getJson('/api/users/' + encodeURIComponent(user._id));
            if (!profile.success || !profile.user) throw new Error('تعذر تحميل الحساب');
            user = { ...user, ...profile.user };
        } catch {
            welcome.hidden = true;
            content.hidden = true;
            status.hidden = false;
            status.replaceChildren(empty('تعذر تحميل بيانات الحساب.' ));
            const retry = element('button', 'sd-retry', 'إعادة المحاولة');
            retry.addEventListener('click', load);
            status.append(retry);
            return;
        }
        const requests = [
            ['courses', '/api/courses'], ['lectures', '/api/videos'],
            ['results', '/api/exams/student/' + encodeURIComponent(user._id) + '/results'], ['teachers', '/api/teachers']
        ];
        await Promise.all(requests.map(async ([kind, path]) => {
            try {
                const response = await getJson(path);
                if (kind === 'results') {
                    if (!response.success || !Array.isArray(response.results)) throw new Error();
                    data.results = [...response.results].reverse();
                    return;
                }
                if (!Array.isArray(response)) throw new Error();
                const courseIds = new Set((user.subscribedCourses || []).map(x => idOf(x, 'courseId')));
                const videoIds = new Set((user.subscribedVideos || []).map(x => idOf(x, 'videoId')));
                const watched = new Set((user.watchedVideos || []).map(x => idOf(x, 'videoId')));
                const teacherIds = new Set((user.followedTeachers || []).map(x => idOf(x, 'teacherId')));
                data[kind] = response.filter(item => {
                    const id = String(item._id);
                    if (kind === 'courses') return courseIds.has(id);
                    if (kind === 'teachers') return teacherIds.has(id);
                    return videoIds.has(id) || watched.has(id) || (item.courseId && courseIds.has(idOf(item.courseId)));
                });
            } catch { errors.add(kind); data[kind] = []; }
            finally { pending.delete(kind); render(); }
        }));
        status.hidden = true;
        content.hidden = false;
        render();
    }
    load();
})();
