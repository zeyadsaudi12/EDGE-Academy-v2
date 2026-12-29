
        const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        let currentUser = null;
        try {
            currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        } catch (_) {
            localStorage.removeItem('currentUser');
        }

        let dashData = null;
        let attendanceMode = 'centers'; // 'centers' or 'govs'
        let donutChartInstance = null;
        let allFlattenedResults = [];

        // Curated Palette for Centers and Governorates
        const VIBRANT_PALETTE = [
            '#1a6bdb', '#00bfa6', '#ff6b35', '#8b5cf6', '#eab308',
            '#06b6d4', '#ec4899', '#10b981', '#f97316', '#6366f1',
            '#14b8a6', '#f43f5e', '#84cc16', '#3b82f6', '#a855f7'
        ];

        function escapeHtml(str = '') {
            const div = document.createElement('div');
            div.textContent = String(str);
            return div.innerHTML;
        }

        function logout() {
            fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
            localStorage.removeItem('currentUser');
            localStorage.removeItem('token');
            sessionStorage.removeItem('assistantLoggedIn');
            location.href = 'login';
        }

        
        function setThemeMode(theme) {
            if (typeof applyTheme === 'function') {
                applyTheme(theme);
            } else {
                document.body.classList.toggle('dark-mode', theme === 'dark');
                localStorage.setItem('theme', theme);
                document.querySelectorAll('.theme-switcher').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.theme === theme);
                });
            }
            if (donutChartInstance) {
                renderCentersAndLocationsGauge();
            }
            if (typeof renderComprehensiveAnalytics === 'function') {
                renderComprehensiveAnalytics(dashData ? dashData.analytics : null);
            }
        }

        function toggleLanguageMode(e) {
            if (e) e.preventDefault();
            const currentLang = localStorage.getItem('platformLanguage') || 'ar';
            const nextLang = currentLang === 'en' ? 'ar' : 'en';
            if (typeof setPlatformLanguage === 'function') {
                setPlatformLanguage(nextLang);
            } else {
                localStorage.setItem('platformLanguage', nextLang);
                location.reload();
            }
        }

        // Initialize theme & language from platform script (after script.js loads)
        document.addEventListener('DOMContentLoaded', () => {
            // script.js handles initTheme() and initLanguageSwitcher() automatically
            // But we call them explicitly here in case of timing issues
            if (typeof initTheme === 'function') initTheme();
            if (typeof initLanguageSwitcher === 'function') initLanguageSwitcher();
        });

        function toggleSidebar(open) {
            const sb = document.getElementById('dashSidebar');
            const bd = document.getElementById('dashSidebarBackdrop');
            const toggle = document.querySelector('.sidebar-mobile-toggle');
            if (!sb) return;
            if (window.innerWidth > 992) {
                const currentlyCollapsed = document.body.classList.contains('dash-sidebar-collapsed');
                const shouldCollapse = (open !== undefined) ? !open : !currentlyCollapsed;
                document.body.classList.toggle('dash-sidebar-collapsed', shouldCollapse);
                sb.classList.remove('open');
                bd?.classList.remove('show');
                toggle?.setAttribute('aria-expanded', String(!shouldCollapse));
                return;
            }
            const shouldOpen = (open !== undefined) ? open : !sb.classList.contains('open');
            sb.classList.toggle('open', shouldOpen);
            bd?.classList.toggle('show', shouldOpen);
            toggle?.setAttribute('aria-expanded', String(shouldOpen));
        }

        // Safe helper to set text content without throwing
        function setSafeText(id, val) {
            const el = document.getElementById(id);
            if (el) el.textContent = (val != null ? val : '0');
        }
        function setSafeWidth(id, pct) {
            const el = document.getElementById(id);
            if (el) el.style.width = pct;
        }

        // Auth Protection & Teacher Resolution
        const _urlParams = new URLSearchParams(window.location.search);
        if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
            location.href = 'login';
        } else if (currentUser.role === 'teacher' && !currentUser.teacherId) {
            location.href = 'login';
        } else {
            loadDashboard();
        }

        let allTeachersListForAdmin = [];

        async function loadDashboard() {
            try {
                let targetTeacherId = (currentUser.role === 'admin' && _urlParams.get('teacherId'))
                    ? _urlParams.get('teacherId')
                    : currentUser.teacherId;

                if (!targetTeacherId && currentUser.role === 'admin') {
                    try {
                        const tRes = await fetch(`${API}/api/teachers?includeHidden=true`);
                        allTeachersListForAdmin = await tRes.json();
                        if (Array.isArray(allTeachersListForAdmin) && allTeachersListForAdmin.length > 0) {
                            targetTeacherId = allTeachersListForAdmin[0]._id;
                        }
                    } catch (e) {
                        console.error('Failed to auto-select teacher for admin:', e);
                    }
                }

                if (!targetTeacherId) {
                    throw new Error('يرجى تحديد المعلم المطلوب عرض لوحته الإحصائية');
                }

                const res = await fetch(`${API}/api/teachers/dashboard/${targetTeacherId}?userId=${currentUser._id}`, { credentials: 'include' });
                if (res.status === 401) {
                    localStorage.removeItem('currentUser');
                    localStorage.removeItem('token');
                    window.location.href = 'login';
                    return;
                }
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.message || 'تعذر جلب البيانات');
                dashData = data;
                renderTeacherDashboard(data);
            } catch (err) {
                document.getElementById('dashLoader').innerHTML = `
                    <div style="color:#ef4444; font-weight:800; font-size:1.1rem;">
                        <i class="ti ti-alert-triangle" style="font-size:2rem; display:block; margin-bottom:8px;"></i>
                        حدث خطأ أثناء تحميل البيانات: ${escapeHtml(err.message)}
                        <br>
                        <button onclick="loadDashboard()" style="margin-top:14px; padding:8px 16px; border-radius:10px; background:var(--dash-primary); color:#fff; border:none; cursor:pointer;">إعادة المحاولة</button>
                    </div>
                `;
            }
        }

        
        // ── Chart.js Instances for Comprehensive Analytics ──
        let chartPlatformInstance = null;
        let chartMonthlySalesInstance = null;
        let chartTopInteractiveInstance = null;
        let chartTopGradesInstance = null;
        let chartTopGovsInstance = null;
        let chartActiveInactiveInstance = null;

        function scrollToSection(targetId, btn) {
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.tab-content-area').forEach(t => t.classList.remove('active'));

            if (btn && btn instanceof Element) {
                btn.classList.add('active');
            } else {
                const b = document.querySelector(`.sidebar-link[onclick*="${targetId}"]`);
                if (b) b.classList.add('active');
            }

            const overviewTab = document.getElementById('tab-overview');
            if (overviewTab) overviewTab.classList.add('active');

            if (window.innerWidth <= 992) {
                document.getElementById('dashSidebar')?.classList.remove('open');
            }

            setTimeout(() => {
                const el = document.getElementById(targetId);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    el.classList.add('highlight-section');
                    setTimeout(() => el.classList.remove('highlight-section'), 2000);
                }
            }, 60);
        }

        function renderComprehensiveAnalytics(an) {
            an = an || {};
            const isDark = document.body.classList.contains('dark-mode');
            const textColor = isDark ? '#f1f5f9' : '#1e293b';
            const mutedColor = isDark ? '#94a3b8' : '#64748b';
            const gridColor = isDark ? 'rgba(255, 255, 255, 0.07)' : 'rgba(0, 0, 0, 0.05)';

            // Real Data Extraction (Zero Fallbacks)
            const teachersCount = an.teachersCount || 0;
            const studentsCount = an.studentsCount || 0;
            const coursesCount = an.coursesCount || 0;
            const lecturesCount = an.lecturesCount || 0;

            const po = an.platformOverview || { teachers: teachersCount, students: studentsCount, courses: coursesCount, lectures: lecturesCount };
            const ms = an.monthlySales || [];
            const tis = an.topInteractiveStudents || [];
            const tg = an.topGrades || [];
            const govs = an.topGovs || [];
            const as = an.activeStudentsStats || { activeCount: 0, inactiveCount: 0, totalCount: 0 };
            const recLec = an.recentLectures || [];
            const recTeach = an.recentTeachers || [];
            const recStud = an.recentStudents || [];
            const inact = an.inactiveStudents || [];

            // 1. Top Stat Cards (Strictly Real)
            setSafeText('cardTeachersCount', teachersCount);
            setSafeText('cardStudentsCount', studentsCount);
            setSafeText('cardCoursesCount', coursesCount);
            setSafeText('cardLecturesCount', lecturesCount);

            // Render DOM lists & tables BEFORE Chart.js so a Chart error never hides real data
            const rlL = document.getElementById('recentLecturesList');
            if (rlL) {
                rlL.innerHTML = recLec.length ? recLec.map(l => `
                    <div class="recent-item-row">
                        <div>
                            <div class="recent-item-title">${escapeHtml(l.title)}</div>
                            <div class="recent-item-sub">${escapeHtml(l.teacherName || '')} | ${l.price != null ? l.price + ' ج' : 'مجانية'}</div>
                        </div>
                    </div>
                `).join('') : '<div style="text-align:center; padding:24px; color:var(--dash-muted); font-size:0.9rem; font-weight:700;">لا توجد محاضرات مضافة بعد.</div>';
            }

            const rtL = document.getElementById('recentTeachersList');
            if (rtL) {
                rtL.innerHTML = recTeach.length ? recTeach.map(t => `
                    <div class="recent-teacher-box">
                        <div class="recent-teacher-contacts">
                            ${t.phone ? `<a href="tel:${t.phone}" class="btn-contact-icon phone" title="اتصال"><i class="ti ti-phone"></i></a>` : ''}
                            ${t.whatsapp || t.phone ? `<a href="https://wa.me/20${(t.whatsapp || t.phone).replace(/^0+/, '')}" target="_blank" class="btn-contact-icon whatsapp" title="واتساب"><i class="ti ti-brand-whatsapp"></i></a>` : ''}
                        </div>
                        <div class="recent-teacher-info">
                            <div style="text-align:right;">
                                <div class="recent-item-title">${escapeHtml(t.name)}</div>
                                <div class="recent-item-sub">${escapeHtml(t.subjectAr || '')}</div>
                            </div>
                            <img src="${t.imagePath || 'imges/logo-light-mode.png'}" alt="${escapeHtml(t.name)}" class="recent-teacher-avatar" onerror="this.src='imges/logo-light-mode.png'">
                        </div>
                    </div>
                `).join('') : '<div style="text-align:center; padding:24px; color:var(--dash-muted); font-size:0.9rem; font-weight:700;">لا يوجد معلمون مضافون بعد.</div>';
            }

            const rsL = document.getElementById('recentStudentsList');
            if (rsL) {
                rsL.innerHTML = recStud.length ? recStud.map(s => `
                    <div class="recent-item-row">
                        <span class="recent-item-badge">${escapeHtml(s.timeAgo || 'مؤخراً')}</span>
                        <div style="text-align:right;">
                            <div class="recent-item-title">${escapeHtml(s.name)}</div>
                            <div class="recent-item-sub">${escapeHtml(s.grade || '')}</div>
                        </div>
                    </div>
                `).join('') : '<div style="text-align:center; padding:24px; color:var(--dash-muted); font-size:0.9rem; font-weight:700;">لا يوجد طلاب مسجلون بعد.</div>';
            }

            allInactiveStudents = inact;
            setSafeText('sideBadgeInactive', allInactiveStudents.length);
            renderInactiveStudentsTable(allInactiveStudents);

            setSafeText('badgeActiveCount', as.activeCount || 0);
            setSafeText('badgeInactiveCount', as.inactiveCount || 0);

            if (typeof Chart !== 'undefined') {
            try {
            // 2. Platform Overview Donut
            const pCtx = document.getElementById('chartPlatformOverview')?.getContext('2d');
            if (pCtx) {
                if (chartPlatformInstance) chartPlatformInstance.destroy();
                const totalItems = (po.teachers || 0) + (po.students || 0) + (po.courses || 0) + (po.lectures || 0);
                chartPlatformInstance = new Chart(pCtx, {
                    type: 'doughnut',
                    data: {
                        labels: totalItems > 0 ? ['المدرسين', 'الطلبة', 'الكورسات', 'المحاضرات'] : ['لا توجد بيانات'],
                        datasets: [{
                            data: totalItems > 0 ? [po.teachers || 0, po.students || 0, po.courses || 0, po.lectures || 0] : [1],
                            backgroundColor: totalItems > 0 ? ['#6366f1', '#f87171', '#14b8a6', '#f59e0b'] : [isDark ? '#334155' : '#e2e8f0'],
                            borderWidth: 3,
                            borderColor: isDark ? '#11203d' : '#ffffff',
                            hoverOffset: totalItems > 0 ? 6 : 0
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '66%',
                        plugins: {
                            legend: { display: false },
                            tooltip: { rtl: true, enabled: totalItems > 0 }
                        }
                    }
                });
            }

            // 3. Monthly Sales Line Chart (Strictly Real)
            const msCtx = document.getElementById('chartMonthlySales')?.getContext('2d');
            if (msCtx) {
                if (chartMonthlySalesInstance) chartMonthlySalesInstance.destroy();
                const months = ms.map(m => m.month);
                const totals = ms.map(m => m.total || 0);
                const regs = ms.map(m => m.registrations || 0);

                chartMonthlySalesInstance = new Chart(msCtx, {
                    type: 'line',
                    data: {
                        labels: months.length ? months : ['الشهر 1', 'الشهر 2', 'الشهر 3', 'الشهر 4', 'الشهر 5', 'الشهر الحالي'],
                        datasets: [
                            {
                                label: 'الإجمالي (ج)',
                                data: totals.length ? totals : [0, 0, 0, 0, 0, 0],
                                borderColor: isDark ? '#f8fafc' : '#1e293b',
                                backgroundColor: isDark ? '#f8fafc' : '#1e293b',
                                tension: 0.35,
                                borderWidth: 2.5,
                                pointRadius: 4,
                                yAxisID: 'y'
                            },
                            {
                                label: 'كورسات (ج)',
                                data: ms.map(m => m.courses || 0),
                                borderColor: '#3b82f6',
                                borderDash: [4, 4],
                                tension: 0.35,
                                borderWidth: 2,
                                pointRadius: 0,
                                yAxisID: 'y'
                            },
                            {
                                label: 'باكدجات (ج)',
                                data: ms.map(m => m.packages || 0),
                                borderColor: '#ef4444',
                                borderDash: [4, 4],
                                tension: 0.35,
                                borderWidth: 2,
                                pointRadius: 0,
                                yAxisID: 'y'
                            },
                            {
                                label: 'محاضرات (ج)',
                                data: ms.map(m => m.lectures || 0),
                                borderColor: '#06b6d4',
                                borderDash: [4, 4],
                                tension: 0.35,
                                borderWidth: 2,
                                pointRadius: 0,
                                yAxisID: 'y'
                            },
                            {
                                label: 'سناتر (ج)',
                                data: ms.map(m => m.centers || 0),
                                borderColor: '#eab308',
                                borderDash: [4, 4],
                                tension: 0.35,
                                borderWidth: 2,
                                pointRadius: 0,
                                yAxisID: 'y'
                            },
                            {
                                label: 'تسجيلات الطلبة',
                                data: regs.length ? regs : [0, 0, 0, 0, 0, 0],
                                borderColor: '#94a3b8',
                                backgroundColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(148, 163, 184, 0.18)',
                                fill: true,
                                tension: 0.4,
                                borderWidth: 2,
                                pointRadius: 3,
                                yAxisID: 'y1'
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        interaction: { mode: 'index', intersect: false },
                        scales: {
                            x: {
                                grid: { color: gridColor },
                                ticks: { color: mutedColor, font: { family: 'Outfit', size: 11 } }
                            },
                            y: {
                                type: 'linear',
                                display: true,
                                position: 'left',
                                grid: { color: gridColor },
                                ticks: { color: mutedColor, font: { family: 'Outfit', size: 11 } },
                                title: { display: true, text: 'الماليات', color: mutedColor },
                                beginAtZero: true
                            },
                            y1: {
                                type: 'linear',
                                display: true,
                                position: 'right',
                                grid: { drawOnChartArea: false },
                                ticks: { color: mutedColor, font: { family: 'Outfit', size: 11 } },
                                title: { display: true, text: 'تسجيلات (ع)', color: mutedColor },
                                beginAtZero: true
                            }
                        },
                        plugins: {
                            legend: {
                                position: 'top',
                                align: 'end',
                                rtl: true,
                                labels: {
                                    boxWidth: 14,
                                    font: { family: 'Cairo', size: 11, weight: '700' },
                                    color: textColor
                                }
                            },
                            tooltip: { rtl: true }
                        }
                    }
                });
            }

            // 4. Most Interactive Students Bar Chart (Strictly Real)
            const isCtx = document.getElementById('chartTopInteractiveStudents')?.getContext('2d');
            if (isCtx) {
                if (chartTopInteractiveInstance) chartTopInteractiveInstance.destroy();
                chartTopInteractiveInstance = new Chart(isCtx, {
                    type: 'bar',
                    data: {
                        labels: tis.length ? tis.map(s => s.name) : ['لا يوجد تفاعل مسجل'],
                        datasets: [{
                            label: 'المحاضرات المشاهدة',
                            data: tis.length ? tis.map(s => s.count) : [0],
                            backgroundColor: '#818cf8',
                            borderRadius: 6,
                            maxBarThickness: 34
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                grid: { display: false },
                                ticks: { color: textColor, font: { family: 'Cairo', size: 11, weight: '700' } }
                            },
                            y: {
                                grid: { color: gridColor },
                                ticks: { color: mutedColor, font: { family: 'Outfit', size: 11 }, stepSize: 1 },
                                beginAtZero: true
                            }
                        },
                        plugins: {
                            legend: { display: false },
                            tooltip: { rtl: true, enabled: tis.length > 0 }
                        }
                    }
                });
            }

            // 5. Sales Summary Box (Strictly Real)
            const ss = an.salesSummary || {};
            setSafeText('salesGrandVal', (ss.totalSales || 0) + ' ج');
            setSafeText('sideBadgeSales', (ss.totalSales || 0) + ' ج');
            setSafeText('subSalesCoursesVal', ss.courses?.amount || 0);
            setSafeText('subSalesCoursesOps', (ss.courses?.count || 0) + ' عملية');
            setSafeText('subSalesPackagesVal', ss.packages?.amount || 0);
            setSafeText('subSalesPackagesOps', (ss.packages?.count || 0) + ' عملية');
            setSafeText('subSalesLecturesVal', ss.lectures?.amount || 0);
            setSafeText('subSalesLecturesOps', (ss.lectures?.count || 0) + ' عملية');
            setSafeText('subSalesCentersVal', ss.centers?.amount || 0);
            setSafeText('subSalesCentersOps', (ss.centers?.count || 0) + ' عملية');

            // 6. Top 3 Grades Donut (Strictly Real)
            const tgCtx = document.getElementById('chartTopGrades')?.getContext('2d');
            const legendEl = document.getElementById('gradesLegendContainer');
            if (tgCtx) {
                if (chartTopGradesInstance) chartTopGradesInstance.destroy();
                const gradeColors = ['#6366f1', '#14b8a6', '#f59e0b'];
                chartTopGradesInstance = new Chart(tgCtx, {
                    type: 'doughnut',
                    data: {
                        labels: tg.length ? tg.map(g => g.grade) : ['لا توجد صفوف'],
                        datasets: [{
                            data: tg.length ? tg.map(g => g.count) : [1],
                            backgroundColor: tg.length ? gradeColors : [isDark ? '#334155' : '#e2e8f0'],
                            borderWidth: 3,
                            borderColor: isDark ? '#11203d' : '#ffffff'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '68%',
                        plugins: {
                            legend: { display: false },
                            tooltip: { rtl: true, enabled: tg.length > 0 }
                        }
                    }
                });

                if (legendEl) {
                    legendEl.innerHTML = tg.length ? tg.map((g, i) => `
                        <div class="g-legend-row">
                            <span style="display:inline-flex; align-items:center; gap:8px; color:var(--dash-text);">
                                <span style="width:10px; height:10px; border-radius:3px; background:${gradeColors[i % gradeColors.length]}; display:inline-block;"></span>
                                ${escapeHtml(g.grade)}
                            </span>
                            <span style="font-family:'Outfit'; color:var(--dash-muted);">${g.count}</span>
                        </div>
                    `).join('') : '<div style="text-align:center; padding:10px; color:var(--dash-muted); font-size:0.85rem;">لا توجد بيانات صفوف دراسية مسجلة بعد.</div>';
                }
            }

            // 7. Top 10 Governorates Horizontal Bar Chart (Strictly Real)
            const govCtx = document.getElementById('chartTopGovs')?.getContext('2d');
            if (govCtx) {
                if (chartTopGovInstance) chartTopGovInstance.destroy();
                const govColors = ['#6366f1', '#f87171', '#06b6d4', '#eab308', '#ec4899', '#8b5cf6', '#10b981', '#f97316', '#14b8a6', '#64748b'];

                chartTopGovInstance = new Chart(govCtx, {
                    type: 'bar',
                    data: {
                        labels: govs.length ? govs.map(g => g.governorate) : ['لا توجد محافظات مسجلة بعد'],
                        datasets: [{
                            data: govs.length ? govs.map(g => g.count) : [0],
                            backgroundColor: govs.map((_, idx) => govColors[idx % govColors.length]),
                            borderRadius: 4,
                            barThickness: 12
                        }]
                    },
                    options: {
                        indexAxis: 'y',
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                grid: { color: gridColor },
                                ticks: { color: mutedColor, font: { family: 'Outfit', size: 10 }, stepSize: 1 },
                                beginAtZero: true
                            },
                            y: {
                                grid: { display: false },
                                ticks: { color: textColor, font: { family: 'Cairo', size: 11, weight: '700' } }
                            }
                        },
                        plugins: {
                            legend: { display: false },
                            tooltip: { rtl: true, enabled: govs.length > 0 }
                        }
                    }
                });
            }

            // 8. Active vs Inactive Donut (Strictly Real)
            const actCtx = document.getElementById('chartActiveVsInactive')?.getContext('2d');
            if (actCtx) {
                if (chartActiveInactiveInstance) chartActiveInactiveInstance.destroy();
                const totalAct = (as.activeCount || 0) + (as.inactiveCount || 0);
                chartActiveInactiveInstance = new Chart(actCtx, {
                    type: 'doughnut',
                    data: {
                        labels: totalAct > 0 ? ['اشتروا اشتراكات', 'مسجلين فقط'] : ['لا يوجد طلاب'],
                        datasets: [{
                            data: totalAct > 0 ? [as.activeCount || 0, as.inactiveCount || 0] : [1],
                            backgroundColor: totalAct > 0 ? ['#14b8a6', isDark ? '#334155' : '#e2e8f0'] : [isDark ? '#334155' : '#e2e8f0'],
                            borderWidth: 3,
                            borderColor: isDark ? '#11203d' : '#ffffff'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '70%',
                        plugins: {
                            legend: { display: false },
                            tooltip: { rtl: true, enabled: totalAct > 0 }
                        }
                    }
                });

                setSafeText('badgeActiveCount', as.activeCount || 0);
                setSafeText('badgeInactiveCount', as.inactiveCount || 0);
            }
            } catch (chartErr) {
                console.warn('Chart rendering error:', chartErr);
            }
            }
        }

        let allInactiveStudents = [];
        function renderInactiveStudentsTable(list) {
            const tbody = document.getElementById('inactiveStudentsTbody');
            if (!tbody) return;
            if (!list || list.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:32px; color:var(--dash-muted);">لا يوجد طلبة غير مفعلين حالياً.</td></tr>';
                return;
            }

            tbody.innerHTML = list.map((s, idx) => `
                <tr>
                    <td style="text-align:center; font-weight:800; color:var(--dash-muted); font-family:'Outfit';">${s.index || (idx + 1)}</td>
                    <td style="font-weight:700; color:var(--dash-text);">${escapeHtml(s.name)}</td>
                    <td style="font-family:'Outfit'; direction:ltr; text-align:right;">
                        <a href="tel:${s.phone}" style="color:var(--dash-primary); text-decoration:none; font-weight:700;">${escapeHtml(s.phone)}</a>
                    </td>
                    <td>${escapeHtml(s.governorate || '—')}</td>
                    <td><span style="font-size:0.85rem; color:var(--dash-muted); font-weight:700;">${escapeHtml(s.grade || '—')}</span></td>
                    <td style="font-family:'Outfit'; font-size:0.85rem; color:var(--dash-muted);">${escapeHtml(s.createdAt || '—')}</td>
                    <td style="text-align:center;"><span class="status-pill-inactive">${escapeHtml(s.status || 'غير مفعل')}</span></td>
                </tr>
            `).join('');
        }

        function filterInactiveStudentsTable() {
            const query = (document.getElementById('inactiveSearchInput')?.value || '').toLowerCase().trim();
            const filtered = allInactiveStudents.filter(s => {
                const nameMatch = (s.name || '').toLowerCase().includes(query);
                const phoneMatch = (s.phone || '').toLowerCase().includes(query);
                const govMatch = (s.governorate || '').toLowerCase().includes(query);
                return nameMatch || phoneMatch || govMatch;
            });
            renderInactiveStudentsTable(filtered);
        }

        function filterSalesData() {
            const from = document.getElementById('salesFilterFrom')?.value;
            const to = document.getElementById('salesFilterTo')?.value;
            alert(`تم تطبيق فلتر المبيعات من ${from} إلى ${to}`);
        }

        
        function resolveImg(path) {
            if (!path) return 'imges/edge-square.jpg';
            if (path.startsWith('http')) return path;
            if (path.startsWith('/uploads/')) return API + path;
            if (path.startsWith('uploads/')) return API + '/' + path;
            return path;
        }
    
        function renderTeacherDashboard(d) {
            document.getElementById('dashLoader').style.display = 'none';
            document.getElementById('dashContent').style.display = 'block';

            const t = d.teacher || {};
            const providerType = ['teacher', 'professor', 'company'].includes(t.providerType) ? t.providerType : 'teacher';
            const isSchoolTeacher = providerType === 'teacher';
            document.body.dataset.providerType = providerType;
            document.querySelectorAll('[data-school-only="true"]').forEach(element => {
                element.hidden = !isSchoolTeacher;
                element.style.display = isSchoolTeacher ? '' : 'none';
            });
            setSafeText('sideTeacherStudentSectionTitle', isSchoolTeacher ? 'الطلاب والسناتر' : 'متابعة الطلاب');
            setSafeText('metricAttendTitle', isSchoolTeacher ? 'مرات الحضور المسجلة بالسناتر' : 'سجلات الحضور المسجلة');
            const s = d.stats || {};
            const attendances = d.attendances || [];
            const videos = d.videos || [];
            const exams = d.exams || [];
            const questions = d.questions || [];

            // Sidebar details
            setSafeText('sidebarTeacherName', t.name || 'المعلم');
            setSafeText('sidebarTeacherSubject', t.subjectAr || 'المادة');
            if (t.imagePath) {
                const imgEl = document.getElementById('sidebarAvatarImg');
                if (imgEl) {
                    imgEl.src = t.imagePath;
                    imgEl.style.display = 'block';
                }
                const fallbackEl = document.getElementById('sidebarAvatarFallback');
                if (fallbackEl) fallbackEl.style.display = 'none';
            }

            // Hero Details
            setSafeText('heroGreeting', `مرحباً بك يا أستاذ ${t.name || ''} 👋`);
            
            // Link to view teacher profile
            const profileLinkWrap = document.getElementById('heroProfileLinkWrap');
            if (profileLinkWrap) {
                profileLinkWrap.innerHTML = `<a href="teacher-profile?id=${t._id}" target="_blank" style="display:inline-flex; align-items:center; gap:6px; background:rgba(255,255,255,0.18); color:#fff; text-decoration:none; padding:7px 16px; border-radius:50px; font-weight:800; font-size:0.85rem; border:1px solid rgba(255,255,255,0.25); transition:all 0.2s;"><i class="ti ti-external-link"></i> معاينة البروفايل للطلاب</a>`;
            }

            // Populate admin teacher switcher if user is admin
            if (currentUser && currentUser.role === 'admin') {
                const adminSwitcherWrap = document.getElementById('adminTeacherSwitcherArea');
                if (adminSwitcherWrap) {
                    adminSwitcherWrap.style.display = 'block';
                    fetch(`${API}/api/teachers?includeHidden=true`)
                        .then(r => r.json())
                        .then(teachers => {
                            if (!Array.isArray(teachers)) return;
                            const selectEl = document.getElementById('adminTeacherSelect');
                            if (selectEl) {
                                selectEl.innerHTML = teachers.map(tc => `<option value="${tc._id}" ${String(tc._id) === String(t._id) ? 'selected' : ''}>${escapeHtml(tc.name)} (${escapeHtml(tc.subjectAr || '')})</option>`).join('');
                            }
                        })
                        .catch(err => console.error('Failed to load teachers for switcher:', err));
                }
            }
            const providerLabel = providerType === 'professor' ? 'الجامعة والمحاضرات' : providerType === 'company' ? 'الجهة التدريبية والدورات' : 'السناتر والصفوف';
            setSafeText('heroSubjectText', `لوحة متابعة ${providerLabel} وطلاب مادة ${t.subjectAr || ''} والامتحانات والمشاهدات`);

            // Active Students & Percentage calculations (strictly real data)
            const totalStudents = s.totalStudentsCount || 0;
            const activeStudents = s.viewersCount || 0;
            const activeRate = totalStudents > 0 ? Math.min(100, Math.round((activeStudents / totalStudents) * 100)) : 0;

            setSafeText('heroActiveRate', `${activeRate}%`);
            setSafeText('metricActivePct', `${activeRate}% نشاط`);
            setSafeText('metricActiveCount', activeStudents);
            setSafeWidth('metricActiveBar', `${activeRate}%`);
            setSafeText('metricTotalRegistered', totalStudents);
            setSafeText('metricActiveRatioText', totalStudents > 0 
                ? `${activeStudents} من أصل ${totalStudents} طالب`
                : 'لا يوجد طلاب مسجلين بعد');

            // Attendance & QR Scans (strictly real data)
            const attendCount = attendances.length;
            const attendBase = totalStudents > 0 ? totalStudents : (activeStudents > 0 ? activeStudents : 0);
            const attendRate = attendBase > 0 ? Math.min(100, Math.round((attendCount / attendBase) * 100)) : 0;
            setSafeText('metricAttendPct', `${attendRate}% حضور`);
            setSafeText('metricAttendCount', attendCount);
            setSafeWidth('metricAttendBar', `${attendRate}%`);
            setSafeText('metricAttendSub', attendCount > 0 
                ? `${attendCount} تسجيل حضور${isSchoolTeacher ? ' بالسناتر' : ''}`
                : 'لا توجد تسجيلات حضور بعد');

            // Exams & Results (strictly real data)
            const allResults = exams.flatMap(e => e.results || []);
            const totalResults = allResults.length;
            const passCount = allResults.filter(r => Number(r.percentage || 0) >= 50).length;
            const passRate = totalResults > 0 ? Math.round((passCount / totalResults) * 100) : 0;
            const avgScore = totalResults > 0 ? (allResults.reduce((a, b) => a + Number(b.percentage || 0), 0) / totalResults).toFixed(1) : 0;

            setSafeText('metricPassRate', `${passRate}% نجاح`);
            setSafeText('metricExamResultsCount', totalResults);
            setSafeWidth('metricPassBar', `${passRate}%`);
            setSafeText('metricAvgScore', totalResults > 0 ? `${avgScore}%` : '—');

            // Views & Inquiries (strictly real data)
            const totalViews = videos.reduce((acc, v) => acc + (v.watchers ? v.watchers.length : 0), 0);
            setSafeText('metricTotalViews', totalViews);
            setSafeText('metricInquiriesCount', `${questions.length} سؤال`);
            setSafeText('metricVideosCount', `${videos.length} فيديو`);
            const viewsRate = totalStudents > 0 ? Math.min(100, Math.round((totalViews / totalStudents) * 100)) : (totalViews > 0 ? 100 : 0);
            setSafeWidth('metricViewsBar', `${viewsRate}%`);

            // ── Top Stat Cards: populate from real data (works with or without analytics) ──
            const _an = d.analytics || {};
            setSafeText('cardTeachersCount', _an.teachersCount != null ? _an.teachersCount : (s.teachersCount != null ? s.teachersCount : 0));
            setSafeText('cardStudentsCount', _an.studentsCount != null ? _an.studentsCount : (s.totalStudentsCount != null ? s.totalStudentsCount : 0));
            setSafeText('cardCoursesCount', _an.coursesCount != null ? _an.coursesCount : (s.coursesCount != null ? s.coursesCount : (d.courses ? d.courses.length : 0)));
            setSafeText('cardLecturesCount', _an.lecturesCount != null ? _an.lecturesCount : (s.videosCount != null ? s.videosCount : videos.length));

            // Sidebar Badges
            setSafeText('sideBadgeVideos', videos.length);
            setSafeText('sideBadgeExams', exams.length);
            setSafeText('sideBadgeQuestions', questions.length);
            setSafeText('sideBadgeCenters', attendances.length);
            setSafeText('sideBadgeInactive', (_an.inactiveStudents || []).length);

            // Comprehensive Analytics
            if (typeof renderComprehensiveAnalytics === 'function') {
                renderComprehensiveAnalytics(d.analytics);
            }

            // Render Center / Location Gauge
            renderCentersAndLocationsGauge();

            // Render Leaderboard
            renderTopPerformers(allResults);

            // Render Attendance Table
            renderAttendanceTable(attendances);

            // Render Videos
            renderVideosAccordion(videos);

            // Render Exams
            renderExamsTable(exams);

            // Render Questions
            renderQuestionsGrid(questions);

            // Re-apply platform language in case user is in English mode
            if (typeof setPlatformLanguage === 'function') {
                setPlatformLanguage(localStorage.getItem('platformLanguage') || 'ar');
            }
        }

        // ════ TABS NAVIGATION ════
        
    function goBack() {
        if (document.referrer && document.referrer.includes(window.location.host) && !document.referrer.includes('/teacher-dashboard')) {
            window.history.back();
        } else if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = '/';
        }
    }

    function activateTab(tabId, btn) {
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            document.querySelectorAll('.tab-content-area').forEach(t => t.classList.remove('active'));

            const activeBtn = (btn instanceof Element) ? btn : null;
            if (activeBtn) {
                activeBtn.classList.add('active');
            } else {
                document.querySelectorAll('.sidebar-link').forEach(b => {
                    if (b.getAttribute('onclick')?.includes(`'${tabId}'`)) b.classList.add('active');
                });
            }

            const target = document.getElementById(`tab-${tabId}`);
            if (target) {
                target.classList.add('active');
                document.querySelector('.dash-main')?.scrollTo({ top: 0, behavior: 'smooth' });
            }

            if (window.innerWidth <= 992) {
                document.getElementById('dashSidebar')?.classList.remove('open');
            }

            // Trigger Chart.js redraws when tab changes
            setTimeout(() => {
                if (chartPlatformInstance) chartPlatformInstance.resize();
                if (chartActiveInactiveInstance) chartActiveInactiveInstance.resize();
                if (chartMonthlySalesInstance) chartMonthlySalesInstance.resize();
                if (chartTopInteractiveInstance) chartTopInteractiveInstance.resize();
                if (chartTopGradesInstance) chartTopGradesInstance.resize();
                if (chartTopGovsInstance) chartTopGovsInstance.resize();
                window.dispatchEvent(new Event('resize'));
            }, 60);
        }

        // ════ CENTERS & LOCATIONS CIRCULAR DONUT GAUGE ════
        function setAttendanceViewMode(mode) {
            attendanceMode = mode;
            document.getElementById('btnToggleCenters').classList.toggle('active', mode === 'centers');
            document.getElementById('btnToggleGovs').classList.toggle('active', mode === 'govs');
            renderCentersAndLocationsGauge();
        }

        function renderCentersAndLocationsGauge() {
            if (!dashData) return;
            const attendances = dashData.attendances || [];
            const videos = dashData.videos || [];
            const allWatchers = videos.flatMap(v => v.watchers || []);

            // Aggregate data by Center or Governorate
            const countMap = {};
            if (attendanceMode === 'centers') {
                attendances.forEach(a => {
                    const name = (a.center && a.center !== '—') ? a.center : 'غير محدد';
                    countMap[name] = (countMap[name] || 0) + 1;
                });
            } else {
                // By Governorate — from video watchers
                allWatchers.forEach(w => {
                    const gov = w.governorate && w.governorate !== '—' ? w.governorate : 'غير محدد';
                    countMap[gov] = (countMap[gov] || 0) + 1;
                });
            }

            const labels = Object.keys(countMap);
            const values = Object.values(countMap);
            const total = values.reduce((a, b) => a + b, 0);

            // ── إذا مفيش داتا حقيقية اعرض رسالة فارغة ومؤشر دائري محايد ──
            const breakdownGrid = document.getElementById('centersBreakdownGrid');
            if (labels.length === 0) {
                document.getElementById('cutoutTotalCount').textContent = '0';
                document.getElementById('cutoutLabelText').textContent = attendanceMode === 'centers' ? 'حاضر بالسناتر' : 'طالب مشاهد';
                if (donutChartInstance) { donutChartInstance.destroy(); donutChartInstance = null; }
                const isDark = document.body.classList.contains('dark-mode');
                const ctx = document.getElementById('chartCentersDonut')?.getContext('2d');
                if (ctx) {
                    donutChartInstance = new Chart(ctx, {
                        type: 'doughnut',
                        data: {
                            labels: ['لا توجد تسجيلات بعد'],
                            datasets: [{
                                data: [1],
                                backgroundColor: [isDark ? '#1e293b' : '#e2e8f0'],
                                borderWidth: 0
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: false,
                            cutout: '72%',
                            plugins: {
                                legend: { display: false },
                                tooltip: { enabled: false }
                            }
                        }
                    });
                }
                if (breakdownGrid) {
                    const modeLabel = attendanceMode === 'centers' ? 'سجلات حضور بالسنتر' : 'مشاهدين مسجلين';
                    breakdownGrid.innerHTML = `
                        <div style="color:var(--dash-muted); padding:32px 20px; text-align:center; grid-column:1/-1; font-size:0.95rem; font-weight:700;">
                            <i class="ti ti-map-pin-off" style="font-size:2.2rem; display:block; margin-bottom:10px; opacity:0.6; color:var(--dash-primary);"></i>
                            لا توجد ${modeLabel} حالياً.<br>
                            <small style="font-weight:600; font-size:0.85rem; opacity:0.8;">عندما يقوم المساعد بمسح كود حضور الطلاب في السنتر، ستظهر هنا نسب الطلاب لكل سنتر بلون مميز في المخطط الدائري تلقائياً.</small>
                        </div>
                    `;
                }
                return;
            }

            // Assign distinct color to every center
            const bgColors = labels.map((_, i) => VIBRANT_PALETTE[i % VIBRANT_PALETTE.length]);

            // Update Cutout Info
            document.getElementById('cutoutTotalCount').textContent = total;
            document.getElementById('cutoutLabelText').textContent = attendanceMode === 'centers' ? 'حاضر بالسناتر' : 'طالب مشاهد';

            // Render Chart.js Donut
            const ctx = document.getElementById('chartCentersDonut')?.getContext('2d');
            if (ctx) {
                if (donutChartInstance) donutChartInstance.destroy();
                donutChartInstance = new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels,
                        datasets: [{
                            data: values,
                            backgroundColor: bgColors,
                            borderWidth: 3,
                            borderColor: document.body.classList.contains('dark-mode') ? '#11203d' : '#ffffff',
                            hoverOffset: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: '72%',
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                rtl: true,
                                titleFont: { family: 'Cairo' },
                                bodyFont: { family: 'Cairo' },
                                callbacks: {
                                    label: function(ctx) {
                                        const val = ctx.raw || 0;
                                        const pct = total > 0 ? Math.round((val / total) * 100) : 0;
                                        return ` ${val} طالب (${pct}%)`;
                                    }
                                }
                            }
                        }
                    }
                });
            }

            // Render Color Breakdown Grid
            if (breakdownGrid) {
                breakdownGrid.innerHTML = labels.map((name, i) => {
                    const count = values[i];
                    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                    const color = bgColors[i];
                    return `
                        <div class="center-info-pill">
                            <div class="center-color-dot" style="background:${color}; box-shadow:0 0 0 3px ${color}33;"></div>
                            <div class="center-details">
                                <div class="center-name" title="${escapeHtml(name)}">${escapeHtml(name)}</div>
                                <div class="center-count-text">${count} ${attendanceMode === 'centers' ? 'طالب حاضر' : 'طالب'}</div>
                            </div>
                            <div class="center-pct-tag" style="color:${color};">${pct}%</div>
                        </div>
                    `;
                }).join('');
            }
        }

        // ════ TOP PERFORMERS (LEADERBOARD) ════
        function renderTopPerformers(results) {
            const studentMap = {};
            results.forEach(r => {
                if (!r.studentName || r.studentName === 'طالب') return;
                const key = (r.studentPhone && r.studentPhone !== '—') ? r.studentPhone : r.studentName;
                if (!studentMap[key]) {
                    studentMap[key] = {
                        name: r.studentName,
                        phone: r.studentPhone,
                        grade: r.grade,
                        gov: r.governorate,
                        totalScore: 0,
                        count: 0
                    };
                }
                studentMap[key].totalScore += Number(r.percentage || 0);
                studentMap[key].count += 1;
            });

            const top = Object.values(studentMap)
                .map(s => ({ ...s, avg: Math.round(s.totalScore / s.count) }))
                .sort((a, b) => b.avg - a.avg)
                .slice(0, 6);

            const wrap = document.getElementById('topStudentsListWrap');
            if (!wrap) return;

            if (!top.length) {
                wrap.innerHTML = `<div style="color:var(--dash-muted); padding:20px; text-align:center; grid-column:1/-1;">لا توجد درجات امتحانات كافية بعد لإظهار لوحة الشرف.</div>`;
                return;
            }

            wrap.innerHTML = top.map((st, idx) => {
                const medals = ['🥇', '🥈', '🥉', '🏅', '⭐', '✨'];
                const badgeColor = idx === 0 ? '#fef08a' : (idx === 1 ? '#e2e8f0' : (idx === 2 ? '#fed7aa' : '#f1f5f9'));
                const waText = encodeURIComponent(`أهلاً يا ${st.name}، فخور جداً بتفوقك وحصولك على المركز المتقدم (${st.avg}%) في مادتنا على منصة EDGE Academy. استمر في التألق! 🌟`);
                return `
                    <div class="center-info-pill" style="border-right:4px solid var(--dash-primary);">
                        <div style="font-size:1.5rem;">${medals[idx] || '🏆'}</div>
                        <div class="center-details">
                            <div class="center-name">${escapeHtml(st.name)}</div>
                            <div class="center-count-text">${escapeHtml(st.grade || '—')} · ${escapeHtml(st.gov || '—')}</div>
                        </div>
                        <div class="center-pct-tag" style="color:#16a34a;">${st.avg}%</div>
                        ${st.phone && st.phone !== '—' ? `
                            <a href="https://wa.me/20${st.phone.replace(/^0+/, '')}?text=${waText}" target="_blank" class="btn-wa-action" title="تهنئة واتساب">
                                <i class="ti ti-brand-whatsapp"></i>
                            </a>
                        ` : ''}
                    </div>
                `;
            }).join('');
        }

        // ════ ATTENDANCE TABLE ════
        let allAttendances = [];
        function renderAttendanceTable(list) {
            allAttendances = list || [];
            document.getElementById('totalAttendRecords').textContent = allAttendances.length;
            filterAttendanceLogs();
        }

        function filterAttendanceLogs() {
            const q = (document.getElementById('attendanceSearchInput')?.value || '').toLowerCase().trim();
            const tbody = document.getElementById('attendanceTableBody');
            if (!tbody) return;

            const filtered = allAttendances.filter(a =>
                !q ||
                (a.studentName && a.studentName.toLowerCase().includes(q)) ||
                (a.center && a.center.toLowerCase().includes(q)) ||
                (a.studentPhone && a.studentPhone.includes(q))
            );

            if (!filtered.length) {
                tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:30px; color:var(--dash-muted);">لا توجد سجلات حضور مسجلة بالسناتر حالياً.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map((a, i) => {
                const dateStr = a.scannedAt ? new Date(a.scannedAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : '—';
                const waMsg = encodeURIComponent(`أهلاً يا ${a.studentName}، تم تسجيل حضورك بنجاح في ${a.center || 'السنتر'} بمادة ${dashData?.teacher?.subjectAr || ''}.`);
                return `
                    <tr>
                        <td style="color:var(--dash-muted);">${i + 1}</td>
                        <td><b style="cursor:pointer; color:var(--dash-primary);" onclick="openTeacherStudentRecord('${a.studentId}')" title="انقر لفتح الملف الشامل وسجلات الطالب"><i class="ti ti-user"></i> ${escapeHtml(a.studentName || 'طالب')}</b></td>
                        <td><span style="font-weight:800; color:var(--dash-primary);">${escapeHtml(a.center || 'السنتر')}</span></td>
                        <td>${escapeHtml(a.day || '—')}</td>
                        <td>${escapeHtml(a.time || '—')}</td>
                        <td>${escapeHtml(a.grade || '—')}</td>
                        <td><small style="color:var(--dash-muted);">${dateStr}</small></td>
                        <td style="font-family:'Outfit';">${escapeHtml(a.studentPhone || '—')}</td>
                        <td>
                            ${a.studentPhone && a.studentPhone !== '—' ? `
                                <a href="https://wa.me/20${a.studentPhone.replace(/^0+/, '')}?text=${waMsg}" target="_blank" class="btn-wa-action">
                                    <i class="ti ti-brand-whatsapp"></i>
                                </a>
                            ` : '—'}
                        </td>
                    </tr>
                `;
            }).join('');
        }

        // ════ VIDEOS ACCORDION ════
        function renderVideosAccordion(videos) {
            const wrap = document.getElementById('videosAccordionWrap');
            document.getElementById('tabVideosCount').textContent = videos.length;
            if (!wrap) return;

            if (!videos.length) {
                wrap.innerHTML = `<div style="text-align:center; padding:40px; color:var(--dash-muted);">لم يتم رفع أي فيديوهات حتى الآن.</div>`;
                return;
            }

            wrap.innerHTML = videos.map((v, i) => {
                const watchers = v.watchers || [];
                return `
                    <div class="center-info-pill" style="margin-bottom:12px; display:block; padding:18px;" data-title="${escapeHtml(v.title.toLowerCase())}">
                        <div style="display:flex; align-items:center; justify-content:space-between; cursor:pointer;" onclick="toggleWatchersSection(${i})">
                            <div style="display:flex; align-items:center; gap:12px;">
                                <i class="ti ti-video" style="font-size:1.4rem; color:var(--dash-primary);"></i>
                                <span style="font-weight:900; font-size:1.05rem;">${escapeHtml(v.title)}</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:10px;">
                                <span style="background:var(--dash-primary-light); color:var(--dash-primary); padding:4px 12px; border-radius:999px; font-weight:800; font-size:0.85rem;">
                                    <i class="ti ti-eye"></i> ${watchers.length} مشاهدة
                                </span>
                                <i class="ti ti-chevron-down" id="vChevron-${i}" style="color:var(--dash-muted); transition:transform 0.2s;"></i>
                            </div>
                        </div>

                        <div id="vWatchers-${i}" style="display:none; margin-top:16px; padding-top:14px; border-top:1px dashed var(--dash-border);">
                            <div style="font-size:0.85rem; font-weight:800; color:var(--dash-muted); margin-bottom:10px;">الطلاب المشاهدون:</div>
                            ${watchers.length ? `
                                <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:10px;">
                                    ${watchers.map(w => `
                                        <div style="background:var(--dash-card); padding:10px 14px; border-radius:12px; border:1px solid var(--dash-border); display:flex; align-items:center; justify-content:space-between;">
                                            <div>
                                                <b>${escapeHtml(w.name)}</b>
                                                <div style="font-size:0.78rem; color:var(--dash-muted);">${escapeHtml(w.grade || '—')} · ${escapeHtml(w.governorate || '—')}</div>
                                            </div>
                                            ${w.phone && w.phone !== '—' ? `
                                                <a href="https://wa.me/20${w.phone.replace(/^0+/, '')}" target="_blank" class="btn-wa-action"><i class="ti ti-brand-whatsapp"></i></a>
                                            ` : ''}
                                        </div>
                                    `).join('')}
                                </div>
                            ` : `<div style="color:var(--dash-muted); font-size:0.85rem;">لم يسجل هذا الفيديو مشاهدات بعد.</div>`}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function toggleWatchersSection(idx) {
            const p = document.getElementById(`vWatchers-${idx}`);
            const c = document.getElementById(`vChevron-${idx}`);
            if (p) {
                const isOpen = p.style.display === 'block';
                p.style.display = isOpen ? 'none' : 'block';
                if (c) c.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        }

        function filterVideosTab() {
            const q = (document.getElementById('searchVideosInput')?.value || '').toLowerCase().trim();
            document.querySelectorAll('#videosAccordionWrap > div').forEach(el => {
                const title = el.getAttribute('data-title') || '';
                el.style.display = title.includes(q) ? 'block' : 'none';
            });
        }

        // ════ EXAMS TABLE ════
        function renderExamsTable(exams) {
            allFlattenedResults = [];
            const select = document.getElementById('selectExamFilter');
            if (select) {
                select.innerHTML = '<option value="ALL">جميع الامتحانات</option>';
                exams.forEach(e => {
                    const opt = document.createElement('option');
                    opt.value = e._id || e.title;
                    opt.textContent = e.title;
                    select.appendChild(opt);
                });
            }

            exams.forEach(exam => {
                (exam.results || []).forEach(r => {
                    allFlattenedResults.push({
                        examId: exam._id || exam.title,
                        examTitle: exam.title,
                        studentName: r.studentName || 'طالب',
                        grade: r.grade || '—',
                        gov: r.governorate || '—',
                        percentage: Number(r.percentage || 0),
                        phone: r.studentPhone || '—'
                    });
                });
            });

            allFlattenedResults.sort((a, b) => b.percentage - a.percentage);
            filterExamsTable();
        }

        function filterExamsTable() {
            const q = (document.getElementById('searchExamsInput')?.value || '').toLowerCase().trim();
            const examFilter = document.getElementById('selectExamFilter')?.value || 'ALL';
            const tbody = document.getElementById('examResultsTbody');
            if (!tbody) return;

            const filtered = allFlattenedResults.filter(r => {
                const matchExam = examFilter === 'ALL' || r.examId === examFilter || r.examTitle === examFilter;
                const matchQ = !q || r.studentName.toLowerCase().includes(q) || (r.phone && r.phone.includes(q));
                return matchExam && matchQ;
            });

            if (!filtered.length) {
                tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:30px; color:var(--dash-muted);">لا توجد نتائج مطابقة لبحثك.</td></tr>`;
                return;
            }

            tbody.innerHTML = filtered.map((r, i) => {
                let badgeColor = '#16a34a';
                let badgeText = 'ممتاز';
                if (r.percentage < 50) { badgeColor = '#dc2626'; badgeText = 'راسب'; }
                else if (r.percentage < 65) { badgeColor = '#ea580c'; badgeText = 'مقبول'; }
                else if (r.percentage < 75) { badgeColor = '#ca8a04'; badgeText = 'جيد'; }
                else if (r.percentage < 85) { badgeColor = '#0284c7'; badgeText = 'جيد جداً'; }

                const waMsg = encodeURIComponent(`أهلاً يا ${r.studentName}، درجتك في امتحان (${r.examTitle}) بمادة ${dashData?.teacher?.subjectAr || ''} هي ${r.percentage}% (${badgeText}).`);
                return `
                    <tr>
                        <td style="color:var(--dash-muted);">${i + 1}</td>
                        <td><b>${escapeHtml(r.studentName)}</b></td>
                        <td style="color:var(--dash-primary); font-weight:700;">${escapeHtml(r.examTitle)}</td>
                        <td>${escapeHtml(r.grade)}</td>
                        <td>${escapeHtml(r.gov)}</td>
                        <td><b style="font-family:'Outfit'; font-size:1.05rem;">${r.percentage}%</b></td>
                        <td><span style="color:${badgeColor}; font-weight:800;">${badgeText}</span></td>
                        <td style="font-family:'Outfit';">${escapeHtml(r.phone)}</td>
                        <td>
                            ${r.phone && r.phone !== '—' ? `
                                <a href="https://wa.me/20${r.phone.replace(/^0+/, '')}?text=${waMsg}" target="_blank" class="btn-wa-action"><i class="ti ti-brand-whatsapp"></i></a>
                            ` : '—'}
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function exportExamsCSV() {
            if (!allFlattenedResults.length) {
                alert('لا توجد نتائج لتصديرها');
                return;
            }
            const headers = ['م', 'اسم الطالب', 'الامتحان', 'الصف', 'المحافظة', 'النسبة المئوية', 'الهاتف'];
            const rows = allFlattenedResults.map((r, i) => [
                i + 1,
                `"${r.studentName.replace(/"/g, '""')}"`,
                `"${r.examTitle.replace(/"/g, '""')}"`,
                `"${r.grade.replace(/"/g, '""')}"`,
                `"${r.gov.replace(/"/g, '""')}"`,
                `"${r.percentage}%"`,
                `"${r.phone}"`
            ]);
            const csv = '\uFEFF' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `نتائج_الامتحانات_${new Date().toISOString().slice(0, 10)}.csv`;
            a.click();
            URL.revokeObjectURL(url);
        }

        // ════ QUESTIONS GRID ════
        function renderQuestionsGrid(questions) {
            const grid = document.getElementById('questionsCardsGrid');
            document.getElementById('tabQuestionsCount').textContent = questions.length;
            if (!grid) return;

            if (!questions.length) {
                grid.innerHTML = `<div style="text-align:center; padding:40px; color:var(--dash-muted); grid-column:1/-1;">لا توجد أسئلة من الطلاب حالياً.</div>`;
                return;
            }

            grid.innerHTML = questions.map(q => {
                const dateStr = q.createdAt ? new Date(q.createdAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : 'مؤخراً';
                const waText = encodeURIComponent(`أهلاً يا ${q.studentName || 'طالب'}، بخصوص سؤالك في مادة ${dashData?.teacher?.subjectAr || ''} على درس (${q.videoTitle || ''}):\n\n"${q.question || ''}"\n\nإجابتك كالتالي: `);
                return `
                    <div class="center-info-pill" style="display:flex; flex-direction:column; justify-content:space-between; gap:12px; border-right:4px solid var(--accent-orange);" data-q="${escapeHtml((q.studentName || '') + ' ' + (q.videoTitle || '') + ' ' + (q.question || '')).toLowerCase()}">
                        <div>
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
                                <b>${escapeHtml(q.studentName || 'طالب')}</b>
                                <span style="font-size:0.75rem; background:var(--dash-primary-light); color:var(--dash-primary); padding:3px 8px; border-radius:6px;">${escapeHtml(q.videoTitle || 'فيديو')}</span>
                            </div>
                            <div style="font-size:0.92rem; color:var(--dash-text); line-height:1.6; background:var(--dash-card); padding:10px; border-radius:8px; border:1px solid var(--dash-border);">
                                ${escapeHtml(q.question || '')}
                            </div>
                        </div>
                        <div style="display:flex; align-items:center; justify-content:space-between; border-top:1px solid var(--dash-border); padding-top:10px; width:100%;">
                            <small style="color:var(--dash-muted);">${dateStr}</small>
                            ${q.studentPhone && q.studentPhone !== '—' ? `
                                <a href="https://wa.me/20${q.studentPhone.replace(/^0+/, '')}?text=${waText}" target="_blank" style="display:inline-flex; align-items:center; gap:5px; padding:6px 12px; border-radius:8px; background:#22c55e; color:#fff; text-decoration:none; font-weight:800; font-size:0.8rem;">
                                    <i class="ti ti-brand-whatsapp"></i> رد عبر واتساب
                                </a>
                            ` : '<span style="font-size:0.78rem; color:var(--dash-muted);">الرقم غير مسجل</span>'}
                        </div>
                    </div>
                `;
            }).join('');
        }

        function filterQuestionsTab() {
            const q = (document.getElementById('searchQuestionsInput')?.value || '').toLowerCase().trim();
            document.querySelectorAll('#questionsCardsGrid > div').forEach(el => {
                const text = el.getAttribute('data-q') || '';
                el.style.display = text.includes(q) ? 'flex' : 'none';
            });
        }
    