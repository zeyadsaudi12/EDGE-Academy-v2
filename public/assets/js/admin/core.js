
            // ===== SECURITY GUARD (الحاجز الأمني لحماية لوحة الإدارة) =====
            const currentUserGuard = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUserGuard || currentUserGuard.role !== 'admin') {
                window.location.href = 'admin-login';
            }
            localStorage.removeItem('apiUrl');
            const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        let _users = [], _codes = [], _videos = [], _teachers = [], _courses = [], _violations = [], _teacherApplications = [];
        let _followerCounts = {}; // { teacherId: followerCount }
            let _activeCodeTab = 'active';
            let _userFilter = '', _gradeFilter = '';
            let _pendingConfirm = null;
            let _lastGenCodes = [];


            // ===== TOAST =====
            function toast(msg, type = 'info') {
                const c = document.getElementById('toast-container');
                const t = document.createElement('div');
                const icons = { success: 'ti-check', error: 'ti-x', info: 'ti-info-circle' };
                t.className = `toast ${type}`;
                t.innerHTML = `<i class="ti ${icons[type] || 'ti-info-circle'}" style="font-size:18px"></i> ${msg}`;
                c.appendChild(t);
                setTimeout(() => t.remove(), 3500);
            }

            // ===== MODAL =====
            function showModal(title, msg, onConfirm) {
                document.getElementById('modal-title').textContent = title;
                document.getElementById('modal-msg').textContent = msg;
                document.getElementById('confirmModal').classList.add('open');
                _pendingConfirm = onConfirm;
            }
            function closeModal() { document.getElementById('confirmModal').classList.remove('open'); _pendingConfirm = null; }
            document.getElementById('modal-confirm-btn').onclick = () => { if (_pendingConfirm) _pendingConfirm(); closeModal(); };

            // ===== GRADE PILLS =====
            document.querySelectorAll('.grade-pill').forEach(pill => {
                pill.addEventListener('click', () => {
                    const cb = pill.querySelector('input[type="checkbox"]');
                    setTimeout(() => pill.classList.toggle('checked', cb.checked), 0);
                });
            });

            function resetPills(containerId) {
                document.querySelectorAll(`#${containerId} .grade-pill`).forEach(p => {
                    p.classList.remove('checked');
                    p.querySelector('input').checked = false;
                });
            }

            // ===== NAVIGATION =====
            let _onlinePollInterval = null;

            async function loadOnlineUsers() {
                const loadingEl  = document.getElementById('online-users-loading');
                const tblWrapper = document.getElementById('online-users-table-wrapper');
                const emptyState = document.getElementById('online-users-empty');
                const errorState = document.getElementById('online-users-error');
                const tbody      = document.getElementById('online-users-tbody');
                const badge      = document.getElementById('online-count-badge');

                // Show loading, hide others
                if (loadingEl)  loadingEl.style.display  = 'flex';
                if (tblWrapper) tblWrapper.style.display  = 'none';
                if (emptyState) emptyState.style.display  = 'none';
                if (errorState) errorState.style.display  = 'none';

                try {
                    // Timeout after 10 seconds
                    const controller = new AbortController();
                    const timeout = setTimeout(() => controller.abort(), 10000);

                    const res = await fetch(`${API}/api/users/online`, { signal: controller.signal });
                    clearTimeout(timeout);

                    const onlineUsers = await res.json();

                    if (loadingEl) loadingEl.style.display = 'none';

                    if (!onlineUsers || onlineUsers.length === 0) {
                        if (tblWrapper) tblWrapper.style.display = 'none';
                        if (emptyState) emptyState.style.display = 'flex';
                        if (badge) badge.style.display = 'none';
                        return;
                    }

                    if (tblWrapper) tblWrapper.style.display = 'block';
                    if (emptyState) emptyState.style.display = 'none';

                    // Update badge
                    if (badge) {
                        badge.style.display = 'inline';
                        badge.textContent = onlineUsers.length;
                    }

                    // Update sidebar nav badge
                    const navBadge = document.getElementById('nav-online-count');
                    if (navBadge) navBadge.textContent = onlineUsers.length;

                    tbody.innerHTML = onlineUsers.map(u => {
                        const lastActiveRaw = u.lastActive;
                        let lastActiveDate;
                        // MongoDB UTCDateTime comes as {$date: ms} or ISO string
                        if (lastActiveRaw && typeof lastActiveRaw === 'object' && lastActiveRaw['$date']) {
                            lastActiveDate = new Date(lastActiveRaw['$date']);
                        } else {
                            lastActiveDate = new Date(lastActiveRaw);
                        }
                        const lastActiveTime = lastActiveDate.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
                        const secondsAgo = Math.round((Date.now() - lastActiveDate.getTime()) / 1000);
                        const agoText = secondsAgo < 60 ? `منذ ${secondsAgo} ثانية` : `منذ ${Math.round(secondsAgo/60)} دقيقة`;
                        return `
                    <tr>
                        <td style="font-weight: 700; color: var(--accent);">${escapeAdminHtml(u.firstName || '')} ${escapeAdminHtml(u.lastName || '')}</td>
                        <td>${escapeAdminHtml(u.phone || '—')}</td>
                        <td><span class="badge" style="background: var(--bg3); color: var(--txt1);">${escapeAdminHtml(u.grade || '—')}</span></td>
                        <td style="direction: ltr;">${escapeAdminHtml(agoText)} (${escapeAdminHtml(lastActiveTime)})</td>
                        <td>
                            <span style="display: inline-flex; align-items: center; gap: 6px; color: #2ca772; font-weight: 700; font-size: 0.85rem;">
                                <span style="width: 8px; height: 8px; background: #2ca772; border-radius: 50%; animation: pulse 1.5s infinite; display: inline-block;"></span>
                                نشط الآن
                            </span>
                        </td>
                    </tr>
                `;
                    }).join('');
                } catch (err) {
                    if (loadingEl) loadingEl.style.display = 'none';
                    if (err.name === 'AbortError') {
                        // Timeout - show error
                        if (errorState) errorState.style.display = 'flex';
                    } else {
                        console.error('Error loading online users:', err);
                        if (errorState) errorState.style.display = 'flex';
                    }
                }
            }

            function showSection(name, btn) {
                document.querySelectorAll('.section').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = '';
                });

                let secId = name;
                if (secId === 'exams') secId = 'manage-exams';
                const target = document.getElementById(`section-${secId}`);
                if (target) {
                    target.classList.add('active');
                    target.style.display = 'block';
                }

                document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.nav-sub-item').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.nav-dropdown-toggle').forEach(b => b.classList.remove('has-active'));
                if (btn) btn.classList.add('active');
                btn?.closest('.admin-nav-group')?.setAttribute('open', '');

                // Close sidebar on mobile
                const sb = document.querySelector('.sidebar');
                if (sb) sb.classList.remove('active');
                document.querySelector('.sidebar-backdrop')?.classList.remove('visible');
                document.body.classList.remove('sidebar-open');

                window.scrollTo({ top: 0, behavior: 'instant' });

                // Manage online users polling
                if (_onlinePollInterval) {
                    clearInterval(_onlinePollInterval);
                    _onlinePollInterval = null;
                }
                if (name === 'online') {
                    loadOnlineUsers();
                    _onlinePollInterval = setInterval(loadOnlineUsers, 5000); // 5s refresh
                }
                if (name === 'banners') {
                    loadAdminBanners();
                    if (typeof loadBannerTeachersSelect === 'function') loadBannerTeachersSelect();
                }
                if (name === 'coordinators') {
                    loadCoordinators();
                }
                if (name === 'support') {
                    const frame = document.getElementById('adminSupportFrame');
                    if (frame && !frame.getAttribute('src')) {
                        frame.src = frame.dataset.src;
                    }
                    refreshAdminSupportCount();
                }
                if (name === 'manage-courses') {
                    if (typeof loadAdminCourses === 'function') loadAdminCourses();
                }
                if (name === 'manage-exams' || name === 'exams') {
                    if (typeof loadExamsAdmin === 'function') loadExamsAdmin();
                }
                if (name === 'wallet-deposits') loadWalletDeposits();
                if (name === 'site-appearance' && typeof loadSiteAppearanceSettings === 'function') {
                    loadSiteAppearanceSettings();
                }
                if (name === 'add-course') {
                    // Populate teacher selects with already-loaded teachers
                    if (typeof populateCourseTeacherSelects === 'function' && _teachers.length > 0) {
                        populateCourseTeacherSelects(_teachers);
                    }
                }

                const titles = {
                    violations: ['سجل الاختراقات والرقابة الأمنية', 'مراقبة محاولات تسجيل البث وتصوير المحاضرات'],
                    overview: ['نظرة عامة', 'إحصائيات المنصة الشاملة'],
                    users: ['الطلاب', 'قائمة الطلاب المسجلين'],
                    'wallet-deposits': ['طلبات شحن المحفظة', 'مراجعة التحويلات وإضافة الرصيد بعد التحقق'],
                    support: ['مركز الدعم الفني', 'إدارة تذاكر الطلاب والرد عليها'],
                    codes: ['إدارة الأكواد', 'تتبع وإدارة أكواد الشحن'],
                    online: ['المتصلون الآن', 'الطلاب النشطون على المنصة'],
                    'add-video': ['إضافة فيديو', 'رفع محاضرة جديدة للمنصة'],
                    'generate-codes': ['توليد أكواد', 'إنشاء وتصدير أكواد الشحن'],
                    'add-teacher': ['إضافة معلمين', 'أضف معلماً جديداً للمنصة'],
                    'edit-teachers': ['تعديل المعلمين', 'تعديل وحذف المعلمين المضافين'],
                    teachers: ['إدارة المعلمين', 'إضافة وحذف المعلمين'],
                    'manage-videos': ['التحكم بالفيديوهات', 'إدارة وتعديل وقفل الفيديوهات المرفوعة'],
                    exams: ['إدارة الامتحانات', 'عرض وتعديل وحذف الامتحانات ونتائج الطلاب'],
                    'manage-exams': ['إدارة الامتحانات', 'عرض وتعديل وحذف الامتحانات ونتائج الطلاب'],
                    banners: ['إعلانات الهيرو', 'إدارة الصور الإعلانية على الصفحة الرئيسية'],
                    coordinators: ['حسابات المتابعة', 'إنشاء وإدارة حسابات بوابة متابعة طلاب المعلمين'],
                    'site-appearance': ['هوية وشكل المنصة', 'تخصيص الألوان والخطوط والبطاقات لجميع صفحات المنصة'],
                    'play-study': ['لوحة تحكم ومراقبة Play & Study', 'مراقبة محاولات ونقاط الطلاب، التصدي لمحاولات الغش، إيقاف اللعبة وحظر الطلاب المخالفين، وتعديل النقاط ورصيد الطاقة'],
                    'add-course': ['إضافة كورس', 'أضف كورساً جديداً للمنصة'],
                    'manage-courses': ['عرض وإدارة الكورسات', 'تعديل وإخفاء وحذف الكورسات وفيديوهاتها']
                };
                const [title, sub] = titles[name] || ['لوحة التحكم', ''];
                document.getElementById('topbar-title').textContent = title;
                document.getElementById('topbar-sub').textContent = sub;
            }

            // Wallet deposits module loaded from /js/admin/wallet.js
            async function loadCoordinators() {
                const container = document.getElementById('coordinators-list');
                if (!container) return;
                container.innerHTML = '<p style="color:var(--txt3); text-align:center; padding: 20px 0;">جاري تحميل الحسابات...</p>';
                try {
                    const res = await fetch(`${API}/api/users/coordinators`, { credentials: 'include', cache: 'no-store' });
                    const d = await res.json();
                    if (!res.ok || !d.success) throw new Error(d.message || 'تعذر تحميل الحسابات');
                    const list = d.coordinators || [];
                    if (!list.length) {
                        container.innerHTML = '<p style="color:var(--txt3); text-align:center; padding: 20px 0;">لا توجد حسابات متابعة بعد.</p>';
                        return;
                    }
                    const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
                    container.innerHTML = list.map(c => `
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding:12px 14px; border-radius:12px; background:var(--bg3); border:1px solid var(--border2);">
                            <div style="min-width:0;">
                                <div style="font-weight:800; color:var(--txt); font-size:14px;">${esc([c.firstName, c.lastName].filter(Boolean).join(' '))}</div>
                                <div style="font-size:12px; color:var(--txt3); direction:ltr; text-align:right; margin-top:2px;">${esc(c.phone)}</div>
                            </div>
                            <span style="padding:4px 10px; border-radius:999px; font-size:11px; font-weight:800; background:rgba(61,142,240,0.14); color:var(--blue, #3d8ef0);">متابعة</span>
                        </div>
                    `).join('');
                } catch (err) {
                    container.innerHTML = `<p style="color:#ef4444; text-align:center; padding: 20px 0;">${err.message}</p>`;
                }
            }

            async function createCoordinatorAccount() {
                const firstName = (document.getElementById('coord-first-name')?.value || '').trim();
                const lastName = (document.getElementById('coord-last-name')?.value || '').trim();
                const phone = (document.getElementById('coord-phone')?.value || '').trim();
                const password = document.getElementById('coord-password')?.value || '';
                if (!firstName || !phone || !password) {
                    toast('أكمل الاسم الأول ورقم الموبايل وكلمة المرور', 'error');
                    return;
                }
                try {
                    const res = await fetch(`${API}/api/users/coordinators`, {
                        method: 'POST',
                        credentials: 'include',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ firstName, lastName, phone, password })
                    });
                    const d = await res.json();
                    if (res.ok && d.success) {
                        toast('تم إنشاء حساب المتابعة بنجاح ✅', 'success');
                        ['coord-first-name', 'coord-last-name', 'coord-phone', 'coord-password'].forEach(id => {
                            const el = document.getElementById(id);
                            if (el) el.value = '';
                        });
                        loadCoordinators();
                    } else {
                        toast(d.message || 'تعذر إنشاء الحساب', 'error');
                    }
                } catch (_) {
                    toast('خطأ في الاتصال بالخادم', 'error');
                }
            }
            // ===== TEACHER DROPDOWN =====
            function toggleTeachersDropdown() {
                const dropdown = document.getElementById('nav-teachers-dropdown');
                dropdown.classList.toggle('open');
            }

            function showTeacherSubSection(subName, btn) {
                // Open dropdown
                const dropdown = document.getElementById('nav-teachers-dropdown');
                dropdown.classList.add('open');

                // Hide all sections, show the target
                document.querySelectorAll('.section').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = '';
                });
                const targetSection = document.getElementById(`section-${subName}`);
                if (targetSection) {
                    targetSection.classList.add('active');
                    targetSection.style.display = 'block';
                }

                // Update nav item active states (clear all nav items)
                document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.nav-sub-item').forEach(b => b.classList.remove('active'));
                if (btn) btn.classList.add('active');

                // Toggle dropdown highlight
                document.querySelectorAll('.nav-dropdown-toggle').forEach(b => b.classList.remove('has-active'));
                const toggle = dropdown.querySelector('.nav-dropdown-toggle');
                toggle.classList.add('has-active');

                // Update topbar
                const subTitles = {
                    'add-teacher': ['إضافة معلمين', 'أضف معلماً جديداً للمنصة'],
                    'edit-teachers': ['تعديل المعلمين', 'تعديل وحذف المعلمين المضافين'],
                    'teacher-applications': ['طلبات انضمام المدرسين', 'راجع الطلبات الجديدة واتخذ قرارك']
                };
                const [title, sub] = subTitles[subName] || ['المعلمون', ''];
                document.getElementById('topbar-title').textContent = title;
                document.getElementById('topbar-sub').textContent = sub;

                window.scrollTo({ top: 0, behavior: 'instant' });

                // Close sidebar on mobile
                const sb = document.querySelector('.sidebar');
                if (sb) sb.classList.remove('active');
                document.querySelector('.sidebar-backdrop')?.classList.remove('visible');
                document.body.classList.remove('sidebar-open');
            }

            // ===== EXAMS DROPDOWN =====
            function toggleExamsDropdown() {
                const dropdown = document.getElementById('nav-exams-dropdown');
                if (!dropdown) return;
                const wasOpen = dropdown.classList.contains('open');
                dropdown.classList.toggle('open');
                if (!wasOpen) {
                    showExamSubSection('manage-exams', document.getElementById('nav-sub-manage-exams'));
                }
            }

            function showExamSubSection(subName, btn) {
                // Open dropdown
                const dropdown = document.getElementById('nav-exams-dropdown');
                if (dropdown) dropdown.classList.add('open');

                // Hide all sections, show the target
                document.querySelectorAll('.section').forEach(s => {
                    s.classList.remove('active');
                    s.style.display = '';
                });

                let secId = subName;
                if (secId === 'exams') secId = 'manage-exams';
                const targetSection = document.getElementById(`section-${secId}`);
                if (targetSection) {
                    targetSection.classList.add('active');
                    targetSection.style.display = 'block';
                }

                // Update nav item active states (clear all nav items)
                document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.nav-sub-item').forEach(b => b.classList.remove('active'));
                if (btn) btn.classList.add('active');

                // Toggle dropdown highlight
                document.querySelectorAll('.nav-dropdown-toggle').forEach(b => b.classList.remove('has-active'));
                if (dropdown) {
                    const toggle = dropdown.querySelector('.nav-dropdown-toggle');
                    if (toggle) toggle.classList.add('has-active');
                }

                // Update topbar
                const subTitles = {
                    'add-exam': ['إضافة امتحان جديد', 'أنشئ امتحاناً جديداً مع الأسئلة'],
                    'manage-exams': ['إدارة الامتحانات', 'عرض وتعديل وحذف الامتحانات ونتائج الطلاب']
                };
                const [title, sub] = subTitles[subName] || ['الامتحانات', ''];
                document.getElementById('topbar-title').textContent = title;
                document.getElementById('topbar-sub').textContent = sub;

                window.scrollTo({ top: 0, behavior: 'instant' });

                if (subName === 'manage-exams' || subName === 'exams') {
                    if (typeof loadExamsAdmin === 'function') {
                        loadExamsAdmin();
                    }
                }

                // Close sidebar on mobile
                const sb = document.querySelector('.sidebar');
                if (sb) sb.classList.remove('active');
                document.querySelector('.sidebar-backdrop')?.classList.remove('visible');
                document.body.classList.remove('sidebar-open');
            }

            async function refreshAdminSupportCount() {
                try {
                    const res = await fetch(`${API}/api/support/admin?status=open`, { credentials: 'same-origin' });
                    const data = await res.json().catch(() => ({}));
                    const badge = document.getElementById('nav-support-open-count');
                    if (badge && data?.success) {
                        badge.textContent = String((data.tickets || []).length);
                    }
                } catch (_) {}
            }

            function reloadAdminSupportFrame() {
                const frame = document.getElementById('adminSupportFrame');
                if (!frame) return;
                frame.src = frame.dataset.src || 'support?embed=1';
                refreshAdminSupportCount();
            }

            // ===== LOAD DATA =====
        async function loadAll() {
            refreshAdminSupportCount();
        try {
            const [uR, cR, vR, tR, fcR, crsR, violR, appR] = await Promise.all([
                fetch(`${API}/api/users`), fetch(`${API}/api/codes`),
                fetch(`${API}/api/videos?includeHidden=true`), fetch(`${API}/api/teachers?includeHidden=true`, { cache: 'no-store' }),
                fetch(`${API}/api/teachers/follower-counts`),
                fetch(`${API}/api/courses?includeHidden=true`).catch(() => null),
                fetch(`${API}/api/security/reports`).catch(() => null),
                fetch(`${API}/api/teacher-applications`).catch(() => null)
            ]);
            _users = await uR.json();
            _codes = await cR.json();
            _videos = await vR.json();
            _teachers = await tR.json();
            _followerCounts = await fcR.json();
            if (crsR && crsR.ok) {
                _courses = await crsR.json();
            }
            if (violR) {
                const violData = await violR.json();
                _violations = violData.reports || [];
            }
            if (appR && appR.ok) {
                const appData = await appR.json();
                _teacherApplications = appData.applications || [];
            }
        } catch (e) {
            _users = JSON.parse(localStorage.getItem('users')) || [];
            _codes = JSON.parse(localStorage.getItem('codes')) || [];
            _videos = JSON.parse(localStorage.getItem('videos')) || [];
            _teachers = [];
            _courses = [];
            _followerCounts = {};
            _violations = [];
            _teacherApplications = [];
            toast('تعذّر الاتصال بالخادم، البيانات محلية', 'error');
        }
        updateAll();
    }

            async function refreshData() {
                toast('جاري تحديث البيانات...', 'info');
                await loadAll();
                toast('تم تحديث البيانات بنجاح', 'success');
            }

            function updateAll() {
        updateSidebarStats();
        renderOverviewTable();
        renderUsersTable();
        populateCodesFilters();
        renderCodesPanels();
        renderTeachersAdmin();
        renderTeacherApplications();
        populateVideoSelectAdmin();
        populateTeacherSelectAdmin();
        populateCourseSelectAdmin();
        populateManageFilters();
        renderManageVideosTable();
        populateExamTeacherSelect();
        loadExamsAdmin();
        renderViolationsTable();
        // Populate teacher selects for the course management sections
        if (typeof populateCourseTeacherSelects === 'function') {
            populateCourseTeacherSelects(_teachers);
        }
        // Update courses nav badge
        const cBadge = document.getElementById('nav-courses-count');
        if (cBadge) cBadge.textContent = (_courses || []).length;
        const applicationsBadge = document.getElementById('nav-teacher-applications-count');
        if (applicationsBadge) applicationsBadge.textContent = _teacherApplications.filter(application => application.status === 'pending').length;
    }

            function escapeAdminHtml(value) {
                if (window.EdgeUI && typeof window.EdgeUI.escapeHtml === 'function') {
                    return window.EdgeUI.escapeHtml(value);
                }
                return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
            }

            function renderTeacherApplications() {
                const container = document.getElementById('teacher-applications-list');
                if (!container) return;
                const status = document.getElementById('teacher-application-status')?.value || 'pending';
                const items = _teacherApplications.filter(application => status === 'all' || application.status === status);
                if (!items.length) {
                    container.innerHTML = '<div class="empty-state" style="padding:42px 20px"><i class="ti ti-inbox"></i><h3>لا توجد طلبات هنا</h3><p>ستظهر طلبات انضمام المدرسين الجديدة في هذه القائمة.</p></div>';
                    return;
                }
                const labels = { pending: ['قيد المراجعة', '#e09b20'], approved: ['تم القبول', '#10b981'], rejected: ['تم الرفض', '#ef4444'] };
                container.innerHTML = items.map(application => {
                    const [statusLabel, color] = labels[application.status] || labels.pending;
                    const grades = (application.grades || []).map(grade => `<span class="teacher-grade-tag">${escapeAdminHtml(String(grade).replace('الصف ', ''))}</span>`).join('');
                    const created = application.createdAt ? new Date(application.createdAt).toLocaleDateString('ar-EG', { dateStyle: 'medium' }) : '—';
                    const actionButtons = application.status === 'pending' ? `<button class="action-btn" style="color:#10b981" onclick="reviewTeacherApplication('${application._id}', 'approve')" title="قبول"><i class="ti ti-check"></i></button><button class="action-btn danger" onclick="reviewTeacherApplication('${application._id}', 'reject')" title="رفض"><i class="ti ti-x"></i></button>` : '';
                    const deleteButton = application.status === 'rejected' ? `<button class="action-btn danger" onclick="deleteRejectedTeacherApplication('${application._id}')" title="حذف الطلب المرفوض نهائيًا"><i class="ti ti-trash"></i></button>` : '';
                    const photoAction = application.photoPath ? `<a class="action-btn" href="${escapeAdminHtml(application.photoPath)}" target="_blank" rel="noopener" title="عرض وتحميل الصورة الشخصية"><i class="ti ti-photo"></i></a>` : '';
                    return `<div class="teacher-row" data-teacher-application-id="${escapeAdminHtml(application._id)}" style="align-items:center"><div class="teacher-avatar-placeholder" style="background:linear-gradient(135deg,var(--accent),var(--teal));color:#fff"><i class="ti ti-user-plus"></i></div><div class="teacher-info"><div class="teacher-name-text">${escapeAdminHtml(application.fullName)}</div><div class="teacher-meta"><i class="ti ti-book"></i> ${escapeAdminHtml(application.subject)} · <i class="ti ti-calendar"></i> ${created}</div><div class="teacher-grades" style="margin-top:7px">${grades}</div><div class="teacher-meta" style="margin-top:8px"><i class="ti ti-mail"></i> ${escapeAdminHtml(application.email || 'لا يوجد بريد محفوظ')}<br><i class="ti ti-phone"></i> ${escapeAdminHtml(application.phone)} &nbsp; <i class="ti ti-brand-whatsapp"></i> ${escapeAdminHtml(application.whatsapp)}</div></div><div style="display:flex;flex-direction:column;gap:8px;align-items:center;min-width:120px"><span class="badge" style="background:${color}1a;color:${color}">${statusLabel}</span><div class="action-btns">${photoAction}${actionButtons}${deleteButton}</div></div></div>`;
                }).join('');
            }

            window.deleteRejectedTeacherApplication = function (id) {
                showModal('حذف الطلب نهائيًا', 'سيُحذف الطلب المرفوض وصورته من التخزين نهائيًا. لن يؤثر ذلك على حساب مدرس أو محتوى آخر.', async () => {
                    try {
                        const response = await fetch(`${API}/api/teacher-applications/${id}`, { method: 'DELETE' });
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok || !data.success) throw new Error(data.message || 'تعذّر حذف الطلب.');
                        toast(data.message, data.photoDeleted === false ? 'error' : 'success');
                        await loadAll();
                    } catch (error) {
                        toast(error.message || 'تعذّر الاتصال بالخادم.', 'error');
                    }
                });
            };

            window.reviewTeacherApplication = function (id, action) {
                const approving = action === 'approve';
                const title = approving ? 'قبول طلب المدرس' : 'رفض طلب المدرس';
                const message = approving ? 'سيُنشأ حساب المدرس وحساب المساعد، وستُرسل بيانات الدخول إلى البريد المسجل بالطلب. إذا تعذر الإرسال ستظهر لك البيانات لنسخها.' : 'سيتم نقل الطلب إلى قائمة الطلبات المرفوضة.';
                showModal(title, message, async () => {
                    try {
                        const response = await fetch(`${API}/api/teacher-applications/${id}/${action}`, { method: 'PUT' });
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحديث الطلب.');
                        toast(data.message, data.emailSent === false ? 'error' : 'success');
                        await loadAll();
                        if (approving && data.teacherAccount && data.assistantAccount) {
                            showTeacherAccountsCreated(data.teacher?.name || 'المدرس', data.teacherAccount, data.assistantAccount, {
                                sent: data.emailSent,
                                recipient: data.recipientEmail || ''
                            });
                        }
                    } catch (error) { toast(error.message || 'تعذر الاتصال بالخادم.', 'error'); }
                });
            };

            function showTeacherAccountsCreated(teacherName, teacherAccount, assistantAccount, emailDelivery = {}) {
                document.querySelector('.security-overlay')?.remove();
                const overlay = document.createElement('div');
                overlay.className = 'security-overlay';
                overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;z-index:99999;backdrop-filter:blur(8px);font-family:Cairo,sans-serif;direction:rtl;padding:18px;';
                const accounts = [
                    ['حساب المدرس — لوحة التحكم', teacherAccount],
                    ['حساب المساعد — الحضور', assistantAccount]
                ];
                const accountMarkup = accounts.map(([title, account]) => `
                    <div style="background:var(--bg3);padding:14px;border-radius:10px;border:1px solid var(--border2);text-align:right;margin-top:10px">
                        <strong style="display:block;color:var(--accent);margin-bottom:8px">${title}</strong>
                        <div style="font-family:monospace;font-size:.95rem;line-height:1.9">رقم الدخول: ${escapeAdminHtml(account.phone)}<br>كلمة المرور: ${escapeAdminHtml(account.password)}</div>
                    </div>`).join('');
                const emailStatus = emailDelivery.sent
                    ? `<p style="color:#10b981;font-weight:800">تم إرسال البيانات إلى ${escapeAdminHtml(emailDelivery.recipient)}.</p>`
                    : `<p style="color:#ef4444;font-weight:800">لم يُرسل البريد${emailDelivery.recipient ? ` إلى ${escapeAdminHtml(emailDelivery.recipient)}` : ''}. انسخ البيانات وسلّمها للمدرس.</p>`;
                overlay.innerHTML = `<div style="width:min(440px,100%);padding:28px;border:2px solid var(--accent);border-radius:16px;background:var(--bg2);box-shadow:0 10px 30px rgba(0,0,0,.5);text-align:center"><span style="font-size:2.8rem">🎉</span><h3 style="margin:8px 0;color:var(--accent)">تم قبول ${escapeAdminHtml(teacherName)}</h3>${emailStatus}<p style="color:var(--txt2);font-size:.84rem;line-height:1.6">الدخول للمنصة برقم الهاتف وكلمة المرور. انسخ البيانات الآن؛ كلمات المرور لا تُعرض مرة أخرى.</p>${accountMarkup}<button id="copy-teacher-accounts" class="edge-button edge-button--primary btn-primary" style="width:100%;margin-top:16px;padding:11px;border:0; cursor:pointer;font-family:inherit">نسخ الحسابين وإغلاق</button><button id="close-teacher-accounts" class="edge-button edge-button--secondary btn-ghost" style="width:100%;margin-top:8px;padding:11px; cursor:pointer;font-family:inherit">إغلاق</button></div>`;
                document.body.appendChild(overlay);
                const copyText = `حسابات ${teacherName}\nالبريد المرسل إليه: ${emailDelivery.recipient || 'غير متوفر'}\nحالة الإرسال: ${emailDelivery.sent ? 'تم الإرسال' : 'تعذر الإرسال'}\n\nحساب المدرس (لوحة التحكم)\nرقم الدخول: ${teacherAccount.phone}\nكلمة المرور: ${teacherAccount.password}\n\nحساب المساعد (الحضور)\nرقم الدخول: ${assistantAccount.phone}\nكلمة المرور: ${assistantAccount.password}`;
                document.getElementById('copy-teacher-accounts').onclick = async () => {
                    try { await navigator.clipboard.writeText(copyText); toast('تم نسخ بيانات الحسابين بنجاح', 'success'); overlay.remove(); }
                    catch (_) { toast('تعذر النسخ تلقائيًا؛ انسخ البيانات يدويًا.', 'error'); }
                };
                document.getElementById('close-teacher-accounts').onclick = () => overlay.remove();
            }

            // تعبئة فلتر المعلمين داخل صفحة التحكم بالفيديوهات
            function populateManageFilters() {
                const sel = document.getElementById('manage-teacher-select');
                if (sel) {
                    const currentTeacher = sel.value;
                    sel.innerHTML = '<option value="">كل المعلمين والجهات</option>';
                    _teachers.forEach(t => {
                        const option = document.createElement('option');
                        option.value = t._id;
                        option.textContent = `${t.name} — ${t.providerType === 'professor' ? 'محاضر جامعي' : t.providerType === 'company' ? 'شركة' : 'مدرس'}`;
                        sel.appendChild(option);
                    });
                    if (currentTeacher) sel.value = currentTeacher;
                }
                const gradeSelect = document.getElementById('manage-grade-select');
                if (gradeSelect) {
                    const currentGrade = gradeSelect.value;
                    const values = new Set(Array.from(gradeSelect.options).slice(1).map(option => option.value || option.textContent));
                    _videos.forEach(video => {
                        (video.grades || []).forEach(grade => values.add(grade));
                    });
                    gradeSelect.innerHTML = '<option value="">كل الصفوف</option>';
                    [...values].filter(Boolean).forEach(value => {
                        const option = document.createElement('option');
                        option.value = value;
                        option.textContent = value.replace('الصف ', '');
                        gradeSelect.appendChild(option);
                    });
                    if (currentGrade) gradeSelect.value = currentGrade;
                }
            }

            // رندر جدول المحاضرات للتحكم بها
            function renderManageVideosTable() {
                const tb = document.getElementById('manage-videos-table-body');
                if (!tb) return;

                const tFilter = document.getElementById('manage-teacher-select').value;
                const gFilter = document.getElementById('manage-grade-select').value;

                let list = [..._videos];
                if (tFilter) list = list.filter(v => v.teacherId === tFilter);
                if (gFilter) list = list.filter(v => v.grades && v.grades.includes(gFilter));

                if (!list.length) {
                    tb.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 40px; color: var(--txt3);">لا توجد محاضرات تطابق الفلاتر المحددة</td></tr>';
                    return;
                }

                tb.innerHTML = list.map(v => {
                    const teacher = _teachers.find(t => t._id === v.teacherId);
                    const tName = teacher ? teacher.name : '—';
                    const targetLabel = v.audienceType === 'university'
                        ? `<span class="badge badge-blue">جامعي · ${v.university || '—'}</span>`
                        : v.audienceType === 'professional'
                            ? `<span class="badge badge-blue">تدريب · ${v.organization || 'جهة عامة'}${v.university ? ` / ${v.university}` : ''}${v.specialty ? ` / ${v.specialty}` : ''}</span>`
                            : (v.grades || []).map(g => `<span class="badge badge-blue" style="font-size:10px; padding:2px 6px;">${g.replace('الصف ', '')}</span>`).join('') || '—';
                    const course = _courses.find(c => c._id === v.courseId);
                    const courseBadge = course
                        ? `<span class="badge" style="background:rgba(221,168,82,0.15); color:var(--accent); font-size:10px; padding:2px 6px;">كورس: ${course.title}</span>`
                        : '';
                    const statusBadge = v.closed
                        ? '<span class="badge badge-red">مغلقة 🔒</span>'
                        : '<span class="badge badge-green">مفتوحة 🔓</span>';
                    const visibilityBadge = v.hidden
                        ? '<span class="badge badge-red">مخفية 👁️‍🗨️</span>'
                        : '<span class="badge badge-green">مرئية 👁️</span>';

                   return `
            <tr>
                <td style="font-weight:600; color:var(--txt)">${v.title} ${courseBadge}</td>
                <td>${tName}</td>
                <td>${v.price || 0} ج.م</td>
                <td><div style="display:flex; flex-wrap:wrap; gap:4px;">${targetLabel}</div></td>
                <td><div style="display:flex; flex-direction:column; gap:4px;">${statusBadge}${visibilityBadge}</div></td>
                <td>
                    <div class="action-btns">
                        <button class="action-btn" onclick="openWatchersModal('${v._id}', '${v.title.replace(/'/g, "\\'")}')" title="عرض المشتركين والمشاهدين">
                            <i class="ti ti-users"></i>
                        </button>
                        <button class="action-btn" onclick="viewQuestionsForVideo('${v._id}', '${v.title.replace(/'/g, "\\'")}')" title="أسئلة الطلاب">
                            <i class="ti ti-messages"></i>
                        </button>
                        <button class="action-btn" onclick="toggleVideoStatus('${v._id}')" title="${v.closed ? 'فتح للمشاهدة' : 'قفل المشاهدة'}">
                            <i class="ti ${v.closed ? 'ti-lock-open' : 'ti-lock'}"></i>
                        </button>
                        <button class="action-btn" onclick="toggleVideoVisibility('${v._id}')" title="${v.hidden ? 'إظهار للطلاب' : 'إخفاء عن الطلاب'}">
                            <i class="ti ${v.hidden ? 'ti-eye' : 'ti-eye-off'}"></i>
                        </button>
                        <button class="action-btn" onclick="openEditVideoModal('${v._id}')" title="تعديل">
                            <i class="ti ti-edit"></i>
                        </button>
                        <button class="action-btn danger" onclick="confirmDeleteVideo('${v._id}','${v.title}')" title="حذف">
                            <i class="ti ti-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
                }).join('');
            }

            window.filterManageVideos = function () {
                renderManageVideosTable();
            };

            // تفعيل قفل/فتح المحاضرة
            window.toggleVideoStatus = function (id) {
                fetch(`${API}/api/videos/${id}/toggle`, { method: 'PUT' })
                    .then(r => r.json()).then(d => {
                        if (d.success) {
                            toast('تم تغيير حالة المحاضرة بنجاح', 'success');
                            loadAll();
                        }
                    });
            };

            // تفعيل إخفاء/إظهار المحاضرة
            window.toggleVideoVisibility = function (id) {
                fetch(`${API}/api/videos/${id}/toggle-visibility`, { method: 'PUT' })
                    .then(r => r.json()).then(d => {
                        if (d.success) {
                            toast('تم تغيير حالة رؤية المحاضرة بنجاح', 'success');
                            loadAll();
                        }
                    });
            };

            // حذف المحاضرة
            window.confirmDeleteVideo = function (id, title) {
                showModal('حذف المحاضرة نهائيًا', `سيُحذف سجل المحاضرة وملفاتها وأكوادها غير المستخدمة، مع الاحتفاظ بسجلات الحضور وأسئلة الطلاب والأكواد المستخدمة. هل تريد المتابعة؟`, async () => {
                    try {
                        const response = await fetch(`${API}/api/videos/${id}`, { method: 'DELETE' });
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok || !data.success) throw new Error(data.message || 'تعذّر حذف المحاضرة.');
                        toast(data.message || `تم حذف المحاضرة "${title}"`, data.cleanupWarnings ? 'error' : 'success');
                        await loadAll();
                    } catch (error) {
                        toast(error.message || 'تعذّر الاتصال بالخادم.', 'error');
                    }
                });
            };

            async function loadPlayStudyQuestionStatus(videoId) {
                const status = document.getElementById('edit-video-quiz-status');
                const deleteButton = document.getElementById('edit-video-quiz-delete');
                if (!status || !deleteButton) return;
                status.textContent = 'جاري التحقق من بنك الأسئلة...';
                deleteButton.style.display = 'none';
                try {
                    const response = await fetch(`${API}/api/play-study/admin/videos/${encodeURIComponent(videoId)}/questions`);
                    const result = await response.json().catch(() => ({}));
                    if (!response.ok || !result.success) throw new Error(result.message || 'تعذر تحميل حالة الأسئلة');
                    if (result.data) {
                        status.textContent = `جاهز للطلاب: ${result.data.questionCount} سؤال — ${result.data.sourceFileName || 'ملف PDF'}`;
                        status.style.color = 'var(--teal)';
                        deleteButton.style.display = 'inline-flex';
                    } else {
                        status.textContent = 'لا يوجد بنك أسئلة لهذه المحاضرة بعد.';
                        status.style.color = 'var(--txt3)';
                    }
                } catch (error) {
                    status.textContent = error.message || 'تعذر التحقق من بنك الأسئلة.';
                    status.style.color = '#ef4444';
                }
            }

            window.uploadPlayStudyQuestions = async function () {
                const videoId = document.getElementById('edit-video-id')?.value;
                const questionFile = document.getElementById('edit-video-quiz-questions-pdf')?.files?.[0];
                const answerFile = document.getElementById('edit-video-quiz-answers-pdf')?.files?.[0];
                const button = document.getElementById('edit-video-quiz-upload');
                if (!videoId || !questionFile) {
                    toast('اختر ملف أسئلة PDF أولاً.', 'error');
                    return;
                }
                if (questionFile.type && questionFile.type !== 'application/pdf') {
                    toast('ملف الأسئلة لازم يكون PDF.', 'error');
                    return;
                }
                if (answerFile && answerFile.type && answerFile.type !== 'application/pdf') {
                    toast('مفتاح الإجابات لازم يكون PDF.', 'error');
                    return;
                }

                const formData = new FormData();
                formData.append('questionsPdf', questionFile);
                if (answerFile) formData.append('answersPdf', answerFile);
                if (button) button.disabled = true;
                try {
                    const response = await fetch(`${API}/api/play-study/admin/videos/${encodeURIComponent(videoId)}/questions`, {
                        method: 'POST',
                        body: formData
                    });
                    const result = await response.json().catch(() => ({}));
                    if (!response.ok || !result.success) throw new Error(result.message || 'تعذر حفظ أسئلة المحاضرة.');
                    toast(result.message || 'تم ربط الأسئلة بالمحاضرة.', 'success');
                    document.getElementById('edit-video-quiz-questions-pdf').value = '';
                    document.getElementById('edit-video-quiz-answers-pdf').value = '';
                    await loadPlayStudyQuestionStatus(videoId);
                } catch (error) {
                    toast(error.message || 'تعذر رفع ملف الأسئلة.', 'error');
                } finally {
                    if (button) button.disabled = false;
                }
            };

            window.deletePlayStudyQuestions = async function () {
                const videoId = document.getElementById('edit-video-id')?.value;
                if (!videoId) return;
                const confirmation = await Swal.fire({
                    title: 'حذف أسئلة التحدي؟',
                    text: 'لن يظهر تحدي هذه المحاضرة للطلاب حتى ترفع ملف أسئلة جديداً.',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'حذف الأسئلة',
                    cancelButtonText: 'إلغاء'
                });
                if (!confirmation.isConfirmed) return;
                try {
                    const response = await fetch(`${API}/api/play-study/admin/videos/${encodeURIComponent(videoId)}/questions`, { method: 'DELETE' });
                    const result = await response.json().catch(() => ({}));
                    if (!response.ok || !result.success) throw new Error(result.message || 'تعذر حذف الأسئلة.');
                    toast(result.message || 'تم حذف الأسئلة.', 'success');
                    await loadPlayStudyQuestionStatus(videoId);
                    if (typeof loadAdminPlayStudy === 'function') loadAdminPlayStudy();
                } catch (error) {
                    toast(error.message || 'تعذر حذف الأسئلة.', 'error');
                }
            };

            // فتح مودال التعديل وملء البيانات الحالية للمحاضرة
            window.openEditVideoModal = function (id) {
                const video = _videos.find(v => v._id === id);
                if (!video) return;
                document.getElementById('edit-video-id').value = video._id;
                document.getElementById('edit-video-title').value = video.title;
                document.getElementById('edit-video-price').value = video.price;
                document.getElementById('edit-video-link').value = video.link || "";
                document.getElementById('edit-video-exam-link').value = video.examLink || "";
                document.getElementById('edit-video-start-date').value = video.startDate || "";
                document.getElementById('edit-video-end-date').value = video.endDate || "";
                
                const courseSel = document.getElementById('edit-video-course-select');
                if (courseSel) {
                    courseSel.innerHTML = '<option value="">-- بدون كورس (محاضرة منفردة) --</option>';
                    _courses.forEach(c => {
                        const sel = (c._id === video.courseId) ? 'selected' : '';
                        courseSel.innerHTML += `<option value="${escapeAdminHtml(c._id)}" ${sel}>${escapeAdminHtml(c.title)}</option>`;
                    });
                }

                const reqExamSel = document.getElementById('edit-video-required-exam');
                if (reqExamSel) {
                    reqExamSel.innerHTML = '<option value="">-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --</option>';
                    if (window._allExams && window._allExams.length > 0) {
                        window._allExams.forEach(ex => {
                            const sel = (ex._id === video.requiredExamId) ? 'selected' : '';
                            reqExamSel.innerHTML += `<option value="${escapeAdminHtml(ex._id)}" ${sel}>${escapeAdminHtml(ex.title)} (${escapeAdminHtml(ex.subject || '')})</option>`;
                        });
                    }
                }

                const releaseInput = document.getElementById('edit-video-release-days');
                if (releaseInput) releaseInput.value = video.releaseAfterDays || 0;

                const hiddenInput = document.getElementById('edit-video-hidden');
                hiddenInput.checked = !!video.hidden;
                hiddenInput.closest('.grade-pill').classList.toggle('checked', hiddenInput.checked);
                document.getElementById('edit-video-quiz-questions-pdf').value = '';
                document.getElementById('edit-video-quiz-answers-pdf').value = '';
                document.getElementById('editVideoModal').classList.add('open');
                loadPlayStudyQuestionStatus(id);
            };

            window.closeEditModal = function () {
                document.getElementById('editVideoModal').classList.remove('open');
            };

            // حفظ بيانات التعديل
            window.handleSaveEditVideo = function (event) {
                event.preventDefault();
                const id = document.getElementById('edit-video-id').value;
                const title = document.getElementById('edit-video-title').value;
                const price = document.getElementById('edit-video-price').value;
                const link = document.getElementById('edit-video-link').value;
                const examLink = document.getElementById('edit-video-exam-link').value;
                const requiredExamId = document.getElementById('edit-video-required-exam')?.value || '';
                const startDate = document.getElementById('edit-video-start-date').value;
                const endDate = document.getElementById('edit-video-end-date').value;
                const courseId = document.getElementById('edit-video-course-select')?.value || '';
                const releaseAfterDays = parseInt(document.getElementById('edit-video-release-days')?.value || '0');
                const hidden = document.getElementById('edit-video-hidden').checked;

                fetch(`${API}/api/videos/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, price, link, examLink, requiredExamId, startDate, endDate, hidden, courseId, releaseAfterDays })
                }).then(r => r.json()).then(d => {
                    if (d.success) {
                        toast('تم تعديل بيانات المحاضرة بنجاح', 'success');
                        closeEditModal();
                        loadAll();
                    }
                });
            };

            // فتح وإغلاق القائمة الجانبية في الموبايل
            window.toggleSidebar = function () {
                const sidebar = document.querySelector('.sidebar');
                if (!sidebar) return;
                const isOpen = sidebar.classList.toggle('active');
                document.querySelector('.sidebar-backdrop')?.classList.toggle('visible', isOpen);
                document.body.classList.toggle('sidebar-open', isOpen);
            };

            function populateTeacherSelectAdmin() {
                const sel = document.querySelector('#section-add-video select[name="teacherId"]');
                if (!sel) return;
                const current = sel.value;
                sel.innerHTML = '<option value="">-- اختر معلماً --</option>';
                _teachers.forEach(t => {
                    const option = document.createElement('option');
                    const kind = t.providerType === 'professor' ? 'محاضر جامعي' : t.providerType === 'company' ? 'شركة' : 'مدرس مدارس';
                    option.value = t._id;
                    option.textContent = `${t.name} — ${kind}${t.subjectAr ? ` · ${t.subjectAr}` : ''}`;
                    option.dataset.providerType = t.providerType || 'teacher';
                    option.dataset.organization = t.organization || '';
                    option.dataset.specialty = t.subjectAr || '';
                    sel.appendChild(option);
                });
                if (current) sel.value = current;
                filterTeacherOptionsForAudience('av');
                onAdminVideoTeacherChange(sel);
            }

            function populateCourseSelectAdmin() {
                const sel = document.getElementById('add-video-course-select');
                if (!sel) return;
                const current = sel.value;
                sel.innerHTML = '<option value="">-- بدون كورس (محاضرة منفردة) --</option>';
                _courses.forEach(c => {
                    const option = document.createElement('option');
                    const scope = c.audienceType === 'university' ? ` · ${c.university || 'جامعة'}`
                        : c.audienceType === 'professional' ? ` · شركة${c.university ? ` · ${c.university}` : ''}` : '';
                    option.value = c._id;
                    option.textContent = `${c.title}${scope}`;
                    sel.appendChild(option);
                });
                if (current) sel.value = current;
                onAddVideoCourseChange(sel);
            }

            // ===== SIDEBAR STATS =====
            function updateSidebarStats() {
                const activated = _codes.filter(c => c.used || c.views > 0).length;
                document.getElementById('sb-users').textContent = _users.length;
                document.getElementById('sb-codes').textContent = _codes.length;
                document.getElementById('sb-videos').textContent = _videos.length;
                document.getElementById('sb-teachers').textContent = _teachers.length;
                document.getElementById('kpi-users').textContent = _users.length;
                document.getElementById('kpi-codes').textContent = _codes.length;
                document.getElementById('kpi-videos').textContent = _videos.length;
                document.getElementById('kpi-teachers').textContent = _teachers.length;
                document.getElementById('nav-users-count').textContent = _users.length;
                document.getElementById('nav-codes-count').textContent = _codes.length;
                const pct = _codes.length ? Math.round(activated / _codes.length * 100) : 0;
                document.getElementById('kpi-codes-sub').innerHTML = `<i class="ti ti-trending-up"></i> ${activated} مفعّل (${pct}%)`;
                const navViolationsBadge = document.getElementById('nav-violations-count');
    if (navViolationsBadge) navViolationsBadge.textContent = _violations.length;
            }

            // Overview, users, devices, and codes modules are loaded from:
            //   /js/admin/users.js
            //   /js/admin/codes.js

            // Teachers module loaded from /js/admin/teachers.js
            // Videos module loaded from /js/admin/videos.js
            // ===== GENERATE CODES =====
            function populateVideoSelectAdmin() {
                const sel = document.querySelector('#section-generate-codes select[name="videoSelect"]');
                if (!sel) return;
                sel.innerHTML = '<option value="">-- اختر الكورس أو الفيديو --</option>';

                if (_courses && _courses.length) {
                    let courseOpts = '<optgroup label="📚 الكورسات والباقات الكاملة">';
                    _courses.forEach(c => {
                        courseOpts += `<option value="${c._id}">[كورس] ${c.title} (${c.price || 0} ج.م)</option>`;
                    });
                    courseOpts += '</optgroup>';
                    sel.innerHTML += courseOpts;
                }

                if (_videos && _videos.length) {
                    let vidOpts = '<optgroup label="🎥 المحاضرات الفردية">';
                    _videos.forEach(v => {
                        vidOpts += `<option value="${v._id}">[محاضرة] ${v.title} (${v.price || 0} ج.م)</option>`;
                    });
                    vidOpts += '</optgroup>';
                    sel.innerHTML += vidOpts;
                }
            }

            function setPrice(targetId) {
                const course = (_courses || []).find(c => c._id === targetId);
                if (course) {
                    document.getElementById('code-price').value = course.price || 0;
                    return;
                }
                const video = (_videos || []).find(v => v._id === targetId);
                if (video) {
                    document.getElementById('code-price').value = video.price || 0;
                }
            }

            function handleGenerateCodes(event) {
                event.preventDefault();
                const form = event.target;
                const targetId = form.querySelector('select[name="videoSelect"]').value;
                const count = parseInt(form.querySelector('input[name="count"]').value);
                const value = parseInt(form.querySelector('input[name="price"]').value);
                if (!targetId) { toast('يرجى اختيار كورس أو فيديو', 'error'); return; }

                const course = (_courses || []).find(c => c._id === targetId);
                const video = (_videos || []).find(v => v._id === targetId);
                const videoTitle = course ? `كورس: ${course.title}` : (video ? video.title : 'عنصر');

                toast(`جاري توليد ${count} كود...`, 'info');
                fetch(`${API}/api/codes/generate`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ videoId: targetId, videoTitle, count, value })
                }).then(r => r.json()).then(d => {
                    if (d.success) {
                        _lastGenCodes = d.codes;
                        toast(`تم توليد ${d.codes.length} كود بنجاح!`, 'success');
                        showGenResult(d.codes);
                        exportCodesCSV(d.codes);
                        loadAll();
                    } else toast('خطأ: ' + d.message, 'error');
                }).catch(() => toast('خطأ في الاتصال', 'error'));
            }

            function showGenResult(codes) {
                const el = document.getElementById('gen-result');
                el.style.display = 'block';
                document.getElementById('gen-count').textContent = codes.length;
                document.getElementById('gen-codes-display').innerHTML = codes.map(c =>
                    `<div class="gen-code-chip">${c.code}</div>`
                ).join('');
            }

            function copyAllCodes() {
                const text = _lastGenCodes.map(c => c.code).join('\n');
                navigator.clipboard.writeText(text).then(() => toast('تم نسخ الأكواد', 'success'));
            }

            function exportCodesCSV(codes) {
                let csv = '\uFEFFالكود,القيمة,الفيديو\n';
                codes.forEach(c => { csv += `${c.code},${c.value},"${c.videoTitle}"\n`; });
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `codes_${Date.now()}.csv`;
                a.click();
            }

            // Exams module loaded from /js/admin/exams.js
            // Banners & video questions loaded from /js/admin/banners-questions.js
            // ===== THEME SWITCHER =====
            function toggleAdminTheme() {
                const isLight = document.body.classList.contains('light-mode');
                const newTheme = isLight ? 'dark' : 'light';
                applyAdminTheme(newTheme);
            }

            function applyAdminTheme(theme) {
                document.body.classList.toggle('light-mode', theme === 'light');
                localStorage.setItem('adminTheme', theme);
            }

            function getAdminTheme() {
                const saved = localStorage.getItem('adminTheme');
                if (saved === 'dark' || saved === 'light') return saved;
                return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }

            // ===== INIT =====

            // دالة خفيفة لتحديث عداد الـ sidebar فقط بدون تحميل كل البيانات
            async function updateOnlineBadge() {
                try {
                    const controller = new AbortController();
                    const timeout = setTimeout(() => controller.abort(), 8000);
                    const res = await fetch(`${API}/api/users/online`, { signal: controller.signal, credentials: 'include', cache: 'no-store' });
                    clearTimeout(timeout);
                    if (res.status === 401 || res.status === 403) {
                        localStorage.removeItem('currentUser');
                        window.location.href = 'admin-login';
                        return false;
                    }
                    const data = await res.json();
                    const count = Array.isArray(data) ? data.length : 0;
                    const navBadge = document.getElementById('nav-online-count');
                    if (navBadge) navBadge.textContent = count;
                    return true;
                } catch (_) { return true; }
            }

            document.addEventListener('DOMContentLoaded', function () {
                applyAdminTheme(getAdminTheme());
                updateOnlineBadge().then(sessionIsValid => {
                    if (!sessionIsValid) return;
                    loadAll().then(() => {
                        const params = new URLSearchParams(window.location.search);
                        if (params.get('section') !== 'teacher-applications') return;

                        showTeacherSubSection('teacher-applications', document.getElementById('nav-sub-teacher-applications'));
                        const targetId = params.get('id');
                        if (!targetId) return;
                        const target = Array.from(document.querySelectorAll('[data-teacher-application-id]'))
                            .find(row => row.dataset.teacherApplicationId === targetId);
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            target.style.outline = '2px solid var(--accent)';
                            target.style.outlineOffset = '3px';
                        }
                    });
                    setInterval(updateOnlineBadge, 30000);
                });
            }, { once: true });




            // Security violations loaded from /js/admin/security.js
