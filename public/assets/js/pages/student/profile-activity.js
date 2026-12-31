(function () {
    'use strict';
    const root = document.getElementById('studentProfileActivity');
    if (!root) return;
    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null) node.textContent = text;
        return node;
    }
    function render({ data, pending, errors, watched }) {
        const count = key => pending.has(key) || errors.has(key) ? '—' : data[key].length;
        const opened = pending.has('lectures') || errors.has('lectures') ? null :
            data.lectures.filter(video => watched.has(String(video._id))).length;
        const total = opened === null ? null : data.lectures.length;
        const graded = data.results.filter(r => r.isGraded !== false && r.percentage != null && Number.isFinite(Number(r.percentage)));
        const average = pending.has('results') || errors.has('results') || !graded.length ? '—' :
            Math.round(graded.reduce((sum, r) => sum + Number(r.percentage), 0) / graded.length) + '%';
        const grid = el('div', 'student-activity-grid');
        [
            ['الكورسات', count('courses'), 'courses'],
            ['المحاضرات المتاحة', count('lectures'), 'lectures'],
            ['فيديوهات تم فتحها', opened === null ? '—' : opened, 'lectures'],
            ['الامتحانات المسجلة', count('results'), 'results'],
            ['متوسط النتائج المصححة', average, 'results'],
            ['محاضرات لم تُفتح', total === null ? '—' : total - opened, 'lectures']
        ].forEach(([label, value, section]) => {
            const card = el('a', 'student-activity-card');
            if (section === 'results') {
                card.href = 'exams';
            } else {
                const tabId = section === 'lectures' ? 'tab-my-subscriptions' : 'tab-my-courses';
                card.href = '#' + tabId;
                card.addEventListener('click', event => {
                    if (typeof window.switchTab === 'function') {
                        event.preventDefault();
                        window.switchTab(tabId);
                    }
                });
            }
            card.append(el('strong', '', value), el('span', '', label));
            grid.append(card);
        });
        const progress = el('div', 'student-activity-progress');
        progress.append(el('span', '', 'تقدم فتح المحاضرات'));
        if (total) {
            const percent = Math.round(opened / total * 100);
            const bar = el('progress');
            bar.max = 100;
            bar.value = percent;
            bar.setAttribute('aria-label', 'نسبة المحاضرات التي تم فتحها');
            progress.append(bar, el('b', '', percent + '%'));
        } else progress.append(el('small', '', total === null ? 'جاري التحميل أو البيانات غير متاحة' : 'لا توجد محاضرات متاحة بعد'));
        root.replaceChildren(grid, progress);
        if (errors.size) {
            const retry = el('button', 'student-activity-retry', 'إعادة تحميل الإحصائيات');
            retry.type = 'button';
            retry.addEventListener('click', load);
            root.append(retry);
        }
    }
    async function load() {
        let user;
        try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) {}
        if (!user?._id) { root.textContent = 'سجّل الدخول لعرض الإحصائيات.'; return; }
        root.textContent = 'جاري تحميل الإحصائيات...';
        try { await window.EdgeStudentActivity.load(user._id, render); }
        catch (_) {
            root.textContent = 'تعذر تحميل الإحصائيات. ';
            const retry = el('button', 'student-activity-retry', 'إعادة المحاولة');
            retry.type = 'button';
            retry.addEventListener('click', load);
            root.append(retry);
        }
    }
    document.addEventListener('DOMContentLoaded', load);
})();
