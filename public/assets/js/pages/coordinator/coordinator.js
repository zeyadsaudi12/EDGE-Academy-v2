(function () {
    'use strict';

    const apiBase = `${window.location.origin}${window.location.pathname.includes('/masar') ? '/masar' : ''}`;
    let currentData = null;
    let activeGrade = 'ALL';

    const qs = id => document.getElementById(id);

    function esc(value) {
        return String(value ?? '').replace(/[&<>"']/g, ch => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[ch]);
    }

    function authOptions() {
        const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        return { credentials: 'include', cache: 'no-store', headers };
    }

    function showToast(message) {
        const toast = qs('coordToast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    function guardAccess() {
        let user = null;
        try {
            user = JSON.parse(localStorage.getItem('currentUser') || 'null');
        } catch (_) {}
        if (!user || !['coordinator', 'admin'].includes(user.role)) {
            window.location.replace('/login');
            return null;
        }
        const nameEl = qs('coordUserName');
        if (nameEl) {
            const label = [user.firstName, user.lastName].filter(Boolean).join(' ') || 'مسؤول المتابعة';
            nameEl.innerHTML = `<i class="fas fa-user-shield" aria-hidden="true"></i> ${esc(label)}`;
        }
        return user;
    }

    function bindThemeAndLogout() {
        const themeBtn = qs('coordThemeToggle');
        const syncIcon = () => {
            const dark = document.body.classList.contains('dark-mode');
            if (themeBtn) themeBtn.innerHTML = `<i class="fas ${dark ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
        };
        syncIcon();
        themeBtn?.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            syncIcon();
        });

        qs('coordLogoutBtn')?.addEventListener('click', async () => {
            try {
                await fetch(`${apiBase}/api/logout`, { method: 'POST', credentials: 'include' });
            } catch (_) {}
            localStorage.removeItem('currentUser');
            localStorage.removeItem('token');
            sessionStorage.removeItem('token');
            window.location.href = '/login';
        });
    }

    async function loadTeachers() {
        const select = qs('coordTeacherSelect');
        if (!select) return;
        try {
            const res = await fetch(`${apiBase}/api/teachers`, authOptions());
            const data = await res.json().catch(() => null);
            const teachers = Array.isArray(data) ? data : (Array.isArray(data?.teachers) ? data.teachers : []);
            if (!teachers.length) {
                select.innerHTML = '<option value="">لا يوجد معلمون متاحون حالياً</option>';
                return;
            }
            select.innerHTML = '<option value="">— اختر معلماً —</option>' + teachers
                .map(t => `<option value="${esc(t._id)}">${esc(t.name || 'معلم')}${t.subject ? ` — ${esc(t.subject)}` : ''}</option>`)
                .join('');
        } catch (_) {
            select.innerHTML = '<option value="">تعذر تحميل قائمة المعلمين</option>';
        }
    }

    function getFilteredGroups() {
        if (!currentData?.groups) return [];
        const q = (qs('coordSearchInput')?.value || '').trim().toLocaleLowerCase();
        return currentData.groups
            .filter(group => activeGrade === 'ALL' || group.grade === activeGrade)
            .map(group => {
                const students = !q
                    ? group.students
                    : group.students.filter(s =>
                        String(s.fullName || '').toLocaleLowerCase().includes(q) ||
                        String(s.phone || '').toLocaleLowerCase().includes(q)
                    );
                return { grade: group.grade, count: students.length, students };
            })
            .filter(group => group.students.length > 0);
    }

    function normalizeWhatsApp(phone) {
        const digits = String(phone || '').replace(/\D/g, '');
        if (!digits) return '';
        if (digits.startsWith('20')) return digits;
        if (digits.startsWith('0')) return `2${digits}`;
        return digits;
    }

    function renderView() {
        const kpis = qs('coordKpis');
        const pills = qs('coordGradePills');
        const results = qs('coordResults');
        const printBtn = qs('coordPrintBtn');
        const csvBtn = qs('coordExportCsvBtn');
        if (!results || !currentData) return;

        const filteredGroups = getFilteredGroups();
        const filteredCount = filteredGroups.reduce((sum, g) => sum + g.students.length, 0);

        if (kpis) kpis.hidden = false;
        if (pills) pills.hidden = false;
        if (printBtn) printBtn.disabled = filteredCount === 0;
        if (csvBtn) csvBtn.disabled = filteredCount === 0;

        qs('coordTotalStudents').textContent = String(currentData.totalStudents || 0);
        qs('coordTotalGrades').textContent = String(currentData.groups?.length || 0);
        qs('coordFilteredCount').textContent = String(filteredCount);

        if (pills) {
            const allBtn = `<button type="button" class="coord-pill${activeGrade === 'ALL' ? ' active' : ''}" data-grade="ALL">الكل <b>${currentData.totalStudents || 0}</b></button>`;
            const gradeBtns = (currentData.groups || []).map(g =>
                `<button type="button" class="coord-pill${activeGrade === g.grade ? ' active' : ''}" data-grade="${esc(g.grade)}">${esc(g.grade)} <b>${g.count}</b></button>`
            ).join('');
            pills.innerHTML = allBtn + gradeBtns;
            pills.querySelectorAll('.coord-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    activeGrade = btn.dataset.grade;
                    renderView();
                });
            });
        }

        if (!filteredGroups.length) {
            results.innerHTML = `
                <div class="coord-empty">
                    <i class="fas fa-user-slash" aria-hidden="true"></i>
                    <h3>لا توجد نتائج مطابقة</h3>
                    <p>${currentData.totalStudents ? 'جرّب تغيير كلمة البحث أو اختيار مرحلة أخرى.' : 'لا يوجد طلاب مسجلون لهذا المعلم حالياً.'}</p>
                </div>
            `;
            return;
        }

        results.innerHTML = filteredGroups.map(group => `
            <article class="coord-group-card">
                <div class="coord-group-header">
                    <h2><i class="fas fa-graduation-cap" aria-hidden="true"></i> ${esc(group.grade)}</h2>
                    <span class="coord-group-count">${group.count} طالب</span>
                </div>
                <div class="coord-table-wrap">
                    <table class="coord-table">
                        <thead>
                            <tr>
                                <th style="width:60px;">#</th>
                                <th>اسم الطالب كامل</th>
                                <th>رقم الموبايل</th>
                                <th style="width:110px;">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${group.students.map((s, idx) => {
                                const wa = normalizeWhatsApp(s.phone);
                                return `
                                    <tr>
                                        <td>${idx + 1}</td>
                                        <td><strong>${esc(s.fullName)}</strong></td>
                                        <td class="coord-phone-cell">${esc(s.phone)}</td>
                                        <td>
                                            <div class="coord-row-actions">
                                                <button type="button" class="coord-mini-btn" data-copy-phone="${esc(s.phone)}" title="نسخ الرقم" aria-label="نسخ الرقم">
                                                    <i class="fas fa-copy" aria-hidden="true"></i>
                                                </button>
                                                ${wa ? `<a class="coord-mini-btn coord-mini-btn--wa" href="https://wa.me/${encodeURIComponent(wa)}" target="_blank" rel="noopener" title="واتساب" aria-label="واتساب"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>` : ''}
                                            </div>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </article>
        `).join('');

        results.querySelectorAll('[data-copy-phone]').forEach(btn => {
            btn.addEventListener('click', async () => {
                const phone = btn.dataset.copyPhone || '';
                if (!phone || phone === '—') return;
                try {
                    await navigator.clipboard.writeText(phone);
                    showToast(`تم نسخ الرقم: ${phone}`);
                } catch (_) {
                    showToast('تعذر نسخ الرقم تلقائياً.');
                }
            });
        });
    }

    async function loadTeacherStudents(teacherId) {
        const results = qs('coordResults');
        const searchInput = qs('coordSearchInput');
        if (!teacherId) {
            currentData = null;
            if (searchInput) { searchInput.value = ''; searchInput.disabled = true; }
            if (qs('coordKpis')) qs('coordKpis').hidden = true;
            if (qs('coordGradePills')) qs('coordGradePills').hidden = true;
            if (qs('coordPrintBtn')) qs('coordPrintBtn').disabled = true;
            if (qs('coordExportCsvBtn')) qs('coordExportCsvBtn').disabled = true;
            if (results) {
                results.innerHTML = `
                    <div class="coord-empty">
                        <i class="fas fa-chalkboard-user" aria-hidden="true"></i>
                        <h3>اختر معلماً لبدء عرض الطلاب</h3>
                        <p>سيتم عرض جميع طلاب المعلم المختار مرتبين ومصنّفين حسب المرحلة الدراسية.</p>
                    </div>
                `;
            }
            return;
        }

        if (results) {
            results.innerHTML = `
                <div class="coord-empty">
                    <i class="fas fa-spinner fa-spin" aria-hidden="true"></i>
                    <h3>جاري تحميل طلاب المعلم...</h3>
                </div>
            `;
        }

        try {
            const res = await fetch(`${apiBase}/api/teachers/${encodeURIComponent(teacherId)}/students-directory`, authOptions());
            const data = await res.json().catch(() => null);
            if (!res.ok || !data?.success) {
                throw new Error(data?.message || 'تعذر تحميل بيانات الطلاب.');
            }
            currentData = data;
            activeGrade = 'ALL';
            if (searchInput) searchInput.disabled = false;
            renderView();
        } catch (err) {
            currentData = null;
            if (results) {
                results.innerHTML = `
                    <div class="coord-empty">
                        <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                        <h3>تعذر تحميل الطلاب</h3>
                        <p>${esc(err.message)}</p>
                    </div>
                `;
            }
        }
    }

    function exportCsv() {
        const groups = getFilteredGroups();
        if (!groups.length) return;
        const rows = [['المرحلة الدراسية', 'اسم الطالب كامل', 'رقم الموبايل']];
        groups.forEach(group => {
            group.students.forEach(s => {
                rows.push([group.grade, s.fullName, s.phone]);
            });
        });
        const csv = '\uFEFF' + rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `students-${(currentData?.teacher?.name || 'teacher').replace(/\s+/g, '-')}.csv`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('تم تصدير ملف CSV بنجاح.');
    }

    document.addEventListener('DOMContentLoaded', () => {
        if (!guardAccess()) return;
        bindThemeAndLogout();
        loadTeachers();

        qs('coordTeacherSelect')?.addEventListener('change', event => loadTeacherStudents(event.target.value));
        qs('coordSearchInput')?.addEventListener('input', () => renderView());
        qs('coordPrintBtn')?.addEventListener('click', () => window.print());
        qs('coordExportCsvBtn')?.addEventListener('click', exportCsv);
    });
})();
