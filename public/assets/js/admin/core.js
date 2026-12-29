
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
                        <td style="font-weight: 700; color: var(--accent);">${u.firstName || ''} ${u.lastName || ''}</td>
                        <td>${u.phone || '—'}</td>
                        <td><span class="badge" style="background: var(--bg3); color: var(--txt1);">${u.grade || '—'}</span></td>
                        <td style="direction: ltr;">${agoText} (${lastActiveTime})</td>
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
                    'play-study': ['لوحة تحكم ومراقبة Play & Study', 'مراقبة محاولات ونقاط الطلاب، التصدي لمحاولات الغش، إيقاف اللعبة وحظر الطلاب المخالفين، وتعديل النقاط ورصيد الطاقة'],
                    'add-course': ['إضافة كورس', 'أضف كورساً جديداً للمنصة'],
                    'manage-courses': ['عرض وإدارة الكورسات', 'تعديل وإخفاء وحذف الكورسات وفيديوهاتها']
                };
                const [title, sub] = titles[name] || ['لوحة التحكم', ''];
                document.getElementById('topbar-title').textContent = title;
                document.getElementById('topbar-sub').textContent = sub;
            }

            let _walletDepositStatus = 'pending';

            function walletAdminFetch(path, options = {}) {
                const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
                const headers = new Headers(options.headers || {});
                if (token) headers.set('Authorization', `Bearer ${token}`);
                return fetch(`${API}/api/wallet${path}`, {
                    ...options,
                    credentials: 'include',
                    cache: 'no-store',
                    headers
                });
            }

            window.loadWalletDeposits = async function () {
                const body = document.getElementById('wallet-deposits-table-body');
                if (!body) return;
                body.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--txt3)">جاري تحميل الطلبات...</td></tr>';
                try {
                    const response = await walletAdminFetch(`/admin/deposits?status=${encodeURIComponent(_walletDepositStatus)}`);
                    const data = await response.json();
                    if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحميل طلبات الشحن.');
                    const deposits = data.deposits || [];
                    const pendingCount = document.getElementById('nav-wallet-pending-count');
                    if (pendingCount) {
                        const pending = _walletDepositStatus === 'pending' ? deposits.length : deposits.filter(item => item.status === 'pending').length;
                        pendingCount.textContent = String(pending);
                    }
                    if (!deposits.length) {
                        body.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--txt3)">لا توجد طلبات بهذه الحالة.</td></tr>';
                        return;
                    }
                    const statusLabels = { pending: 'قيد المراجعة', approved: 'مقبول', rejected: 'مرفوض' };
                    const methodLabels = { wallet: 'محفظة إلكترونية', instapay: 'InstaPay' };
                    body.innerHTML = deposits.map(deposit => {
                        const id = escapeHtml(deposit.id);
                        const student = deposit.student || {};
                        const actions = deposit.status === 'pending' ? `
                            <div style="display:flex;gap:6px;flex-wrap:wrap">
                                <button class="topbar-btn primary" type="button" onclick="reviewWalletDeposit('${id}','approve')">اعتماد</button>
                                <button class="topbar-btn" type="button" onclick="reviewWalletDeposit('${id}','reject')">رفض</button>
                            </div>` : `<span class="badge badge-blue">${statusLabels[deposit.status] || 'غير معروف'}</span>`;
                        return `<tr>
                            <td>${escapeHtml(new Date(deposit.createdAt).toLocaleString('ar-EG'))}</td>
                            <td><strong>${escapeHtml(student.name || 'طالب')}</strong><div style="font-size:11px;color:var(--txt3)">${escapeHtml(student.phone || '—')}</div></td>
                            <td>${methodLabels[deposit.method] || '—'}<div style="direction:ltr;text-align:right;font-size:12px">${escapeHtml(deposit.senderPhone)}</div></td>
                            <td><strong>${Number(deposit.amount).toLocaleString('ar-EG')} ج.م</strong></td>
                            <td><button class="topbar-btn" type="button" onclick="viewWalletProof('${id}')">عرض الإيصال</button></td>
                            <td>${deposit.status === 'rejected' ? escapeHtml(deposit.adminNote || '—') : (statusLabels[deposit.status] || '—')}</td>
                            <td>${actions}</td>
                        </tr>`;
                    }).join('');
                } catch (error) {
                    console.error('Failed to load wallet deposits:', error);
                    body.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--accent2)">${escapeHtml(error.message || 'تعذر تحميل الطلبات.')}</td></tr>`;
                    toast(error.message || 'تعذر تحميل طلبات الشحن.', 'error');
                }
            };

            window.setWalletDepositStatus = function (status) {
                _walletDepositStatus = status;
                loadWalletDeposits();
            };

            window.viewWalletProof = async function (id) {
                try {
                    const response = await walletAdminFetch(`/deposits/${encodeURIComponent(id)}/proof`);
                    if (!response.ok) {
                        const data = await response.json().catch(() => ({}));
                        throw new Error(data.message || 'تعذر تحميل صورة الإيصال.');
                    }
                    const imageUrl = URL.createObjectURL(await response.blob());
                    await Swal.fire({
                        title: 'إيصال التحويل',
                        imageUrl,
                        imageAlt: 'صورة إيصال التحويل',
                        showConfirmButton: false,
                        showCloseButton: true,
                        didClose: () => URL.revokeObjectURL(imageUrl)
                    });
                } catch (error) {
                    toast(error.message || 'تعذر عرض الإيصال.', 'error');
                }
            };

            window.reviewWalletDeposit = async function (id, decision) {
                let note = '';
                if (decision === 'approve') {
                    const result = await Swal.fire({
                        title: 'اعتماد طلب الشحن؟',
                        text: 'سيُضاف المبلغ إلى رصيد الطالب.',
                        icon: 'question',
                        showCancelButton: true,
                        confirmButtonText: 'اعتماد وإضافة الرصيد',
                        cancelButtonText: 'إلغاء',
                        confirmButtonColor: '#16845b'
                    });
                    if (!result.isConfirmed) return;
                } else {
                    const result = await Swal.fire({
                        title: 'سبب رفض الطلب',
                        input: 'textarea',
                        inputPlaceholder: 'اكتب السبب الذي سيظهر للطالب',
                        inputValidator: value => value?.trim() ? undefined : 'اكتب سبب الرفض.',
                        showCancelButton: true,
                        confirmButtonText: 'رفض الطلب',
                        cancelButtonText: 'إلغاء',
                        confirmButtonColor: '#c62828'
                    });
                    if (!result.isConfirmed) return;
                    note = result.value.trim();
                }

                try {
                    const response = await walletAdminFetch(`/admin/deposits/${encodeURIComponent(id)}/review`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ decision, note })
                    });
                    const data = await response.json();
                    if (!response.ok || !data.success) throw new Error(data.message || 'تعذرت مراجعة الطلب.');
                    toast(decision === 'approve' ? 'تم اعتماد التحويل وإضافة الرصيد.' : 'تم رفض الطلب.', 'success');
                    await loadWalletDeposits();
                } catch (error) {
                    toast(error.message || 'تعذرت مراجعة الطلب.', 'error');
                }
            };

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
                        courseSel.innerHTML += `<option value="${c._id}" ${sel}>${c.title}</option>`;
                    });
                }

                const reqExamSel = document.getElementById('edit-video-required-exam');
                if (reqExamSel) {
                    reqExamSel.innerHTML = '<option value="">-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --</option>';
                    if (window._allExams && window._allExams.length > 0) {
                        window._allExams.forEach(ex => {
                            const sel = (ex._id === video.requiredExamId) ? 'selected' : '';
                            reqExamSel.innerHTML += `<option value="${ex._id}" ${sel}>${ex.title} (${ex.subject || ''})</option>`;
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

            // ===== OVERVIEW TABLE =====
            function renderOverviewTable() {
                const tb = document.getElementById('overview-users-table');
                const recent = [..._users].slice(-5).reverse();
                if (!recent.length) {
                    tb.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px; color:var(--txt3)">لا يوجد طلاب مسجلون</td></tr>';
                    return;
                }
                tb.innerHTML = recent.map(u => `
            <tr>
                <td><div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle">${(u.firstName || '؟')[0]}</div>
                    <span>${u.firstName || ''} ${u.lastName || ''}</span>
                </div></td>
                <td style="direction:ltr">${u.phone || '—'}</td>
                <td><span class="badge badge-blue">${u.grade || '—'}</span></td>
                <td>${u.governorate || '—'}</td>
            </tr>
        `).join('');
            }

            // ===== USERS TABLE =====
            function renderUsersTable() {
                document.getElementById('users-count-label').textContent = `${_users.length} طالب مسجل`;
                filterUsers(_userFilter);
            }

            function filterUsers(q) {
                _userFilter = q;
                applyUserFilters();
            }

            function filterUsersByGrade(g) {
                _gradeFilter = g;
                applyUserFilters();
            }

            function applyUserFilters() {
                const tb = document.getElementById('users-table-body');
                let list = [..._users];
                if (_gradeFilter === '__university__') list = list.filter(u => u.educationType === 'university');
                else if (_gradeFilter) list = list.filter(u => u.educationType !== 'university' && u.grade === _gradeFilter);
                if (_userFilter) {
                    const q = _userFilter.toLowerCase();
                    list = list.filter(u =>
                        (u.firstName + ' ' + u.lastName).toLowerCase().includes(q) ||
                        (u.phone || '').includes(q) ||
                        (u.username || '').toLowerCase().includes(q) ||
                        (u.university || '').toLowerCase().includes(q) ||
                        (u.parentPhone || '').includes(q) ||
                        (u.nationalId || '').includes(q)
                    );
                }
                if (!list.length) {
                    tb.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--txt3)">لا توجد نتائج</td></tr>';
                    return;
                }
                tb.innerHTML = list.map(u => `
            <tr>
                <td style="cursor:pointer" onclick="openStudentFullProfile('${u._id}')">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle" style="background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff">${(u.firstName || '؟')[0]}</div>
                    <div>
                        <div style="font-weight:600;color:var(--txt)">${u.firstName || ''} ${u.lastName || ''}</div>
                        <div style="font-size:11px;color:var(--txt3)">${u.username || ''}</div>
                    </div>
                  </div>
                </td>
                <td style="direction:ltr;font-family:monospace">${u.phone || '—'}</td>
                <td><span class="badge badge-blue">${u.educationType === 'university' ? 'طالب جامعي' : (u.grade || '—')}</span>${u.educationType === 'university' && u.university ? `<div style="font-size:11px;color:var(--txt3);margin-top:4px">${escapeHtml(u.university)}</div>` : ''}</td>
                <td>${u.governorate || '—'}</td>
                <td>${u.section || '—'}</td>
                <td><div class="action-btns">
                    <button class="action-btn" onclick="openStudentFullProfile('${u._id}')" title="ملف الطالب الشامل" style="background:#2563eb;color:#fff;"><i class="ti ti-chart-bar"></i></button>
                    <button class="action-btn warning" onclick="showUserDevices('${u._id}','${u.firstName} ${u.lastName}')" title="الأجهزة المرتبطة" style="background-color: var(--warning);"><i class="ti ti-device-mobile"></i></button>
                    <button class="action-btn danger" onclick="confirmDeleteUser('${u._id}','${u.firstName}')" title="حذف"><i class="ti ti-trash"></i></button>
                </div></td>
            </tr>
        `).join('');
            }

            function confirmDeleteUser(id, name) {
                showModal('حذف الطالب', `هل تريد حذف الطالب "${name}"؟ لا يمكن التراجع.`, () => {
                    fetch(`${API}/api/users/${id}`, { method: 'DELETE' })
                        .then(r => r.json()).then(d => {
                            if (d.success) { toast('تم حذف الطالب', 'success'); loadAll(); }
                            else toast('فشل الحذف: ' + d.message, 'error');
                        }).catch(() => toast('خطأ في الاتصال', 'error'));
                });
            }

            window.showUserDevices = async function(userId, userName) {
                const user = _users.find(u => u._id === userId);
                if (!user) {
                    toast('الطالب غير موجود', 'error');
                    return;
                }

                const devices = user.devices || [];
                if (devices.length === 0) {
                    Swal.fire({
                        title: 'الأجهزة المرتبطة بـ ' + userName,
                        html: '<p style="color: var(--txt3); margin: 20px 0; font-family:\'Cairo\';">لا توجد أجهزة مرتبطة بهذا الحساب حالياً.</p>',
                        confirmButtonText: 'حسناً',
                        confirmButtonColor: '#e74c3c'
                    });
                    return;
                }

                let htmlContent = `
                    <div style="text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">
                        <p style="margin-bottom: 15px; color: var(--txt3); font-size: 13px;">الحد الأقصى المسموح به: <b style="color: var(--accent);">جهازين</b></p>
                        <div style="display: flex; flex-direction: column; gap: 12px;">
                `;

                devices.forEach(dev => {
                    const lastActiveStr = dev.lastUsed ? new Date(dev.lastUsed).toLocaleString('ar-EG') : 'غير متوفر';
                    htmlContent += `
                        <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                            <div style="text-align: right;">
                                <div style="font-weight: 700; color: var(--txt); font-size: 13px;"><i class="ti ti-device-mobile" style="margin-left: 5px; color: var(--accent);"></i>${dev.deviceName || 'جهاز غير معروف'}</div>
                                <div style="font-size: 11px; color: var(--txt3); margin-top: 4px;">IP: ${dev.ip || '—'} <span style="margin: 0 4px; color:var(--border)">|</span> آخر نشاط: ${lastActiveStr}</div>
                            </div>
                            <button onclick="unlinkDevice('${userId}', '${dev.deviceId}')" style="background: #e74c3c; font-family: 'Cairo'; font-size: 11px; padding: 6px 12px; border-radius: 6px; border: none; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 4px; transition: opacity 0.2s;">
                                <i class="ti ti-trash"></i> إلغاء الربط
                            </button>
                        </div>
                    `;
                });

                htmlContent += `
                        </div>
                    </div>
                `;

                Swal.fire({
                    title: 'الأجهزة المرتبطة بـ ' + userName,
                    html: htmlContent,
                    showConfirmButton: false,
                    showCancelButton: true,
                    cancelButtonText: 'إغلاق',
                    cancelButtonColor: '#95a5a6'
                });
            };

            window.unlinkDevice = async function(userId, deviceId) {
                Swal.fire({
                    title: 'هل أنت متأكد؟',
                    text: "سيتم إلغاء ربط هذا الجهاز وتدوين خروج الطالب تلقائياً إذا كان متصلاً حالياً منه.",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#e74c3c',
                    cancelButtonColor: '#95a5a6',
                    confirmButtonText: 'نعم، قم بإلغاء الربط',
                    cancelButtonText: 'إلغاء'
                }).then(async (result) => {
                    if (result.isConfirmed) {
                        try {
                            const res = await fetch(`${API}/api/users/${userId}/devices/${deviceId}`, {
                                method: 'DELETE'
                            });
                            const data = await res.json();
                            if (res.ok) {
                                toast('تم إلغاء ربط الجهاز بنجاح', 'success');
                                Swal.close();
                                loadAll(); // Reload all to update local lists
                            } else {
                                toast(data.message || 'حدث خطأ أثناء إلغاء الربط', 'error');
                            }
                        } catch (err) {
                            console.error(err);
                            toast('خطأ في الاتصال بالخادم', 'error');
                        }
                    }
                });
            };

            // ===== CODES =====
            function switchCodeTab(tab, btn) {
                _activeCodeTab = tab;
                document.querySelectorAll('.code-tab').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                document.querySelectorAll('.codes-panel').forEach(p => p.classList.remove('active'));
                document.getElementById(`codes-panel-${tab}`).classList.add('active');
            }

            function populateCodesFilters() {
                const teacherSel = document.getElementById('code-filter-teacher');
                const videoSel = document.getElementById('code-filter-video');
                if (!teacherSel || !videoSel) return;

                const tFilter = teacherSel.value;
                const gFilter = document.getElementById('code-filter-grade')?.value || '';

                // Populate teachers dropdown if empty
                if (teacherSel.options.length <= 1) {
                    teacherSel.innerHTML = '<option value="">كل المعلمين</option>';
                    _teachers.forEach(t => {
                        teacherSel.innerHTML += `<option value="${t._id}">${t.name}</option>`;
                    });
                }

                // Populate videos dropdown filtered by selected Teacher and Grade
                const prevSelectedVideo = videoSel.value;
                videoSel.innerHTML = '<option value="">كل الفيديوهات</option>';

                let filteredVideos = [..._videos];
                if (tFilter) filteredVideos = filteredVideos.filter(v => v.teacherId === tFilter);
                if (gFilter) filteredVideos = filteredVideos.filter(v => v.grades && v.grades.includes(gFilter));

                filteredVideos.forEach(v => {
                    const isSelected = v._id === prevSelectedVideo ? 'selected' : '';
                    videoSel.innerHTML += `<option value="${v._id}" ${isSelected}>${v.title}</option>`;
                });
            }

            window.filterCodes = function () {
                populateCodesFilters();
                renderCodesPanels();
            };

            function renderCodesPanels() {
                const tFilter = document.getElementById('code-filter-teacher')?.value || '';
                const gFilter = document.getElementById('code-filter-grade')?.value || '';
                const vFilter = document.getElementById('code-filter-video')?.value || '';

                // Filter codes list based on selected dropdown values
                let filteredCodes = [..._codes];

                if (tFilter || gFilter || vFilter) {
                    filteredCodes = filteredCodes.filter(c => {
                        const video = _videos.find(v => v._id === c.videoId);
                        if (!video) return false;

                        if (tFilter && video.teacherId !== tFilter) return false;
                        if (gFilter && !(video.grades && video.grades.includes(gFilter))) return false;
                        if (vFilter && c.videoId !== vFilter) return false;

                        return true;
                    });
                }

                const activated = filteredCodes.filter(c => c.used || c.views > 0);
                const notActivated = filteredCodes.filter(c => !(c.used || c.views > 0));
                document.getElementById('codes-count-label').textContent = `${filteredCodes.length} كود مصفى (من إجمالي ${_codes.length}) | ${activated.length} مفعّل | ${notActivated.length} غير مفعّل`;

                renderCodesPanel('codes-panel-active', activated);
                renderCodesPanel('codes-panel-inactive', notActivated);
                renderCodesPanel('codes-panel-all', filteredCodes);
            }

            function renderCodesPanel(id, list) {
                const el = document.getElementById(id);
                if (!list.length) {
                    el.innerHTML = '<div class="empty-state"><i class="ti ti-ticket-off"></i><p>لا توجد أكواد في هذه القائمة</p></div>';
                    return;
                }
                el.innerHTML = list.map(c => {
                    const views = c.views || 0;
                    const pips = [0].map(i => `<div class="pip ${i < views ? 'filled' : ''}"></div>`).join('');
                    const isUsed = c.used || views > 0;
                    return `<div class="code-row">
                <div class="code-mono">${c.code}</div>
                <div class="code-details" style="flex:1">
                    <div style="font-size:12px;color:var(--txt2)">${c.videoTitle || '—'}</div>
                    <div style="font-size:11px;color:var(--txt3);margin-top:2px">${c.value || 0} جنيه</div>
                </div>
                <div class="code-usage" style="display:flex;flex-direction:column;align-items:center;gap:4px">
                    <div class="view-pips">${pips}</div>
                    <div style="font-size:10px;color:var(--txt3)">${views}/1 مشاهدة</div>
                </div>
                <span class="badge code-status ${isUsed ? 'badge-green' : 'badge-gray'}">${isUsed ? 'مفعّل' : 'جديد'}</span>
                <div class="action-btns">
                    <button class="action-btn" onclick="toggleCode('${c._id}')" title="${isUsed ? 'إلغاء التفعيل' : 'تفعيل'}">
                        <i class="ti ${isUsed ? 'ti-toggle-right' : 'ti-toggle-left'}"></i>
                    </button>
                    <button class="action-btn danger" onclick="confirmDeleteCode('${c._id}','${c.code}')" title="حذف">
                        <i class="ti ti-trash"></i>
                    </button>
                </div>
            </div>`;
                }).join('');
            }

            function toggleCode(id) {
                const code = _codes.find(c => c._id === id);
                if (!code) return;
                fetch(`${API}/api/codes/${id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ used: !code.used })
                }).then(r => r.json()).then(d => {
                    if (d.success) { loadAll(); toast('تم تحديث حالة الكود', 'success'); }
                });
            }

            function confirmDeleteCode(id, code) {
                showModal('حذف الكود', `هل تريد حذف الكود "${code}"؟`, () => {
                    fetch(`${API}/api/codes/${id}`, { method: 'DELETE' })
                        .then(r => r.json()).then(d => {
                            if (d.success) { toast('تم حذف الكود', 'success'); loadAll(); }
                        });
                });
            }

            function confirmClearCodes() {
                showModal('مسح جميع الأكواد', `سيتم حذف جميع الأكواد (${_codes.length} كود). لا يمكن التراجع!`, () => {
                    fetch(`${API}/api/codes`, { method: 'DELETE' })
                        .then(r => r.json()).then(d => {
                            if (d.success) { toast('تم مسح جميع الأكواد', 'success'); loadAll(); }
                        });
                });
            }

    // رندرة المدرسين مع حماية برمجية كاملة ضد البيانات القديمة
            function renderTeachersAdmin() {
                const el = document.getElementById('teachers-list-admin');
                if (!el) return;
                document.getElementById('teachers-count-label').textContent = `${_teachers.length} معلم مضاف`;
                filterTeachersAdmin(''); // render with no filter
            }
    // إضافة صف ميعاد جديد في الجدول الديناميكي
            window.addScheduleRow = function(center = '', day = '', grade = '', time = '') {
                const container = document.getElementById('schedule-rows-container');
                const rowId = 'sch-row-' + Date.now() + Math.random().toString(36).substr(2, 4);
                const div = document.createElement('div');
                div.id = rowId;
                div.className = 'edit-teacher-schedule-row';
                div.style.cssText = 'display: grid; grid-template-columns: 1.2fr 1fr 1.2fr 1fr auto; gap: 8px; align-items: center; background: var(--bg2); padding: 6px; border-radius: 6px; border: 1px solid var(--border);';
                
                div.innerHTML = `
                    <input type="text" class="sch-center" placeholder="اسم السنتر" value="${center}" style="padding: 6px; font-size: 12px;">
                    <select class="sch-day" style="padding: 6px; font-size: 12px;">
                        <option value="" ${!day ? 'selected' : ''}>اختر اليوم</option>
                        <option value="السبت" ${day === 'السبت' ? 'selected' : ''}>السبت</option>
                        <option value="الأحد" ${day === 'الأحد' ? 'selected' : ''}>الأحد</option>
                        <option value="الاثنين" ${day === 'الاثنين' ? 'selected' : ''}>الاثنين</option>
                        <option value="الثلاثاء" ${day === 'الثلاثاء' ? 'selected' : ''}>الثلاثاء</option>
                        <option value="الأربعاء" ${day === 'الأربعاء' ? 'selected' : ''}>الأربعاء</option>
                        <option value="الخميس" ${day === 'الخميس' ? 'selected' : ''}>الخميس</option>
                        <option value="الجمعة" ${day === 'الجمعة' ? 'selected' : ''}>الجمعة</option>
                    </select>
                    <select class="sch-grade" style="padding: 6px; font-size: 12px;">
                        <option value="" ${!grade ? 'selected' : ''}>اختر الصف</option>
                        <option value="الصف الأول الإعدادي" ${grade === 'الصف الأول الإعدادي' ? 'selected' : ''}>الصف الأول الإعدادي</option>
                        <option value="الصف الثاني الإعدادي" ${grade === 'الصف الثاني الإعدادي' ? 'selected' : ''}>الصف الثاني الإعدادي</option>
                        <option value="الصف الثالث الإعدادي" ${grade === 'الصف الثالث الإعدادي' ? 'selected' : ''}>الصف الثالث الإعدادي</option>
                        <option value="الصف الأول الثانوي" ${grade === 'الصف الأول الثانوي' ? 'selected' : ''}>الصف الأول الثانوي</option>
                        <option value="الصف الثاني الثانوي" ${grade === 'الصف الثاني الثانوي' ? 'selected' : ''}>الصف الثاني الثانوي</option>
                        <option value="الصف الثالث الثانوي" ${grade === 'الصف الثالث الثانوي' ? 'selected' : ''}>الصف الثالث الثانوي</option>
                    </select>
                    <input type="text" class="sch-time" placeholder="الساعة" value="${time}" style="padding: 6px; font-size: 12px;">
                    <button type="button" onclick="document.getElementById('${rowId}').remove()" style="background: none; border: none; color: var(--accent2); cursor: pointer; font-size: 14px; padding: 4px;">✕</button>
                `;
                container.appendChild(div);
            };

        // 1. دالة فتح مودال تعديل بيانات المعلم (نسخة قياسية)
            function openEditTeacherModal(id) {
                const teacher = _teachers.find(t => t._id === id);
                if (!teacher) return;
                const isSchoolTeacher = !teacher.providerType || teacher.providerType === 'teacher';
                
                document.getElementById('edit-teacher-id').value = teacher._id;
                document.getElementById('edit-teacher-name').value = teacher.name;
                const editTitle = document.getElementById('editTeacherModalTitle');
                if (editTitle) editTitle.textContent = teacher.providerType === 'professor' ? '📝 تعديل ملف المحاضر الجامعي' : teacher.providerType === 'company' ? '📝 تعديل ملف الشركة / الأكاديمية' : '📝 تعديل ملف المدرس';
                const teacherSubjects = String(teacher.subjectAr || '').split('|').map(s => s.trim()).filter(Boolean);
                document.getElementById('editTeacherSchoolSubjects').style.display = isSchoolTeacher ? '' : 'none';
                document.getElementById('editTeacherProviderSubject').style.display = isSchoolTeacher ? 'none' : '';
                document.getElementById('edit-teacher-custom-subject').value = isSchoolTeacher ? '' : String(teacher.subjectAr || '');
                document.querySelectorAll('#edit-teacher-subjects-pills input[name="edit-teacher-subject-check"]').forEach(cb => {
                    const isChecked = teacherSubjects.includes(cb.value);
                    cb.checked = isChecked;
                    cb.closest('.grade-pill').classList.toggle('checked', isChecked);
                });
                document.getElementById('edit-teacher-bio').value = teacher.bio || '';
                document.getElementById('edit-teacher-account-phone').value = teacher.teacherAccountPhone || '';
                document.getElementById('edit-teacher-account-password').value = '';
                document.getElementById('editTeacherCenterSchedule').style.display = isSchoolTeacher ? '' : 'none';
                document.getElementById('editTeacherSchoolGrades').style.display = isSchoolTeacher ? '' : 'none';
                
                // تفريغ وبناء جدول المواعيد
                const container = document.getElementById('schedule-rows-container');
                container.innerHTML = '';
                const savedSchedule = Array.isArray(teacher.schedule) ? teacher.schedule.filter(isCompleteTeacherSchedule) : [];
                if (isSchoolTeacher && savedSchedule.length) {
                    savedSchedule.forEach(sch => {
                        addScheduleRow(sch.center, sch.day, sch.grade, sch.time);
                    });
                } else if (isSchoolTeacher) {
                    addScheduleRow();
                }

                // ضبط مربعات اختيار الصفوف الدراسية وتلوينها
                const gradesContainer = document.getElementById('edit-teacher-grades-pills');
                gradesContainer.querySelectorAll('.grade-pill').forEach(pill => {
                    const cb = pill.querySelector('input[type="checkbox"]');
                    const isChecked = teacher.grades && teacher.grades.includes(cb.value);
                    cb.checked = isChecked;
                    pill.classList.toggle('checked', isChecked);
                });
                
                document.getElementById('edit-teacher-image').value = '';
                if (editTeacherPreviewUrl) URL.revokeObjectURL(editTeacherPreviewUrl);
                editTeacherPreviewUrl = '';
                const imagePreview = document.getElementById('editTeacherImagePreview');
                if (imagePreview) {
                    imagePreview.src = teacher.imagePath ? resolveImg(teacher.imagePath) : '';
                    imagePreview.style.display = teacher.imagePath ? 'block' : 'none';
                }
                document.getElementById('editTeacherModal').classList.add('open');
            }

            let editTeacherPreviewUrl = '';
            window.previewEditTeacherImage = function(event) {
                const preview = document.getElementById('editTeacherImagePreview');
                const file = event.target.files && event.target.files[0];
                if (!preview) return;
                if (editTeacherPreviewUrl) URL.revokeObjectURL(editTeacherPreviewUrl);
                editTeacherPreviewUrl = '';
                if (!file) return;
                if (!file.type.startsWith('image/')) {
                    event.target.value = '';
                    toast('اختر ملف صورة صالحًا', 'error');
                    return;
                }
                editTeacherPreviewUrl = URL.createObjectURL(file);
                preview.src = editTeacherPreviewUrl;
                preview.style.display = 'block';
            };

            function isCompleteTeacherSchedule(schedule) {
                return Boolean(schedule && ['center', 'day', 'grade', 'time'].every(key => String(schedule[key] || '').trim()));
            }
    // 2. دالة إغلاق مودال تعديل بيانات المعلم (نسخة قياسية مستقرة)
            function closeEditTeacherModal() {
                const modal = document.getElementById('editTeacherModal');
                if (modal) {
                    modal.classList.remove('open');
                }
            }

        // 3. دالة حفظ وتحديث تعديل بيانات المعلم والسناتر (نسخة قياسية دفاعية)
            function handleSaveEditTeacher(event) {
                event.preventDefault();
                const id = document.getElementById('edit-teacher-id').value;
                const name = document.getElementById('edit-teacher-name').value;
                const bio = document.getElementById('edit-teacher-bio').value;
                const accountPhone = document.getElementById('edit-teacher-account-phone').value.trim();
                const accountPassword = document.getElementById('edit-teacher-account-password').value;
                
                const checkedBoxes = document.querySelectorAll('#edit-teacher-grades-pills input[name="edit-teacher-grades-check"]:checked');
                const selectedTeacher = _teachers.find(t => t._id === id);
                const isSchoolTeacher = !selectedTeacher?.providerType || selectedTeacher.providerType === 'teacher';
                const subjectAr = isSchoolTeacher
                    ? Array.from(document.querySelectorAll('#edit-teacher-subjects-pills input[name="edit-teacher-subject-check"]:checked')).map(cb => cb.value).join(' | ')
                    : document.getElementById('edit-teacher-custom-subject').value.trim();
                const grades = isSchoolTeacher ? Array.from(checkedBoxes).map(cb => cb.value) : [];
                
                if (!subjectAr) {
                    toast('يرجى اختيار مادة دراسية واحدة على الأقل', 'error');
                    return;
                }
                if (isSchoolTeacher && !grades.length) {
                    toast('يرجى اختيار صف دراسي واحد على الأقل', 'error');
                    return;
                }
                if (accountPhone && !/^01[0125]\d{8}$/.test(accountPhone)) {
                    toast('رقم حساب المدرس يجب أن يكون رقم موبايل مصري من 11 رقمًا', 'error');
                    return;
                }
                if (accountPhone && !accountPassword && !(selectedTeacher && selectedTeacher.teacherAccountPhone)) {
                    toast('أدخل كلمة المرور لإنشاء حساب المدرس لأول مرة', 'error');
                    return;
                }

                // قراءة مصفوفة مواعيد السناتر والحصص من الجدول التفاعلي وتجهيزها للإرسال
                const schedule = [];
                if (isSchoolTeacher) {
                    const rows = document.querySelectorAll('#schedule-rows-container > div');
                    rows.forEach(row => {
                        const rowSchedule = {
                        center: row.querySelector('.sch-center').value.trim(),
                        day: row.querySelector('.sch-day').value,
                        grade: row.querySelector('.sch-grade').value,
                        time: row.querySelector('.sch-time').value.trim()
                        };
                        if (isCompleteTeacherSchedule(rowSchedule)) schedule.push(rowSchedule);
                    });
                }
                
                const imageFile = document.getElementById('edit-teacher-image').files[0];
                const formData = new FormData();
                formData.append('name', name);
                formData.append('subjectAr', subjectAr);
                formData.append('bio', bio);
                formData.append('teacherAccountPhone', accountPhone);
                formData.append('teacherAccountPassword', accountPassword);
                if (isSchoolTeacher) {
                    formData.append('schedule', JSON.stringify(schedule));
                    grades.forEach(g => formData.append('grades[]', g));
                }
                if (imageFile) {
                    formData.append('image', imageFile);
                }
                
                const submitButton = event.target.querySelector('button[type="submit"]');
                const oldButtonText = submitButton ? submitButton.innerHTML : '';
                if (submitButton) { submitButton.disabled = true; submitButton.innerHTML = '<i class="ti ti-loader-2"></i> جاري الحفظ...'; }
                toast(accountPhone ? 'جاري إنشاء/تحديث حساب مقدم الخدمة...' : 'جاري حفظ بيانات مقدم الخدمة...', 'info');
                const controller = new AbortController();
                const timeout = setTimeout(() => controller.abort(), 30000);
                // المسار الأساسي للتعديل؛ يعمل على الاستضافة المحلية وVercel
                // بدون الاعتماد على مسار التوافق القديم /update.
                fetch(`${API}/api/teachers/${id}`, { method: 'PUT', body: formData, signal: controller.signal })
                    .then(async response => {
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok) throw new Error(data.message || 'تعذر حفظ بيانات المدرس');
                        return data;
                    })
                    .then(data => {
                        if (!data.success) throw new Error(data.message || 'تعذر حفظ بيانات المدرس');
                        toast(accountPhone ? 'تم حفظ حساب مقدم الخدمة بنجاح' : 'تم حفظ بيانات مقدم الخدمة بنجاح', 'success');
                        closeEditTeacherModal();
                        loadAll();
                    })
                    .catch(error => toast(error.name === 'AbortError' ? 'انتهت مهلة الحفظ، تحقق من اتصال الخادم ثم أعد المحاولة' : `خطأ في الحفظ: ${error.message}`, 'error'))
                    .finally(() => { clearTimeout(timeout); if (submitButton) { submitButton.disabled = false; submitButton.innerHTML = oldButtonText; } });
            }
        
        
        
        
        // ===== FILTER TEACHERS =====
            function filterTeachersAdmin(q) {
                const el = document.getElementById('teachers-list-admin');
                const query = (q || '').toLowerCase().trim();
                const filtered = query
                    ? _teachers.filter(t =>
                        (t.name || '').toLowerCase().includes(query) ||
                        (t.subjectAr || '').toLowerCase().includes(query)
                    )
                    : _teachers;

                if (!filtered.length) {
                    el.innerHTML = '<div class="empty-state"><i class="ti ti-user-x"></i><p>لا توجد نتائج مطابقة</p></div>';
                    return;
                }

                el.innerHTML = filtered.map(t => {
                    const initials = (t.name || 'م').split(' ').map(w => w[0]).slice(0, 2).join('');
                    const teacherImage = t.imagePath ? resolveImg(t.imagePath) : '';
                    const providerType = ['teacher', 'professor', 'company'].includes(t.providerType) ? t.providerType : 'teacher';
                    const providerLabel = providerType === 'professor' ? 'مدرس جامعي' : providerType === 'company' ? 'شركة / أكاديمية' : 'مدرس مدرسي';
                    const gradesArray = providerType === 'teacher' && Array.isArray(t.grades) ? t.grades : [];
                    const grades = gradesArray.map(g => `<span class="teacher-grade-tag">${g.replace('الصف ', '')}</span>`).join('');
                    const scheduleCount = providerType === 'teacher'
                        ? (Array.isArray(t.schedule) ? t.schedule.filter(isCompleteTeacherSchedule).length : 0)
                        : 0;
                    const followers = _followerCounts[t._id] || 0;

                    return `<div class="teacher-row">
                        <div class="teacher-avatar-placeholder">${teacherImage ? `<img src="${escapeHtml(teacherImage)}" alt="${escapeHtml(t.name || 'صورة المدرس')}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" onerror="this.remove();">` : initials}</div>
                        <div class="teacher-info">
                            <div class="teacher-name-text">${t.name} <span class="badge" style="font-size:10px; margin-inline-start:6px;">${providerLabel}</span></div>
                            ${t.hidden ? '<span class="badge" style="background:rgba(239,68,68,.15);color:#ef4444;margin-top:5px;display:inline-flex;">مخفي عن الطلاب</span>' : '<span class="badge" style="background:rgba(16,185,129,.15);color:#10b981;margin-top:5px;display:inline-flex;">ظاهر للطلاب</span>'}
                            <div class="teacher-meta">${t.subjectAr || ''} · ${t.bio || ''}</div>
                            <div class="teacher-grades" style="margin-top:6px">${grades}</div>
                            ${scheduleCount > 0 ? `<div style="font-size:11px; color:var(--teal); margin-top:4px;"><i class="ti ti-calendar"></i> ${scheduleCount} ميعاد بالسنتر</div>` : ''}
                        </div>
                        <div class="teacher-followers" style="display:flex; flex-direction:column; align-items:center; gap:4px; min-width:64px;">
                            <span style="font-size:22px; font-weight:700; color:var(--accent);">${followers}</span>
                            <span style="font-size:11px; color:var(--txt2);">متابع</span>
                        </div>
                        <div class="action-btns">
                            <a href="teacher-profile?id=${t._id}" target="_blank" class="action-btn" title="معاينة بروفايل المعلم للطلاب"><i class="ti ti-external-link"></i></a>
                            <a href="teacher-dashboard?teacherId=${t._id}" target="_blank" class="action-btn" title="فتح لوحة متابعة المعلم"><i class="ti ti-chart-bar"></i></a>
                            <button class="action-btn" onclick="openEditTeacherModal('${t._id}')" title="تعديل"><i class="ti ti-edit"></i></button>
                            <button class="action-btn" onclick="toggleTeacherVisibility('${t._id}', ${!!t.hidden})" title="${t.hidden ? 'إظهار للطلاب' : 'إخفاء عن الطلاب'}"><i class="ti ${t.hidden ? 'ti-eye' : 'ti-eye-off'}"></i></button>
                            <button class="action-btn danger" onclick="confirmDeleteTeacher('${t._id}','${t.name}')" title="حذف"><i class="ti ti-trash"></i></button>
                        </div>
                    </div>`;
                }).join('');
            }

            window.toggleTeacherVisibility = function(id, isHidden) {
                const action = isHidden ? 'إظهار' : 'إخفاء';
                showModal(`${action} المعلم`, `هل تريد ${action} المعلم؟ ${isHidden ? 'سيظهر محتواه للطلاب مرة أخرى.' : 'سيختفي المدرس وكل كورساته ومحاضراته من الطلاب دون حذف أي بيانات.'}`, () => {
                    fetch(`${API}/api/teachers/${id}/toggle-visibility`, { method: 'PUT' })
                        .then(r => r.json()).then(d => {
                            if (d.success) { toast(d.message, 'success'); loadAll(); }
                            else toast(d.message || 'تعذر تحديث حالة المعلم', 'error');
                        }).catch(() => toast('تعذر الاتصال بالخادم', 'error'));
                });
            };

            function toggleAdminAddTeacherType() {
                const form = document.querySelector('.teacher-add-form');
                const typeInput = document.getElementById('teacher-provider-type');
                if (!form || !typeInput) return;

                const providerType = ['teacher', 'professor', 'company'].includes(typeInput.value) ? typeInput.value : 'teacher';
                const isSchoolTeacher = providerType === 'teacher';
                form.dataset.providerType = providerType;

                const setDisplay = (id, display) => {
                    const element = document.getElementById(id);
                    if (element) element.style.display = display;
                };
                setDisplay('teacher-school-subjects', isSchoolTeacher ? 'block' : 'none');
                setDisplay('teacher-provider-subject-field', isSchoolTeacher ? 'none' : 'block');
                setDisplay('teacher-provider-details', isSchoolTeacher ? 'none' : 'grid');
                setDisplay('teacher-school-grades', isSchoolTeacher ? 'block' : 'none');
                setDisplay('teacher-add-grades-row', isSchoolTeacher ? 'grid' : 'none');

                const nameLabel = document.getElementById('teacher-name-label');
                const nameInput = document.getElementById('teacher-name');
                const bioLabel = document.getElementById('teacher-bio-label');
                const bioInput = document.getElementById('teacher-bio');
                const providerSubjectLabel = document.getElementById('teacher-provider-subject-label');
                const providerSubjectInput = document.getElementById('teacher-provider-subject');
                const organizationLabel = document.getElementById('teacher-organization-label');
                const imageLabel = document.getElementById('teacher-image-label');
                const imageHelp = document.getElementById('teacher-image-help');
                const title = document.getElementById('teacher-add-title');
                const description = document.getElementById('teacher-add-description');
                const submitButton = form.querySelector('button[type="submit"]');
                const titleInput = document.getElementById('teacher-title');

                const defaults = {
                    teacher: { name: 'اسم المدرس *', placeholder: 'مثال: أ. محمد أحمد', bio: 'نبذة عن المدرس *', subject: 'المادة أو التخصص *', image: 'صورة المدرس *', imageHelp: 'ارفع صورة واضحة للملف التعريفي للمدرس', title: 'أستاذ', organization: 'الجهة (اختياري)', heading: 'إضافة مدرس مدارس', description: 'أدخل بيانات المدرس وحدد مواده وصفوفه الدراسية', submit: 'إضافة المدرس' },
                    professor: { name: 'اسم المحاضر *', placeholder: 'مثال: د. أحمد محمد', bio: 'نبذة عن المحاضر *', subject: 'المادة أو التخصص الجامعي *', image: 'صورة المحاضر *', imageHelp: 'ارفع صورة واضحة للمحاضر الجامعي', title: 'دكتور', organization: 'الجامعة / الجهة (اختياري)', heading: 'إضافة محاضر جامعي', description: 'أدخل بيانات المحاضر وتخصصه والجهة التابعة له', submit: 'إضافة المحاضر' },
                    company: { name: 'اسم الشركة / الأكاديمية *', placeholder: 'مثال: أكاديمية EDGE للتدريب', bio: 'نبذة عن الشركة أو الأكاديمية *', subject: 'مجال الشركة أو نوع التدريب *', image: 'شعار الشركة / صورة الجهة *', imageHelp: 'ارفع شعاراً واضحاً للشركة أو الأكاديمية', title: 'أكاديمية / شركة', organization: 'الاسم الظاهر للجهة (اختياري)', heading: 'إضافة شركة / أكاديمية', description: 'أدخل بيانات الجهة ومجالات المحتوى التدريبي', submit: 'إضافة الشركة' }
                }[providerType];

                if (nameLabel) nameLabel.textContent = defaults.name;
                if (nameInput) nameInput.placeholder = defaults.placeholder;
                if (bioLabel) bioLabel.textContent = defaults.bio;
                if (providerSubjectLabel) providerSubjectLabel.textContent = defaults.subject;
                if (providerSubjectInput) providerSubjectInput.required = !isSchoolTeacher;
                if (organizationLabel) organizationLabel.textContent = defaults.organization;
                if (imageLabel) imageLabel.textContent = defaults.image;
                if (imageHelp) imageHelp.textContent = defaults.imageHelp;
                if (title) title.textContent = defaults.heading;
                if (description) description.textContent = defaults.description;
                if (submitButton) submitButton.innerHTML = `<i class="ti ti-plus"></i> ${defaults.submit}`;
                if (titleInput) {
                    const previousDefault = titleInput.dataset.defaultTitle || 'أستاذ';
                    if (!titleInput.value || titleInput.value === previousDefault) titleInput.value = defaults.title;
                    titleInput.dataset.defaultTitle = defaults.title;
                }
            }

            // 1. إضافة مدرس أو محاضر جامعي أو شركة من لوحة الإدارة.
            function handleAdminAddTeacher(event) {
                event.preventDefault();
                const form = event.target;
                const submitBtn = form.querySelector('button[type="submit"]');
                const providerType = document.getElementById('teacher-provider-type').value;
                const isSchoolTeacher = providerType === 'teacher';
                const name = document.getElementById('teacher-name').value;
                const subjectAr = isSchoolTeacher
                    ? Array.from(document.querySelectorAll('#teacher-subjects-pills input[name="teacher-subject-check"]:checked')).map(cb => cb.value).join(' | ')
                    : document.getElementById('teacher-provider-subject').value.split(/[|,،]/).map(value => value.trim()).filter(Boolean).join(' | ');
                const bio = document.getElementById('teacher-bio').value;
                const checkedBoxes = document.querySelectorAll('#teacher-grades-pills input[name="teacher-grades-check"]:checked');
                const grades = isSchoolTeacher ? Array.from(checkedBoxes).map(cb => cb.value) : [];
                if (!subjectAr) {
                    toast(isSchoolTeacher ? 'يرجى اختيار مادة دراسية واحدة على الأقل' : 'يرجى كتابة المادة أو التخصص', 'error');
                    return;
                }
                if (isSchoolTeacher && !grades.length) { toast('يرجى اختيار صف دراسي واحد على الأقل', 'error'); return; }
                const imageFile = document.getElementById('teacher-image').files[0];
                const formData = new FormData();
                formData.append('name', name);
                formData.append('subjectAr', subjectAr);
                formData.append('bio', bio);
                formData.append('providerType', providerType);
                formData.append('title', document.getElementById('teacher-title').value);
                formData.append('organization', document.getElementById('teacher-organization').value || (providerType === 'company' ? name : ''));
                formData.append('website', document.getElementById('teacher-website').value);
                grades.forEach(g => formData.append('grades[]', g));
                if (imageFile) formData.append('image', imageFile);

                if (submitBtn) submitBtn.disabled = true;
                toast('جاري إضافة الملف التعريفي وتجهيز الحساب...', 'info');

                fetch(`${API}/api/teachers`, { method: 'POST', body: formData })
                    .then(r => r.json()).then(d => {
                        if (submitBtn) submitBtn.disabled = false;
                        if (d.success) {
                            toast('تم إضافة الملف التعريفي بنجاح', 'success');
                            form.reset();
                            resetPills('teacher-subjects-pills');
                            resetPills('teacher-grades-pills');
                            toggleAdminAddTeacherType();
                            loadAll();
                            
                            // إظهار نافذة بيانات حساب المساعد الجديد المولد تلقائياً لنسخه
                            if (d.assistantAccount) {
                                showAssistantAccountCreated(d.teacher.name, d.assistantAccount.phone, d.assistantAccount.password);
                            }
                        }
                        else toast('خطأ: ' + (d.message || ''), 'error');
                    }).catch(() => {
                        if (submitBtn) submitBtn.disabled = false;
                        toast('خطأ في الاتصال بالسيرفر', 'error');
                    });
            }

            // 2. نافذة منبثقة تعرض بيانات حساب الحضور المولد تلقائياً مع خيار النسخ السريع
            function showAssistantAccountCreated(teacherName, phone, password) {
                document.querySelector('.security-overlay')?.remove();
                const overlay = document.createElement('div');
                overlay.className = 'security-overlay';
                overlay.style.cssText = `
                    position: fixed; inset: 0; background: rgba(0,0,0,0.75);
                    display: flex; align-items: center; justify-content: center;
                    z-index: 99999; backdrop-filter: blur(8px); font-family: 'Cairo', sans-serif; direction: rtl;
                `;
                overlay.innerHTML = `
                    <div class="warning-box" style="border: 2px solid var(--accent); background: var(--bg2); max-width: 440px; padding: 30px; border-radius: 16px; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                        <span style="font-size: 3rem; display: block; margin-bottom: 10px;">🎉</span>
                        <h3 style="color: var(--accent); margin: 0 0 12px; font-size: 1.25rem; font-weight:700;">تم إضافة المعلم وتوليد حساب الحضور!</h3>
                        <p style="color: var(--txt2); font-size: 0.85rem; line-height: 1.6; margin-bottom: 20px;">
                            تم إنشاء حساب مساعد خاص بـ <strong>${teacherName}</strong> لمسح حضور السنتر بالبيانات التالية:
                        </p>
                        
                        <div style="background: var(--bg3); padding: 15px; border-radius: 10px; margin-bottom: 20px; border: 1px solid var(--border2); text-align: right;">
                            <p style="margin: 0; font-size: 0.85rem; color: var(--txt2); display: flex; justify-content: space-between;">
                                <span>📱 هاتف الدخول:</span> 
                                <strong style="color: var(--accent); font-family: monospace; letter-spacing: 0.5px; font-size: 0.95rem;">${phone}</strong>
                            </p>
                            <p style="margin: 12px 0 0; font-size: 0.85rem; color: var(--txt2); display: flex; justify-content: space-between;">
                                <span>🔑 كلمة المرور:</span> 
                                <strong style="color: var(--accent); font-family: monospace; letter-spacing: 0.5px; font-size: 0.95rem;">${password}</strong>
                            </p>
                        </div>
                        
                        <button id="copy-close-btn" class="edge-button edge-button--primary btn-primary" style="width: 100%; padding: 11px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: inherit; margin-bottom: 10px;">
                            📋 نسخ بيانات الحساب وإغلاق
                        </button>
                        <button id="just-close-btn" class="edge-button edge-button--secondary btn-ghost" style="width: 100%; padding: 11px; background: transparent; border: 1px solid var(--border2);  color: var(--txt2); cursor: pointer; font-family: inherit;">
                            إغلاق فقط
                        </button>
                    </div>
                `;
                document.body.appendChild(overlay);

                // حدث النسخ والإغلاق
                document.getElementById('copy-close-btn').onclick = function() {
                    const textToCopy = `حساب مساعد ${teacherName}\nالهاتف: ${phone}\nالمرور: ${password}`;
                    navigator.clipboard.writeText(textToCopy).then(() => {
                        toast('تم نسخ بيانات الحساب بنجاح ✅', 'success');
                        overlay.remove();
                    });
                };

                // حدث الإغلاق فقط
                document.getElementById('just-close-btn').onclick = function() {
                    overlay.remove();
                };
            }
            function confirmDeleteTeacher(id, name) {
                showModal('حذف المعلم نهائيًا', `هل تريد حذف المعلم "${name}"؟ إذا كان مرتبطًا بكورسات أو محاضرات أو امتحانات أو سجلات طلاب، سيُرفض الحذف لحماية هذه البيانات. يمكنك إخفاؤه عن الطلاب بدلًا من ذلك.`, async () => {
                    try {
                        const response = await fetch(`${API}/api/teachers/${id}`, { method: 'DELETE' });
                        const data = await response.json().catch(() => ({}));
                        if (!response.ok || !data.success) throw new Error(data.message || 'تعذّر حذف المعلم.');
                        toast(data.message || 'تم حذف المعلم', data.imageDeleted === false ? 'error' : 'success');
                        await loadAll();
                    } catch (error) {
                        toast(error.message || 'تعذّر الاتصال بالخادم.', 'error');
                    }
                });
            }

            // ===== ADD VIDEO =====
            function teacherAudienceDefaults(select, prefix) {
                const option = select?.selectedOptions?.[0];
                const providerType = option?.dataset?.providerType || 'teacher';
                const selectedAudience = document.getElementById(`${prefix}-audience-type`)?.value || '';
                return {
                    providerType,
                    audienceType: selectedAudience,
                    specialty: option?.dataset?.specialty || ''
                };
            }

            function filterTeacherOptionsForAudience(prefix) {
                const audienceType = document.getElementById(`${prefix}-audience-type`)?.value || '';
                const teacherSelect = document.getElementById(`${prefix}-teacher-select`);
                if (!teacherSelect) return;

                const allowedProviders = audienceType === 'school' ? ['teacher']
                    : audienceType === 'university' ? ['professor', 'company']
                        : audienceType === 'professional' ? ['company'] : [];
                const placeholder = teacherSelect.options[0];
                if (placeholder) placeholder.textContent = audienceType
                    ? '-- اختر الجهة المسجلة --'
                    : 'اختر نوع المحتوى أولاً';

                Array.from(teacherSelect.options).slice(1).forEach(option => {
                    const visible = allowedProviders.includes(option.dataset.providerType || 'teacher');
                    option.hidden = !visible;
                    option.disabled = !visible;
                });

                const selectedOption = teacherSelect.selectedOptions[0];
                if (teacherSelect.value && selectedOption && !allowedProviders.includes(selectedOption.dataset.providerType || 'teacher')) {
                    teacherSelect.value = '';
                    const specialtyInput = document.getElementById(`${prefix}-specialty`);
                    if (specialtyInput && specialtyInput.dataset.audienceLock !== '1') specialtyInput.value = '';
                }

                teacherSelect.disabled = teacherSelect.dataset.audienceLock === '1' || !audienceType;
            }

            function applyAudienceData(prefix, data = {}, locked = false) {
                const typeSelect = document.getElementById(`${prefix}-audience-type`);
                if (!typeSelect) return;
                const currentAudience = typeSelect.value;
                typeSelect.value = locked
                    ? (data.audienceType || (data.providerType === 'professor' ? 'university' : data.providerType === 'company' ? 'professional' : 'school'))
                    : currentAudience;
                const fields = { specialty: 'specialty' };
                Object.entries(fields).forEach(([field, suffix]) => {
                    const input = document.getElementById(`${prefix}-${suffix}`);
                    if (!input) return;
                    input.value = data[field] == null ? '' : data[field];
                    input.readOnly = locked;
                    input.dataset.audienceLock = locked ? '1' : '0';
                });
                typeSelect.disabled = locked;
                typeSelect.dataset.audienceLock = locked ? '1' : '0';
                const teacherSelect = document.getElementById(`${prefix}-teacher-select`);
                if (teacherSelect) teacherSelect.dataset.audienceLock = locked ? '1' : '0';
                onAudienceTypeChange(prefix);
            }

            function applySelectedTeacherAudience(prefix, select) {
                applyAudienceData(prefix, teacherAudienceDefaults(select, prefix));
            }

            window.onAudienceTypeChange = function(prefix) {
                const typeSelect = document.getElementById(`${prefix}-audience-type`);
                const teacherSelect = document.getElementById(`${prefix}-teacher-select`);
                const type = typeSelect?.value || '';
                const university = document.getElementById(`${prefix}-university-fields`);
                const professional = document.getElementById(`${prefix}-professional-fields`);
                const gradesCard = document.getElementById(prefix === 'ac' ? 'ac-school-grades-card' : 'video-school-grades-card');
                if (university) university.style.display = type === 'university' ? 'grid' : 'none';
                if (professional) professional.style.display = type === 'professional' ? 'grid' : 'none';
                if (gradesCard) gradesCard.style.display = type === 'school' ? '' : 'none';
                if (typeSelect) typeSelect.disabled = typeSelect.dataset.audienceLock === '1';
                filterTeacherOptionsForAudience(prefix);
                if (teacherSelect) teacherSelect.required = Boolean(type);
                if (prefix === 'av') updateLiveVideoSummary();
            };

            window.onAdminCourseTeacherChange = function(select) {
                applySelectedTeacherAudience('ac', select);
            };
            window.onAdminVideoTeacherChange = function(select) {
                if (!document.getElementById('add-video-course-select')?.value) applySelectedTeacherAudience('av', select);
                updateLiveVideoSummary();
            };

            window.onAddVideoCourseChange = function(select) {
                const courseId = select ? select.value : document.getElementById('add-video-course-select')?.value;
                const videoTeacherSelect = document.getElementById('av-teacher-select');
                if (videoTeacherSelect) videoTeacherSelect.disabled = Boolean(courseId);
                const priceInput = document.getElementById('av-price-input');
                const priceNotice = document.getElementById('course-price-notice');
                const priceTag = document.getElementById('price-course-tag');
                const presets = document.getElementById('video-price-preset-group');

                if (courseId) {
                    const course = (_courses || []).find(c => c._id === courseId);
                    if (course) {
                        // Auto-select course teacher if not selected
                        if (course.teacherId) {
                            const tSel = document.querySelector('#section-add-video select[name="teacherId"]');
                            if (tSel) tSel.value = course.teacherId;
                        }
                        applyAudienceData('av', course, true);
                        document.querySelectorAll('input[name="video-grades-check"]').forEach(cb => {
                            cb.checked = Array.isArray(course.grades) && course.grades.includes(cb.value);
                            cb.closest('label')?.classList.toggle('checked', cb.checked);
                        });
                    }
                    if (priceInput) {
                        priceInput.value = '';
                        priceInput.placeholder = 'مشمول باشتراك الكورس (مجاني لمشتركي الكورس)';
                    }
                    if (priceNotice) priceNotice.style.display = 'block';
                    if (priceTag) priceTag.style.display = 'inline';
                    if (presets) presets.style.display = 'none';
                } else {
                    applySelectedTeacherAudience('av', document.getElementById('av-teacher-select'));
                    if (priceInput) {
                        priceInput.placeholder = 'اتركه فارغاً للمجاني';
                    }
                    if (priceNotice) priceNotice.style.display = 'none';
                    if (priceTag) priceTag.style.display = 'none';
                    if (presets) presets.style.display = 'flex';
                }
                updateLiveVideoSummary();
            };

            function handleAdminAddVideo(event) {
                event.preventDefault();
                const form = event.target;
                const submitBtn = form.querySelector('button[type="submit"]');
                const title = form.querySelector('input[name="title"]').value;
                const link = form.querySelector('input[name="link"]').value;
                const price = form.querySelector('input[name="price"]').value;
                const imageFile = form.querySelector('input[name="image"]').files[0];
                let teacherId = form.querySelector('select[name="teacherId"]').value;
                const courseId = form.querySelector('select[name="courseId"]')?.value || '';
                const releaseAfterDays = form.querySelector('input[name="releaseAfterDays"]')?.value || '0';
                let checkedGrades = [...form.querySelectorAll('input[name="video-grades-check"]:checked')].map(cb => cb.value);
                const audienceType = document.getElementById('av-audience-type')?.value || '';

                // إذا كان الفيديو ضمن كورس ولم يتم اختيار صورة، نستخدم صورة الكورس كبديل
                const selectedCourse = courseId ? (_courses || []).find(c => c._id === courseId) : null;
                if (!teacherId && selectedCourse?.teacherId) {
                    teacherId = String(selectedCourse.teacherId._id || selectedCourse.teacherId);
                }
                if (!imageFile && !courseId) { toast('يرجى اختيار صورة للفيديو', 'error'); return; }

                // إذا لم يتم تحديد صفوف وكان الفيديو داخل كورس، نأخذ صفوف الكورس
                if (!audienceType) {
                    toast('يرجى اختيار نوع المحتوى المستهدف أولاً', 'error');
                    return;
                }
                if (audienceType === 'university') {
                    checkedGrades = [];
                } else if (audienceType === 'professional') {
                    checkedGrades = [];
                } else if (audienceType === 'school' && !checkedGrades.length && selectedCourse && selectedCourse.grades && selectedCourse.grades.length > 0) {
                    checkedGrades = selectedCourse.grades;
                }
                if (audienceType === 'school' && !checkedGrades.length && !selectedCourse) { toast('يرجى اختيار صف دراسي واحد على الأقل', 'error'); return; }
                if (!teacherId) { toast('يرجى اختيار معلم لهذه المحاضرة', 'error'); return; }

                const formData = new FormData();
                formData.append('title', title);
                formData.append('link', link);
                
                // إذا كان داخل كورس وترك السعر فارغاً، يخزن كـ null ليكون مفتوحاً تلقائياً لمشتركي الكورس
                if (price === '' || price === null || price === undefined) {
                    formData.append('price', '');
                } else {
                    formData.append('price', parseInt(price, 10));
                }

                formData.append('teacherId', teacherId);
                formData.append('courseId', courseId);
                formData.append('releaseAfterDays', parseInt(releaseAfterDays) || 0);
                formData.append('audienceType', audienceType);
                formData.append('university', '');
                ['organization', 'specialty'].forEach(field => {
                    formData.append(field, (document.getElementById(`av-${field}`)?.value || '').trim());
                });
                if (imageFile) {
                    formData.append('image', imageFile);
                } else if (selectedCourse && (selectedCourse.imagePath || selectedCourse.image)) {
                    // نمرر مسار صورة الكورس إذا لم يتم رفع صورة منفصلة
                    formData.append('image', selectedCourse.imagePath || selectedCourse.image);
                }
                checkedGrades.forEach(g => formData.append('grades[]', g));

                if (submitBtn) submitBtn.disabled = true;
                toast('جاري رفع الفيديو...', 'info');
                const playlistName = form.querySelector('input[name="playlistName"]').value.trim();
                const examLink = form.querySelector('input[name="examLink"]').value.trim();
                const startDate = form.querySelector('input[name="startDate"]').value;
                const endDate = form.querySelector('input[name="endDate"]').value;
                const hidden = form.querySelector('input[name="hidden"]').checked;
                formData.append('playlistName', playlistName);
                formData.append('examLink', examLink);
                formData.append('startDate', startDate);
                formData.append('endDate', endDate);
                formData.append('hidden', hidden);

                // الامتحان القبلي المطلوب لفتح المحاضرة
                const requiredExamId = form.querySelector('select[name="requiredExamId"]')?.value || '';
                formData.append('requiredExamId', requiredExamId);

                // ملفات المذكرة (يمكن رفع أكثر من ملف)
                const bFiles = document.getElementById('add-video-booklet-files')?.files;
                if (bFiles && bFiles.length > 0) {
                    for (let i = 0; i < bFiles.length; i++) {
                        // يجب أن يطابق الاسم حقل multer في الخادم؛ استخدام [] كان يؤدي إلى "Unexpected field".
                        formData.append('bookletFiles', bFiles[i]);
                    }
                }

                // ملفات الواجب
                const hFiles = document.getElementById('add-video-homework-files')?.files;
                if (hFiles && hFiles.length > 0) {
                    for (let i = 0; i < hFiles.length; i++) {
                        formData.append('homeworkFiles', hFiles[i]);
                    }
                }

            // 🎬 قراءة الأجزاء الإضافية للفيديو
            document.querySelectorAll('#video-parts-list .part-row').forEach((row, i) => {
                const partLabel = row.querySelector('.part-label')?.value?.trim();
                const partUrl   = row.querySelector('.part-url')?.value?.trim();
                if (partLabel && partUrl) {
                    formData.append(`parts[${i}][label]`, partLabel);
                    formData.append(`parts[${i}][url]`, partUrl);
                }
            });

            fetch(`${API}/api/videos`, { method: 'POST', body: formData })
                .then(async r => {
                    const payload = await r.json().catch(() => ({}));
                    if (!r.ok) {
                        throw new Error(payload.message || `خطأ من الخادم (${r.status})`);
                    }
                    return payload;
                })
                .then(d => {
                    if (submitBtn) submitBtn.disabled = false;
                    if (d.success) {
                        toast(d.message || 'تم رفع الفيديو بنجاح! ✅', 'success');
                        form.reset();
                        resetPills('video-grades-pills');
                        resetModernVideoForm();
                        loadAll();
                    } else {
                        toast('فشل الرفع: ' + d.message, 'error');
                        console.error("تفاصيل خطأ السيرفر:", d);
                    }
                })
                .catch(err => {
                    if (submitBtn) submitBtn.disabled = false;
                    toast(`تعذر رفع المحاضرة: ${err.message || 'تحقق من الملفات وحاول مرة أخرى'}`, 'error');
                    console.error("تفاصيل الخطأ البرمي:", err);
                });
        }
        
        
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

            // ===== EXAMS MANAGEMENT =====
            let _examQuestions = [];
            let _examQIndex = 0;
            let _allExams = []; // مخزن مؤقت للامتحانات
            let _currentResults = []; // مخزن مؤقت لنتائج الامتحان الحالي للتصدير والبحث
            let _activeExamId = null; // 🌟 متغير عام لحفظ معرّف الامتحان النشط

            
            function onExamTeacherChange() {
                const sel = document.getElementById('exam-teacher-select');
                const tid = sel.value;
                const teacher = _teachers.find(t => t._id === tid);
                const isUniversityProvider = ['professor', 'company'].includes(teacher?.providerType);
                const isSchoolTeacher = !teacher || !isUniversityProvider;
                const label = document.getElementById('exam-grades-label');
                if (label) label.textContent = isSchoolTeacher ? 'الصفوف الدراسية *' : 'الفئة المستهدفة *';
                document.querySelectorAll('input[name="exam-grades-check"]').forEach(cb => {
                    const isUniversityTarget = cb.value === 'طالب جامعي';
                    const pill = cb.closest('.grade-pill');
                    if (pill) pill.style.display = (isUniversityProvider ? isUniversityTarget : !isUniversityTarget) ? '' : 'none';
                    cb.checked = isUniversityProvider
                        ? isUniversityTarget
                        : Boolean(teacher?.grades && teacher.grades.includes(cb.value));
                    if (pill) pill.classList.toggle('checked', cb.checked);
                });
            }

            function addQuestion(type) {
                const container = document.getElementById('exam-questions-container');
                // Remove placeholder text
                const placeholder = container.querySelector('p');
                if (placeholder) placeholder.remove();

                const idx = _examQIndex++;
                const div = document.createElement('div');
                div.id = `exam-q-${idx}`;
                div.style.cssText = 'background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:14px;';

                if (type === 'mcq') {
                    div.innerHTML = `
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--teal);">📝 اختيار متعدد</span>
                            <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال *" style="font-size:13px;">
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">
                            <input type="text" class="q-opt" placeholder="الخيار أ" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار ب" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار ج" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار د" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                        </div>
                        <div class="form-field">
                            <select class="q-correct" style="font-size:12px; padding:7px 10px;">
                                <option value="0">الإجابة الصحيحة: الخيار أ</option>
                                <option value="1">الإجابة الصحيحة: الخيار ب</option>
                                <option value="2">الإجابة الصحيحة: الخيار ج</option>
                                <option value="3">الإجابة الصحيحة: الخيار د</option>
                            </select>
                        </div>
                        <input type="hidden" class="q-type" value="mcq">
                    `;
                } else if (type === 'truefalse') {
                    div.innerHTML = `
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ</span>
                            <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال *" style="font-size:13px;">
                        </div>
                        <div class="form-field">
                            <select class="q-correct" style="font-size:12px; padding:7px 10px;">
                                <option value="true">الإجابة الصحيحة: صح ✓</option>
                                <option value="false">الإجابة الصحيحة: خطأ ✗</option>
                            </select>
                        </div>
                        <input type="hidden" class="q-type" value="truefalse">
                    `;
                } else if (type === 'essay') {
                    div.innerHTML = `
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي</span>
                            <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال المقالي *" style="font-size:13px;">
                        </div>
                        <div class="form-field">
                            <input type="text" class="q-correct" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                        </div>
                        <input type="hidden" class="q-type" value="essay">
                    `;
                }
                container.appendChild(div);
                updateExamCount();
            }

            function removeQuestion(idx) {
                const el = document.getElementById(`exam-q-${idx}`);
                if (el) el.remove();
                updateExamCount();
            }

            function updateExamCount() {
                const container = document.getElementById('exam-questions-container');
                const count = container.querySelectorAll('[id^="exam-q-"]').length;
                document.getElementById('exam-q-count').textContent = count;
                document.getElementById('exam-total-marks').textContent = count;
            }

            function collectExamQuestions() {
                const container = document.getElementById('exam-questions-container');
                const qDivs = container.querySelectorAll('[id^="exam-q-"]');
                const questions = [];
                let errorMsg = null;

                for (let i = 0; i < qDivs.length; i++) {
                    const div = qDivs[i];
                    const qNum = i + 1; // رقم السؤال الحالي لتبسيطه في التنبيه
                    const text = div.querySelector('.q-text').value.trim();
                    const type = div.querySelector('.q-type').value;
                    const correctAnswer = div.querySelector('.q-correct').value;

                    if (!text) {
                        errorMsg = `السؤال رقم ${qNum} لا يحتوي على نص. يرجى إدخال نص السؤال.`;
                        break;
                    }

                    if (type === 'mcq') {
                        const optsInputs = [...div.querySelectorAll('.q-opt')];
                        const opts = optsInputs.map(o => o.value.trim());

                        // التحقق من الحقول الفارغة وتحديد الحقل الفارغ بالتحديد لمساعدتك
                        const emptyIndex = opts.indexOf('');
                        if (emptyIndex !== -1) {
                            const optNames = ['أ', 'ب', 'ج', 'د'];
                            errorMsg = `السؤال رقم ${qNum} يحتوي على خيار فارغ (الخيار ${optNames[emptyIndex]}). يرجى ملء جميع الخيارات الأربعة.`;
                            break;
                        }
                        questions.push({ text, type, options: opts, correctAnswer });
                    } else if (type === 'truefalse') {
                        questions.push({ text, type, options: ['صح', 'خطأ'], correctAnswer });
                    } else {
                        questions.push({ text, type, options: [], correctAnswer: correctAnswer || '' });
                    }
                }

                if (errorMsg) {
                    toast(errorMsg, 'error'); // إظهار التنبيه الذكي بالخطأ المحدد
                    return null;
                }
                return questions;
            }

            let _smartExamFile = null;
            let _smartAnswersFile = null;

            function onExamFileSelected(event) {
                const file = event.target.files[0];
                if (file) {
                    _smartExamFile = file;
                    document.getElementById('exam-file-label').textContent = file.name;
                    toast('تم اختيار ملف الأسئلة: ' + file.name, 'success');
                }
            }

            function onAnswersFileSelected(event) {
                const file = event.target.files[0];
                if (file) {
                    _smartAnswersFile = file;
                    document.getElementById('exam-answers-label').textContent = file.name;
                    toast('تم اختيار ملف الإجابات: ' + file.name, 'success');
                }
            }

            // تصيير الأسئلة التلقائي بشكل شبكي ومنسق ومربوط بشكل صحيح ومحاذي للغة
            function toggleExamImportMode(mode) {
                if (mode === 'text') {
                    document.getElementById('exam-import-text-mode').style.display = 'block';
                    document.getElementById('exam-import-file-mode').style.display = 'none';
                } else {
                    document.getElementById('exam-import-text-mode').style.display = 'none';
                    document.getElementById('exam-import-file-mode').style.display = 'block';
                }
            }

            async function triggerSmartImportFromText() {
                const questionsText = document.getElementById('exam-text-input').value.trim();
                const answersText = document.getElementById('exam-answers-text-input').value.trim();

                if (!questionsText) {
                    toast('يرجى لصق نص الأسئلة أولاً', 'error');
                    return;
                }

                toast('جاري استخراج الأسئلة والإجابات بالذكاء الاصطناعي...', 'info');
                try {
                    const res = await fetch(`${API}/api/exams/parse-text`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ questionsText, answersText })
                    });
                    const d = await res.json();
                    if (d.success) {
                        toast(`تم استخراج ${d.questions.length} سؤال بنجاح!`, 'success');
                        
                        // Clear the textareas for the next use if they want
                        document.getElementById('exam-text-input').value = '';
                        document.getElementById('exam-answers-text-input').value = '';

                        renderExtractedQuestions(d.questions);
                    } else {
                        toast(d.message, 'error');
                    }
                } catch (err) {
                    toast('حدث خطأ في الاتصال بالخادم', 'error');
                }
            }

            function renderExtractedQuestions(questions) {
                const container = document.getElementById('exam-questions-container');
                const placeholder = container.querySelector('p');
                if (placeholder) placeholder.remove();

                questions.forEach(q => {
                    const idx = _examQIndex++;
                    const div = document.createElement('div');
                    div.id = `exam-q-${idx}`;
                    div.style.cssText = 'background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:18px; margin-bottom:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1);';

                    if (q.type === 'mcq') {
                        div.innerHTML = `
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--teal);"><i class="ti ti-checklist"></i> اختيار متعدد (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${q.text.replace(/"/g, '&quot;')}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;">
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(q.options[0] || '').replace(/"/g, '&quot;')}" placeholder="الخيار أ *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(q.options[1] || '').replace(/"/g, '&quot;')}" placeholder="الخيار ب *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(q.options[2] || '').replace(/"/g, '&quot;')}" placeholder="الخيار ج *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(q.options[3] || '').replace(/"/g, '&quot;')}" placeholder="الخيار د *" style="font-size:12px; padding:8px 12px;">
                                </div>
                            </div>
                            <div class="form-field">
                                <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                    <option value="" disabled ${!q.correctAnswer ? 'selected' : ''}>-- لم يتم التعرف على الإجابة (اختر) --</option>
                                    <option value="0" ${String(q.correctAnswer).trim() === '0' || String(q.correctAnswer).trim().toLowerCase() === 'أ' || String(q.correctAnswer).trim().toLowerCase() === 'a' ? 'selected' : ''}>الإجابة الصحيحة: الخيار أ</option>
                                    <option value="1" ${String(q.correctAnswer).trim() === '1' || String(q.correctAnswer).trim().toLowerCase() === 'ب' || String(q.correctAnswer).trim().toLowerCase() === 'b' ? 'selected' : ''}>الإجابة الصحيحة: الخيار ب</option>
                                    <option value="2" ${String(q.correctAnswer).trim() === '2' || String(q.correctAnswer).trim().toLowerCase() === 'ج' || String(q.correctAnswer).trim().toLowerCase() === 'c' ? 'selected' : ''}>الإجابة الصحيحة: الخيار ج</option>
                                    <option value="3" ${String(q.correctAnswer).trim() === '3' || String(q.correctAnswer).trim().toLowerCase() === 'د' || String(q.correctAnswer).trim().toLowerCase() === 'd' ? 'selected' : ''}>الإجابة الصحيحة: الخيار د</option>
                                </select>
                            </div>
                            <input type="hidden" class="q-type" value="mcq">
                        `;
                    } else if (q.type === 'truefalse') {
                        div.innerHTML = `
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${q.text.replace(/"/g, '&quot;')}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div class="form-field">
                                <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                    <option value="true" ${q.correctAnswer.includes('صح') || q.correctAnswer.toLowerCase() === 'true' ? 'selected' : ''}>الإجابة الصحيحة: صح ✓</option>
                                    <option value="false" ${q.correctAnswer.includes('خطأ') || q.correctAnswer.toLowerCase() === 'false' ? 'selected' : ''}>الإجابة الصحيحة: خطأ ✗</option>
                                </select>
                            </div>
                            <input type="hidden" class="q-type" value="truefalse">
                        `;
                    } else {
                        div.innerHTML = `
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${q.text.replace(/"/g, '&quot;')}" placeholder="نص السؤال المقالي *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div class="form-field">
                                <input type="text" class="q-correct" value="${q.correctAnswer || ''}" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:8px 12px;">
                            </div>
                            <input type="hidden" class="q-type" value="essay">
                        `;
                    }
                    container.appendChild(div);
                });
                updateExamCount();
            }

            async function triggerSmartImport() {
                if (!_smartExamFile) {
                    toast('يرجى اختيار ملف الأسئلة أولاً', 'error');
                    return;
                }

                const formData = new FormData();
                formData.append('examFile', _smartExamFile);
                if (_smartAnswersFile) {
                    formData.append('answerFile', _smartAnswersFile);
                }

                toast('جاري استخراج الأسئلة والإجابات وتفريغها...', 'info');
                try {
                    const res = await fetch(`${API}/api/exams/upload-file`, {
                        method: 'POST',
                        body: formData
                    });
                    const d = await res.json();
                    if (d.success) {
                        toast(`تم استخراج ${d.questions.length} سؤال بنجاح!`, 'success');

                        const container = document.getElementById('exam-questions-container');
                        const placeholder = container.querySelector('p');
                        if (placeholder) placeholder.remove();

                        d.questions.forEach(q => {
                            const idx = _examQIndex++;
                            const div = document.createElement('div');
                            div.id = `exam-q-${idx}`;
                            div.style.cssText = 'background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:18px; margin-bottom:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1);';

                            if (q.type === 'mcq') {
                                div.innerHTML = `
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--teal);"><i class="ti ti-checklist"></i> اختيار متعدد (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${q.text}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;">
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${q.options[0] || ''}" placeholder="الخيار أ *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${q.options[1] || ''}" placeholder="الخيار ب *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${q.options[2] || ''}" placeholder="الخيار ج *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${q.options[3] || ''}" placeholder="الخيار د *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                    </div>
                                    <div class="form-field">
                                        <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                            <option value="" disabled ${!q.correctAnswer ? 'selected' : ''}>-- لم يتم التعرف على الإجابة (اختر) --</option>
                                            <option value="0" ${String(q.correctAnswer).trim() === '0' || String(q.correctAnswer).trim().toLowerCase() === 'أ' || String(q.correctAnswer).trim().toLowerCase() === 'a' ? 'selected' : ''}>الإجابة الصحيحة: الخيار أ</option>
                                            <option value="1" ${String(q.correctAnswer).trim() === '1' || String(q.correctAnswer).trim().toLowerCase() === 'ب' || String(q.correctAnswer).trim().toLowerCase() === 'b' ? 'selected' : ''}>الإجابة الصحيحة: الخيار ب</option>
                                            <option value="2" ${String(q.correctAnswer).trim() === '2' || String(q.correctAnswer).trim().toLowerCase() === 'ج' || String(q.correctAnswer).trim().toLowerCase() === 'c' ? 'selected' : ''}>الإجابة الصحيحة: الخيار ج</option>
                                            <option value="3" ${String(q.correctAnswer).trim() === '3' || String(q.correctAnswer).trim().toLowerCase() === 'د' || String(q.correctAnswer).trim().toLowerCase() === 'd' ? 'selected' : ''}>الإجابة الصحيحة: الخيار د</option>
                                        </select>
                                    </div>
                                    <input type="hidden" class="q-type" value="mcq">
                                `;
                            } else if (q.type === 'truefalse') {
                                div.innerHTML = `
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${q.text}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div class="form-field">
                                        <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                            <option value="true" ${q.correctAnswer.includes('صح') || q.correctAnswer.toLowerCase() === 'true' ? 'selected' : ''}>الإجابة الصحيحة: صح ✓</option>
                                            <option value="false" ${q.correctAnswer.includes('خطأ') || q.correctAnswer.toLowerCase() === 'false' ? 'selected' : ''}>الإجابة الصحيحة: خطأ ✗</option>
                                        </select>
                                    </div>
                                    <input type="hidden" class="q-type" value="truefalse">
                                `;
                            } else {
                                div.innerHTML = `
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${idx})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${q.text}" placeholder="نص السؤال المقالي *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div class="form-field">
                                        <input type="text" class="q-correct" value="${q.correctAnswer}" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:8px 12px;">
                                    </div>
                                    <input type="hidden" class="q-type" value="essay">
                                `;
                            }
                            container.appendChild(div);
                        });
                        updateExamCount();
                        // Reset variables and labels
                        _smartExamFile = null;
                        _smartAnswersFile = null;
                        document.getElementById('exam-file-label').textContent = 'ملف الأسئلة *';
                        document.getElementById('exam-answers-label').textContent = 'ملف الإجابات (اختياري)';
                    } else {
                        toast(d.message, 'error');
                    }
                } catch (err) {
                    toast('حدث خطأ في الاتصال بالخادم', 'error');
                }
            }

            async function handleCreateExam() {
                const title = document.getElementById('exam-title').value.trim();
                const description = document.getElementById('exam-desc').value.trim();
                const teacherSel = document.getElementById('exam-teacher-select');
                const teacherId = teacherSel.value;
                const teacherName = teacherSel.options[teacherSel.selectedIndex].text;
                const duration = parseInt(document.getElementById('exam-duration').value) || 30;
                
                const isRandomEnabled = document.getElementById('exam-random-enable').value === 'true';
                const randomCount = isRandomEnabled ? (parseInt(document.getElementById('exam-random-count').value) || 0) : 0;
                
                const grades = [...document.querySelectorAll('input[name="exam-grades-check"]:checked')].map(cb => cb.value);
                const questions = collectExamQuestions();

                if (!title) { toast('يرجى إدخال عنوان الامتحان', 'error'); return; }
                if (!teacherId) { toast('يرجى اختيار المعلم', 'error'); return; }
                if (grades.length === 0) { toast('يرجى اختيار صف دراسي واحد على الأقل', 'error'); return; }
                if (!questions) { toast('يرجى ملء جميع حقول الأسئلة بشكل كامل', 'error'); return; }
                if (questions.length === 0) { toast('يرجى إضافة سؤال واحد على الأقل', 'error'); return; }

                const teacher = _teachers.find(t => t._id === teacherId);
                const subject = teacher ? teacher.subjectAr : '';

                // Calculate total marks: MCQ/TF get 1 mark, essay gets 1 mark (customizable inside grading)
                const totalMarks = questions.length;

                toast('جاري حفظ الامتحان...', 'info');
                try {
                    const res = await fetch(`${API}/api/exams`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ title, description, teacherId, teacherName, subject, grades, duration, totalMarks, questions, randomCount })
                    });
                    const d = await res.json();
                    if (d.success) {
                        toast('تم إنشاء الامتحان بنجاح!', 'success');
                        clearExamForm();
                        loadExamsAdmin();
                        showExamSubSection('manage-exams', document.getElementById('nav-sub-manage-exams'));
                    } else {
                        toast('خطأ: ' + d.message, 'error');
                    }
                } catch (e) {
                    toast('خطأ في الاتصال بالسيرفر', 'error');
                }
            }

            function clearExamForm() {
                document.getElementById('exam-title').value = '';
                document.getElementById('exam-desc').value = '';
                document.getElementById('exam-teacher-select').value = '';
                onExamTeacherChange();
                document.getElementById('exam-duration').value = '30';
                document.getElementById('exam-random-enable').value = 'false';
                document.getElementById('exam-random-count').value = '10';
                document.getElementById('exam-random-count-field').style.display = 'none';
                document.querySelectorAll('input[name="exam-grades-check"]').forEach(cb => {
                    cb.checked = false;
                    cb.closest('.grade-pill').classList.remove('checked');
                });
                document.getElementById('exam-questions-container').innerHTML = `
                    <p style="color:var(--txt3); font-size:13px; text-align:center; padding:20px;">
                        اضغط "اختيار متعدد" أو "صح / خطأ" أو "سؤال مقالي" أو "استخراج من ملف" للبدء
                    </p>`;
                _examQIndex = 0;
                updateExamCount();
            }

            // تحديث استدعاء فلاتر النتائج عند جلب الامتحانات
            async function loadExamsAdmin() {
                const list = document.getElementById('admin-exams-list');
                if (!list) return;
                list.innerHTML = '<p style="color:var(--txt3); text-align:center; padding:30px;"><i class="ti ti-loader ti-spin" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>جاري التحميل...</p>';
                try {
                    const apiUrl = (typeof API !== 'undefined' && API) ? API : (window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : ''));
                    const res = await fetch(`${apiUrl}/api/exams/admin`);
                    const d = await res.json();
                    if (!d.success && !Array.isArray(d)) { 
                        list.innerHTML = '<p style="color:red;text-align:center;padding:20px;">خطأ في تحميل الامتحانات</p>'; 
                        return; 
                    }
                    const exams = Array.isArray(d.exams) ? d.exams : (Array.isArray(d) ? d : []);
                    _allExams = exams;
                    window._allExams = exams;

                    try {
                        populateResultsFilters(); // تعبئة فلاتر الإدارة بأمان
                    } catch (filterErr) {
                        console.warn('Failed to populate results filters:', filterErr);
                    }

                    // تعبئة قائمة الامتحانات القبلية المطلوبة لفتح المحاضرات
                    const addReqExamSel = document.getElementById('add-video-required-exam');
                    if (addReqExamSel) {
                        const currentVal = addReqExamSel.value;
                        addReqExamSel.innerHTML = '<option value="">-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --</option>';
                        exams.forEach(ex => {
                            const qLen = (ex.questions && Array.isArray(ex.questions)) ? ex.questions.length : 0;
                            const sel = (ex._id === currentVal) ? 'selected' : '';
                            addReqExamSel.innerHTML += `<option value="${ex._id}" ${sel}>${ex.title} (${ex.subject || ''} - ${qLen} سؤال)</option>`;
                        });
                    }

                    const badge = document.getElementById('nav-exams-count');
                    if (badge) badge.textContent = exams.length;
                    const tabBadge = document.getElementById('exams-tab-badge');
                    if (tabBadge) tabBadge.textContent = exams.length;
                    const countLabel = document.getElementById('exams-count-label');
                    if (countLabel) countLabel.textContent = `${exams.length} امتحان مضاف`;

                    renderAdminExamsList();
                } catch (e) {
                    console.error("loadExamsAdmin error:", e);
                    list.innerHTML = '<p style="color:red; text-align:center; padding:20px;"><i class="ti ti-alert-triangle" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً</p>';
                }
            }
            window.loadExamsAdmin = loadExamsAdmin;

            function renderAdminExamsList() {
                const list = document.getElementById('admin-exams-list');
                if (!list) return;

                const searchVal = (document.getElementById('admin-exams-search')?.value || '').toLowerCase().trim();
                const gradeVal = document.getElementById('admin-exams-grade-filter')?.value || '';

                let exams = (_allExams && Array.isArray(_allExams)) ? [..._allExams] : [];
                if (searchVal) {
                    exams = exams.filter(ex => 
                        (ex.title && ex.title.toLowerCase().includes(searchVal)) ||
                        (ex.subject && ex.subject.toLowerCase().includes(searchVal)) ||
                        (ex.teacherName && ex.teacherName.toLowerCase().includes(searchVal))
                    );
                }
                if (gradeVal) {
                    exams = exams.filter(ex => ex.grades && Array.isArray(ex.grades) && ex.grades.includes(gradeVal));
                }

                if (exams.length === 0) {
                    const emptyMsg = (searchVal || gradeVal) ? 'لا توجد امتحانات تطابق معايير البحث والفلترة' : 'لا توجد امتحانات مضافة بعد';
                    list.innerHTML = `<p style="color:var(--txt3); text-align:center; padding:30px;"><i class="ti ti-clipboard-x" style="font-size:2rem;display:block;margin-bottom:8px;"></i>${emptyMsg}</p>`;
                    return;
                }

                list.innerHTML = exams.map(exam => {
                    const qCount = (exam.questions && Array.isArray(exam.questions)) ? exam.questions.length : 0;
                    const rCount = (exam.results && Array.isArray(exam.results)) ? exam.results.length : 0;
                    const safeTitle = (exam.title || 'امتحان').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    const gradesLabel = (exam.grades && Array.isArray(exam.grades) && exam.grades.length > 0)
                        ? exam.grades.join(' | ')
                        : 'لكل الصفوف';

                    return `
                    <div style="background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:16px; transition:all 0.2s ease;">
                        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                            <div style="flex:1; min-width:260px;">
                                <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                                    <span class="badge" style="background:rgba(221,168,82,0.15); color:var(--accent); font-weight:700; font-size:11px; padding:3px 8px; border-radius:6px;">
                                        <i class="ti ti-clipboard-check"></i> امتحان
                                    </span>
                                    <div style="font-weight:700; font-size:15px; color:var(--txt);">${exam.title || 'امتحان بدون عنوان'}</div>
                                </div>
                                <div style="font-size:12px; color:var(--txt3); display:flex; gap:12px; flex-wrap:wrap; margin-bottom:6px;">
                                    <span>👨‍🏫 ${exam.teacherName || '—'}</span>
                                    <span>📚 ${exam.subject || '—'}</span>
                                    <span>⏱ ${exam.duration || 30} دقيقة</span>
                                    <span>❓ ${qCount} سؤال</span>
                                </div>
                                <div style="font-size:11px; color:var(--txt3); margin-bottom:4px;">
                                    🎓 ${gradesLabel}
                                </div>
                                <div style="font-size:12px; color:var(--green); font-weight:600;">
                                    📊 ${rCount} طالب أجرى الامتحان
                                </div>
                            </div>
                            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                                <a href="exams?examId=${exam._id}" target="_blank" class="topbar-btn" style="text-decoration:none; display:inline-flex; align-items:center; gap:4px; font-size:12px; background:rgba(46,196,182,0.12); color:var(--teal); border:1px solid rgba(46,196,182,0.25);">
                                    <i class="ti ti-external-link"></i> معاينة
                                </a>
                                <button class="topbar-btn" onclick="viewExamResults('${exam._id}', '${safeTitle}')" style="display:inline-flex; align-items:center; gap:4px; font-size:12px; background:rgba(67,97,238,0.12); color:var(--blue); border:1px solid rgba(67,97,238,0.25);">
                                    <i class="ti ti-chart-bar"></i> النتائج (${rCount})
                                </button>
                                <button class="topbar-btn" onclick="deleteExamAdmin('${exam._id}')" style="color:var(--accent2); background:rgba(255,107,107,0.1); border:1px solid rgba(255,107,107,0.25); font-size:12px;">
                                    <i class="ti ti-trash"></i> حذف
                                </button>
                            </div>
                        </div>
                    </div>`;
                }).join('');
            }
            window.renderAdminExamsList = renderAdminExamsList;

            // التبديل بين تبويب قائمة الامتحانات وتبويب لوحة النتائج
            function switchExamManageTab(tab) {
                const listBtn = document.getElementById('tab-btn-exams-list');
                const resultsBtn = document.getElementById('tab-btn-exams-results');
                const listCard = document.getElementById('card-exams-list');
                const resultsPanel = document.getElementById('exam-results-panel');

                if (tab === 'results') {
                    if (listBtn) {
                        listBtn.classList.remove('active');
                        listBtn.classList.remove('edge-button--selected');
                    }
                    if (resultsBtn) {
                        resultsBtn.classList.add('active');
                        resultsBtn.classList.add('edge-button--selected');
                    }
                    if (listCard) listCard.style.display = 'none';
                    if (resultsPanel) resultsPanel.style.display = 'block';

                    // ملء الفلاتر إذا لم تكن ممتلئة
                    populateResultsFilters();

                    // إذا لم يتم اختيار امتحان بعد، نختار أول امتحان متاح
                    const examSel = document.getElementById('results-filter-exam');
                    if (examSel && !examSel.value && examSel.options.length > 1) {
                        examSel.selectedIndex = 1;
                        loadExamResultsFromFilter();
                    }
                } else {
                    if (listBtn) {
                        listBtn.classList.add('active');
                        listBtn.classList.add('edge-button--selected');
                    }
                    if (resultsBtn) {
                        resultsBtn.classList.remove('active');
                        resultsBtn.classList.remove('edge-button--selected');
                    }
                    if (listCard) listCard.style.display = 'block';
                    if (resultsPanel) resultsPanel.style.display = 'none';
                }
            }
            window.switchExamManageTab = switchExamManageTab;

            // تعبئة فلتر المدرسين في لوحة النتائج
            function populateResultsFilters() {
                const tSel = document.getElementById('results-filter-teacher');
                if (!tSel) return;
                const prev = tSel.value;
                tSel.innerHTML = '<option value="">-- كل المعلمين --</option>';
                if (_teachers && Array.isArray(_teachers)) {
                    _teachers.forEach(t => {
                        tSel.innerHTML += `<option value="${t._id}">${t.name}</option>`;
                    });
                }
                if (prev) tSel.value = prev;
                onResultsFilterChange(false);
            }
            window.populateResultsFilters = populateResultsFilters;

            // تحديث امتحانات الفلتر بناءً على المدرس والمرحلة
            function onResultsFilterChange(autoLoadFirst = false) {
                const tId = document.getElementById('results-filter-teacher')?.value || '';
                const grade = document.getElementById('results-filter-grade')?.value || '';
                const examSel = document.getElementById('results-filter-exam');
                if (!examSel) return;

                const currentVal = examSel.value;
                examSel.innerHTML = '<option value="">-- اختر الامتحان --</option>';
                let filtered = (_allExams && Array.isArray(_allExams)) ? [..._allExams] : [];
                if (tId) filtered = filtered.filter(e => e.teacherId === tId);
                if (grade) filtered = filtered.filter(e => e.grades && Array.isArray(e.grades) && e.grades.includes(grade));

                filtered.forEach(e => {
                    examSel.innerHTML += `<option value="${e._id}">${e.title} (${e.teacherName || '—'})</option>`;
                });

                if (currentVal && filtered.some(e => e._id === currentVal)) {
                    examSel.value = currentVal;
                } else if (autoLoadFirst && filtered.length > 0) {
                    examSel.value = filtered[0]._id;
                    loadExamResultsFromFilter();
                } else if (filtered.length === 0) {
                    loadExamResultsFromFilter();
                }
            }
            window.onResultsFilterChange = onResultsFilterChange;

            // استدعاء فوري لنتائج التصفية
            function loadExamResultsFromFilter() {
                const examSel = document.getElementById('results-filter-exam');
                const examId = examSel?.value;
                if (!examId) {
                    const tbody = document.getElementById('exam-results-table');
                    if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--txt3);">يرجى اختيار الامتحان من القائمة بالأعلى لعرض نتائجه</td></tr>';
                    const titleEl = document.getElementById('exam-results-title');
                    if (titleEl) titleEl.textContent = 'حدد المعلم والمرحلة والامتحان لعرض الكشف';
                    _currentResults = [];
                    filterResultsTable();
                    return;
                }
                const exam = (_allExams && Array.isArray(_allExams)) ? _allExams.find(e => e._id === examId) : null;
                const examTitle = exam ? exam.title : 'نتائج الامتحان';
                viewExamResults(examId, examTitle);
            }
            window.loadExamResultsFromFilter = loadExamResultsFromFilter;

            async function deleteExamAdmin(examId) {
                showModal('حذف الامتحان', 'هل أنت متأكد من حذف هذا الامتحان؟ لا يمكن التراجع عن هذا الإجراء.', async () => {
                    const apiUrl = (typeof API !== 'undefined' && API) ? API : (window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : ''));
                    const res = await fetch(`${apiUrl}/api/exams/${examId}`, { method: 'DELETE' });
                    const d = await res.json();
                    if (d.success) { toast('تم حذف الامتحان', 'success'); loadExamsAdmin(); }
                    else toast('خطأ في الحذف', 'error');
                });
            }

            // عرض تفاصيل نتائج الامتحان المختار وإيداعها للفلترة
            async function viewExamResults(examId, examTitle) {
                _activeExamId = examId; // 🌟 تخزين المعرّف النشط فوراً لمنع الأخطاء
                switchExamManageTab('results');

                const panel = document.getElementById('exam-results-panel');
                const tbody = document.getElementById('exam-results-table');
                const titleEl = document.getElementById('exam-results-title');
                if (titleEl) titleEl.textContent = examTitle || 'نتائج الامتحان';

                // مزامنة فلاتر (المعلم والمرحلة والامتحان) بالأعلى فوراً
                if (_allExams && Array.isArray(_allExams)) {
                    const currentExam = _allExams.find(e => e._id === examId);
                    if (currentExam) {
                        const tSel = document.getElementById('results-filter-teacher');
                        const gSel = document.getElementById('results-filter-grade');
                        const eSel = document.getElementById('results-filter-exam');
                        if (tSel && currentExam.teacherId) tSel.value = currentExam.teacherId;
                        if (gSel && currentExam.grades && currentExam.grades.length > 0) {
                            gSel.value = currentExam.grades[0];
                        }
                        onResultsFilterChange(false);
                        if (eSel) eSel.value = examId;
                    }
                }

                if (panel) panel.style.display = 'block';
                if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--txt3);"><i class="ti ti-loader ti-spin" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>جاري تحميل النتائج...</td></tr>';
                
                try {
                    const apiUrl = (typeof API !== 'undefined' && API) ? API : (window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : ''));
                    const res = await fetch(`${apiUrl}/api/exams/${examId}/results`);
                    const d = await res.json();
                    _currentResults = d.results || []; // حفظ النتائج لتصفيتها محلياً وتصديرها

                    filterResultsTable(); // رندر فوري للجدول
                } catch (e) {
                    if (tbody) tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في تحميل النتائج</td></tr>';
                }
            }
            window.viewExamResults = viewExamResults;

            // محرك البحث الفوري وتصفية جدول النتائج بالإدارة
            function filterResultsTable() {
                const query = (document.getElementById('result-search-input')?.value || '').toLowerCase().trim();
                const tbody = document.getElementById('exam-results-table');
                if (!tbody || !_currentResults) return;

                let filtered = [..._currentResults];
                if (query) {
                    filtered = filtered.filter(r =>
                        (r.studentName || '').toLowerCase().includes(query) ||
                        (r.studentPhone || '').includes(query)
                    );
                }

                const countBadge = document.getElementById('results-count-badge');
                if (countBadge) countBadge.textContent = `${filtered.length} طالب`;

                if (filtered.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--txt3);">لا توجد نتائج مطابقة</td></tr>';
                    return;
                }

                tbody.innerHTML = filtered.map(r => {
                    const statusText = r.isGraded ? 'تم التصحيح ✓' : '⏳ معلق للتصحيح';
                    const statusColor = r.isGraded ? 'var(--green)' : 'var(--gold)';
                    const examId = _activeExamId; // 🌟 جلب المعرّف النشط مباشرة من المتغير العام

                    return `
                        <tr>
                            <td style="font-weight:700; color:var(--accent);">${r.studentName || '—'}</td>
                            <td style="direction:ltr;">${r.studentPhone || '—'}</td>
                            <td style="font-weight:700;">${r.score}</td>
                            <td>
                                <span style="color:${r.percentage >= 50 ? 'var(--green)' : 'var(--accent2)'}; font-weight:700;">
                                    ${r.percentage}%
                                </span>
                            </td>
                            <td style="color:${statusColor}; font-weight:600;">${statusText}</td>
                            <td>${new Date(r.submittedAt).toLocaleDateString('ar-EG')}</td>
                            <td>
                                <div style="display:flex; gap:6px;">
                                    <button class="topbar-btn" style="padding:4px 8px; font-size:11px;" onclick="openGradeEssayModal('${examId}', '${r.studentId}', '${r.studentName}')">
                                        <i class="ti ti-checklist"></i> تصحيح المقالي
                                    </button>
                                    <button class="topbar-btn" style="padding:4px 8px; font-size:11px; color:var(--accent2); border-color:rgba(230,57,70,0.3);" onclick="resetStudentAttempt('${examId}', '${r.studentId}', '${r.studentName}')">
                                        <i class="ti ti-refresh"></i> إعادة الامتحان
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `;
                }).join('');
            }

        // مسار حذف وإعادة تعيين محاولة الطالب البرمجية من المشرف (نسخة آمنة ومطورة)
            function resetStudentAttempt(examId, studentId, studentName) {
                showModal(
                    'إعادة تعيين الامتحان', 
                    `هل أنت متأكد من حذف محاولة الطالب "${studentName}" والسماح له بإعادة هذا الامتحان مرة أخرى؟`, 
                    async () => {
                        try {
                            const res = await fetch(`${API}/api/exams/${examId}/results/${studentId}`, {
                                method: 'DELETE'
                            });
                            
                            // تحقق أمني: إذا كانت الاستجابة غير ناجحة (مثل 404 أو 500)
                            if (!res.ok) {
                                const errText = await res.text();
                                console.error("تفاصيل خطأ السيرفر:", errText);
                                toast(`حدث خطأ في السيرفر بكود: ${res.status} (تأكد من إعادة تشغيل السيرفر)`, 'error');
                                return;
                            }

                            const d = await res.json();
                            if (d.success) {
                                toast('تم حذف المحاولة والسماح للطالب بإعادة الامتحان بنجاح', 'success');
                                // تحديث فوري لجدول النتائج المعروض والعدادات بالإدارة
                                viewExamResults(examId, document.getElementById('exam-results-title').textContent);
                                loadExamsAdmin();
                            } else {
                                toast('فشل التعديل: ' + d.message, 'error');
                            }
                        } catch (e) {
                            console.error("خطأ الاتصال:", e);
                            toast('خطأ في الاتصال بالخادم، تأكد من تشغيل السيرفر ومزامنة الكود', 'error');
                        }
                    }
                );
            }
            // تصدير فوري لنتائج الامتحان الحالي كملف CSV المدمج ببرنامج Excel
            function exportResultsCSV() {
                if (!_currentResults || _currentResults.length === 0) {
                    toast('لا توجد نتائج لتصديرها لهذا الامتحان', 'error');
                    return;
                }
                const examTitle = document.getElementById('exam-results-title').textContent || 'results';
                let csv = '\uFEFFاسم الطالب,رقم الهاتف,الدرجة,النسبة,الحالة,تاريخ التسليم\n';
                _currentResults.forEach(r => {
                    const status = r.isGraded ? 'تم التصحيح' : 'قيد المراجعة';
                    const date = new Date(r.submittedAt).toLocaleDateString('ar-EG');
                    csv += `"${r.studentName || ''}",${r.studentPhone || ''},${r.score},${r.percentage}%,${status},${date}\n`;
                });
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `نتائج_${examTitle}_${Date.now()}.csv`;
                a.click();
                toast('تم تصدير ملف النتائج بنجاح!', 'success');
            }

            function closeGradeEssayModal() {
                document.getElementById('gradeEssayModal').classList.remove('open');
            }

            async function openGradeEssayModal(examId, studentId, studentName) {
                document.getElementById('grade-student-name').textContent = studentName;
                document.getElementById('grade-exam-id').value = examId;
                document.getElementById('grade-student-id').value = studentId;

                const fields = document.getElementById('essay-grading-fields');
                fields.innerHTML = '<p style="text-align:center;">جاري التحميل...</p>';
                document.getElementById('gradeEssayModal').classList.add('open');

                try {
                    const res = await fetch(`${API}/api/exams/${examId}`);
                    const d = await res.json();
                    if (!d.success) { toast('خطأ في تحميل بيانات الامتحان', 'error'); return; }

                    const exam = d.exam;
                    const result = exam.results.find(r => r.studentId === studentId);

                    let html = '';
                    let hasEssays = false;
                    exam.questions.forEach((q, i) => {
                        if (q.type === 'essay') {
                            hasEssays = true;
                            const studentAns = result.answers[i] || 'لم يتم تقديم إجابة';
                            const currentScore = (result.essayScores && result.essayScores.find(s => s.questionIndex === i)?.score) || 0;
                            html += `
                                <div style="background:var(--bg2); border:1px solid var(--border2); border-radius:10px; padding:12px; margin-bottom:10px; text-align:right;">
                                    <div style="font-weight:700; margin-bottom:8px; color:var(--txt);">س${i + 1}: ${q.text}</div>
                                    <div style="font-size:12px; color:var(--txt2); background:var(--bg3); padding:8px; border-radius:6px; margin-bottom:8px; white-space:pre-wrap;">
                                        <strong>إجابة الطالب:</strong><br>${studentAns}
                                    </div>
                                    ${q.correctAnswer ? `
                                    <div style="font-size:11px; color:var(--teal); margin-bottom:8px;">
                                        💡 <strong>الإجابة النموذجية:</strong> ${q.correctAnswer}
                                    </div>
                                    ` : ''}
                                    <div style="display:flex; align-items:center; gap:10px;">
                                        <label style="font-size:12px; font-weight:700;">درجة السؤال:</label>
                                        <input type="number" class="essay-score-input" data-index="${i}" value="${currentScore}" min="0" step="0.5" style="width:80px; padding:5px; background:var(--bg3); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                                    </div>
                                </div>
                            `;
                        }
                    });
                    fields.innerHTML = html || '<p style="text-align:center; padding:20px; color:var(--txt3);">لا توجد أسئلة مقالية في هذا الامتحان لتصحيحها</p>';
                } catch (err) {
                    fields.innerHTML = '<p style="color:red; text-align:center;">خطأ في الاتصال بالخادم</p>';
                }
            }

            async function handleSaveEssayGrades(event) {
                event.preventDefault();
                const examId = document.getElementById('grade-exam-id').value;
                const studentId = document.getElementById('grade-student-id').value;
                const inputs = document.querySelectorAll('.essay-score-input');

                const grades = {};
                inputs.forEach(input => {
                    const idx = input.getAttribute('data-index');
                    grades[idx] = parseFloat(input.value) || 0;
                });

                toast('جاري حفظ الدرجات وتحديث النتيجة...', 'info');
                try {
                    const res = await fetch(`${API}/api/exams/${examId}/grade-essay`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ studentId, grades })
                    });
                    const d = await res.json();
                    if (d.success) {
                        toast('تم حفظ الدرجات وتحديث نتيجة الطالب بنجاح', 'success');
                        closeGradeEssayModal();
                        viewExamResults(examId, document.getElementById('exam-results-title').textContent);
                    } else {
                        toast('خطأ: ' + d.message, 'error');
                    }
                } catch (e) {
                    toast('حدث خطأ في الاتصال', 'error');
                }
            }

            function populateExamTeacherSelect() {
                const sel = document.getElementById('exam-teacher-select');
                if (!sel) return;
                sel.innerHTML = '<option value="">-- اختر المعلم --</option>';
                _teachers.forEach(t => {
                    sel.innerHTML += `<option value="${t._id}">${t.name} - ${t.subjectAr}</option>`;
                });
            }

            // ===== BANNERS =====
            function previewBannerImage(input) {
                const box = document.getElementById('banner-preview-box');
                const img = document.getElementById('banner-preview-img');
                if (input.files && input.files[0]) {
                    const reader = new FileReader();
                    reader.onload = e => { img.src = e.target.result; box.style.display = 'block'; };
                    reader.readAsDataURL(input.files[0]);
                }
            }

            async function uploadBanner() {
                const fileInput = document.getElementById('banner-image-file');
                const title = document.getElementById('banner-title').value.trim();
                const link = document.getElementById('banner-link').value.trim();
                const order = document.getElementById('banner-order').value;

                if (!fileInput.files || !fileInput.files[0]) {
                    toast('يرجى اختيار صورة', 'error'); return;
                }

                const formData = new FormData();
                formData.append('image', fileInput.files[0]);
                formData.append('title', title);
                formData.append('link', link);
                formData.append('order', order);

                try {
                    toast('جاري رفع الإعلان...', 'info');
                    const res = await fetch(`${API}/api/banners`, { method: 'POST', body: formData });
                    const d = await res.json();
                    if (d.success) {
                        toast('تم رفع الإعلان بنجاح ✅', 'success');
                        fileInput.value = '';
                        document.getElementById('banner-title').value = '';
                        document.getElementById('banner-link').value = '';
                        document.getElementById('banner-order').value = '0';
                        document.getElementById('banner-preview-box').style.display = 'none';
                        loadAdminBanners();
                    } else {
                        toast('خطأ: ' + d.message, 'error');
                    }
                } catch (err) {
                    toast('خطأ في الاتصال بالخادم', 'error');
                }
            }

            // ================= VIDEO QUESTIONS ================= //
            // ── VIDEO QUESTIONS MODAL ──
            let currentQuestionVideoId = null;

            async function fetchVideoQuestions(filterVideoId = null) {
                const tbody = document.getElementById('video-questions-modal-table');
                if (!tbody) return;
                tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px;">جاري تحميل الأسئلة...</td></tr>';
                try {
                    const questionUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
                    const res = await fetch(`${API}/api/video-questions`);
                    const data = await res.json();
                    if (data.success) {
                        let questions = data.data || [];

                        if (filterVideoId) {
                            questions = questions.filter(q => String(q.videoId) === String(filterVideoId));
                        }

                        if (questions.length === 0) {
                            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--txt3);">لا توجد أسئلة لهذه المحاضرة حالياً.</td></tr>';
                            return;
                        }

                        let html = '';
                        questions.forEach(q => {
                            const waLink = `https://wa.me/2${q.studentPhone}?text=${encodeURIComponent(`أهلاً ${q.studentName}، بخصوص سؤالك عن فيديو (${q.videoTitle}):\n"${q.question}"\n\nالرد:\n`)}`;
                            html += `
                                <tr>
                                    <td>
                                        <strong style="color: var(--txt);">${q.studentName}</strong>
                                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${q.studentPhone}</div>
                                    </td>
                                    <td>
                                        <div style="white-space: pre-wrap; font-size: 0.95rem; color: var(--txt);">${q.question}</div>
                                    </td>
                                    <td style="font-size: 12px; color: var(--txt3);">${q.createdAt || '—'}</td>
                                    <td>
                                        <div style="display:flex; gap:8px;">
                                            <a href="${waLink}" target="_blank" class="topbar-btn" style="background: rgba(44,167,114,0.1); color: var(--green); border-color: rgba(44,167,114,0.2); font-size: 12px; padding: 6px 10px; text-decoration: none;">
                                                <i class="fab fa-whatsapp" style="font-size: 14px;"></i> رد
                                            </a>
                                            <button class="action-btn" onclick="deleteVideoQuestion('${q._id}')" style="background: rgba(231,76,60,0.1); color: var(--red);">
                                                <i class="ti ti-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        });
                        tbody.innerHTML = html;
                    } else {
                        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">${data.message}</td></tr>`;
                    }
                } catch (e) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">خطأ في الاتصال بالسيرفر.</td></tr>';
                }
            }

            async function deleteVideoQuestion(id) {
                if (!confirm('هل أنت متأكد من حذف هذا السؤال؟')) return;
                try {
                    const questionUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
                    const res = await fetch(`${API}/api/video-questions/${id}`, { method: 'DELETE' });
                    const data = await res.json();
                    if (data.success) {
                        toast('تم الحذف بنجاح', 'success');
                        fetchVideoQuestions(currentQuestionVideoId);
                    } else {
                        toast(data.message, 'error');
                    }
                } catch (e) {
                    toast('خطأ في الاتصال', 'error');
                }
            }


            async function loadAdminBanners() {
                const container = document.getElementById('banners-list');
                if (!container) return;
                try {
                    const res = await fetch(`${API}/api/banners`);
                    const d = await res.json();
                    if (!d.success || d.banners.length === 0) {
                        container.innerHTML = '<p style="color:var(--txt3); text-align:center; padding: 30px 0;">لا توجد إعلانات حالياً</p>';
                        return;
                    }
                    container.innerHTML = d.banners.map(b => {
                        const bImg = (b.imagePath && (b.imagePath.startsWith('http') || b.imagePath.startsWith('data:'))) ? b.imagePath : (b.imagePath ? (API + (b.imagePath.startsWith('/') ? '' : '/') + b.imagePath) : 'imges/man.png');
                        return `
                        <div style="display:flex; align-items:center; gap:12px; background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:10px; overflow:hidden;">
                            <img src="${bImg}" alt="" style="width:90px; height:60px; object-fit:cover; border-radius:7px; flex-shrink:0; background:#222;" onerror="this.src='imges/man.png'">
                            <div style="flex:1; min-width:0;">
                                <div style="font-weight:700; font-size:13px; color:var(--txt); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${b.title || '(بدون عنوان)'}</div>
                                ${b.link ? `<div style="font-size:11px; color:var(--teal); margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${b.link}</div>` : ''}
                                <div style="font-size:11px; color:var(--txt3); margin-top:2px;">الترتيب: ${b.order}</div>
                            </div>
                            <button onclick="deleteBanner('${b._id}')" style="background:rgba(230,57,70,0.12); border:1px solid rgba(230,57,70,0.3); color:#ff6b6b; border-radius:7px; padding:6px 10px; cursor:pointer; font-size:13px; flex-shrink:0;">
                                <i class="ti ti-trash"></i>
                            </button>
                        </div>
                        `;
                    }).join('');
                } catch (err) {
                    container.innerHTML = '<p style="color:red; text-align:center;">خطأ في تحميل الإعلانات</p>';
                }
            }

            async function deleteBanner(id) {
                showModal('حذف الإعلان', 'هل تريد حذف هذا الإعلان نهائياً؟', async () => {
                    try {
                        const res = await fetch(`${API}/api/banners/${id}`, { method: 'DELETE' });
                        const d = await res.json();
                        if (d.success) { toast('تم حذف الإعلان بنجاح', 'success'); loadAdminBanners(); }
                        else toast('خطأ: ' + d.message, 'error');
                    } catch (err) {
                        toast('خطأ في الاتصال', 'error');
                    }
                });
            }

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




            function renderViolationsTable() {
        const container = document.getElementById('violations-list');
        if (!container) return;

        container.innerHTML = `
            <div class="table-header">
                <div>
                    <h3>🚨 محاولات الاختراق والتسجيل المرصودة</h3>
                    <p>${_violations.length} محاولة مرصودة ومسجلة في حسابات الطلاب</p>
                </div>
                <button class="topbar-btn" onclick="clearAllViolations()" style="border-color: rgba(230,57,70,0.4); color: var(--accent2);">
                    <i class="ti ti-trash"></i> مسح السجل بالكامل
                </button>
            </div>
        `;

        if (_violations.length === 0) {
            container.innerHTML += `
                <div class="empty-state">
                    <i class="ti ti-shield-check" style="color: var(--green);"></i>
                    <p>سجل الاختراقات نظيف. لا توجد محاولات تلاعب حالياً بالمنصة.</p>
                </div>`;
            return;
        }

        let tableHTML = `
            <div class="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>الطالب (الاسم والهاتف)</th>
                            <th>المحاضرة المستهدفة</th>
                            <th>نوع الاختراق / الأداة</th>
                            <th>التوقيت</th>
                            <th>حجم الشاشة</th>
                            <th>الإجراءات السريعة</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        _violations.forEach(v => {
            const dateStr = new Date(v.timestamp).toLocaleString('ar-EG');
            tableHTML += `
                <tr>
                    <td>
                        <strong style="color: var(--txt);">${v.studentName || 'طالب مجهول'}</strong>
                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${v.studentPhone || '—'}</div>
                    </td>
                    <td style="font-weight: 700; color: var(--txt);">${v.videoTitle || '—'}</td>
                    <td>
                        <span class="badge badge-red" style="font-size: 11px; font-weight: 800; padding: 4px 10px;">
                            ${v.reason || 'محاولة تصوير'}
                        </span>
                    </td>
                    <td style="font-size: 12px; color: var(--txt2);">${dateStr}</td>
                    <td style="font-size: 12px; font-family: monospace; color: var(--txt3);">${v.screenSize || '—'}</td>
                    <td>
                        <button onclick="unlockStudentVideo('${v.studentPhone}', '${v.videoId}', this)" class="topbar-btn" style="background: rgba(44,167,114,0.12); color: var(--green); border-color: rgba(44,167,114,0.3); font-weight: 700; padding: 6px 14px; font-size: 12px; font-family: inherit;">
                            🔓 إلغاء الحظر وتفعيل الفيديو
                        </button>
                    </td>
                </tr>
            `;
        });

        tableHTML += `
                    </tbody>
                </table>
            </div>
        `;

        container.innerHTML += tableHTML;
    }

    async function unlockStudentVideo(studentPhone, videoId, btnElement) {
        if (!confirm('تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟')) return;

        if (btnElement) {
            btnElement.disabled = true;
            btnElement.textContent = 'جاري الفتح...';
        }

        try {
            const res = await fetch(`${API}/api/security/unlock`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentPhone, videoId })
            });
            const data = await res.json();
            if (data.success) {
                toast('✅ تم إلغاء حظر المحاضرة بنجاح وإعادة تفعيلها للطالب!', 'success');
                loadAll(); 
            } else {
                toast('❌ خطأ: ' + (data.message || 'فشل إلغاء الحظر'), 'error');
                if (btnElement) {
                    btnElement.disabled = false;
                    btnElement.textContent = '🔓 إلغاء الحظر وتفعيل الفيديو';
                }
            }
        } catch (err) {
            toast('❌ خطأ في الاتصال بالخادم لإجراء فك الحظر الإداري', 'error');
            if (btnElement) {
                btnElement.disabled = false;
                btnElement.textContent = '🔓 إلغاء الحظر وتفعيل الفيديو';
            }
        }
    }

    async function clearAllViolations() {
        if (!confirm('تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟')) return;

        try {
            const res = await fetch(`${API}/api/security/reports`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                toast('✅ تم مسح السجل الأمني بنجاح', 'success');
                loadAll();
            }
        } catch (err) {
            console.error(err);
        }
    }

        // ===== ENHANCED ADD VIDEO HELPER FUNCTIONS =====
        let _partCounter = 0;
        window.addModernVideoPart = function() {
            _partCounter++;
            const idx = _partCounter;
            const container = document.getElementById('video-parts-list');
            if (!container) return;
            const card = document.createElement('div');
            card.className = 'video-part-card part-row';
            card.id = `part-row-${idx}`;
            card.innerHTML = `
                <div class="video-part-header">
                    <span class="part-badge"><i class="ti ti-playlist"></i> جزء إضافي #${idx}</span>
                    <button type="button" onclick="document.getElementById('part-row-${idx}').remove(); updateLiveVideoSummary();" style="background:rgba(230,57,70,0.1); border:1px solid rgba(230,57,70,0.25); color:#ff6b6b; border-radius:6px; padding:3px 8px; cursor:pointer; font-size:12px; display:inline-flex; align-items:center; gap:4px;">
                        <i class="ti ti-trash"></i> حذف الجزء
                    </button>
                </div>
                <div class="part-inputs-grid">
                    <input class="part-label" type="text" placeholder="عنوان الجزء (مثال: حل تدريبات الواجب)" style="padding:9px 12px; background:var(--bg2); border:1px solid var(--border2); border-radius:8px; color:var(--txt); font-family:inherit; font-size:0.85rem; outline:none;" />
                    <input class="part-url" type="text" placeholder="رابط الفيديو (YouTube / MP4 / Vimeo) https://..." style="padding:9px 12px; background:var(--bg2); border:1px solid var(--border2); border-radius:8px; color:var(--txt); font-family:inherit; font-size:0.85rem; outline:none;" />
                </div>
            `;
            container.appendChild(card);
            updateLiveVideoSummary();
        };

        // Backward compatibility
        window.addVideoPart = window.addModernVideoPart;

        window.handleCoverFileSelect = function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                const preview = document.getElementById('av-cover-preview');
                const placeholder = document.getElementById('av-dropzone-placeholder');
                const overlay = document.getElementById('av-cover-overlay');
                if (preview) {
                    preview.src = evt.target.result;
                    preview.style.display = 'block';
                }
                if (placeholder) placeholder.style.display = 'none';
                if (overlay) overlay.style.display = 'flex';
            };
            reader.readAsDataURL(file);
        };

        window.removeCoverPreview = function() {
            const input = document.getElementById('av-cover-file-input');
            const preview = document.getElementById('av-cover-preview');
            const placeholder = document.getElementById('av-dropzone-placeholder');
            const overlay = document.getElementById('av-cover-overlay');
            if (input) input.value = '';
            if (preview) {
                preview.src = '';
                preview.style.display = 'none';
            }
            if (placeholder) placeholder.style.display = 'flex';
            if (overlay) overlay.style.display = 'none';
        };

        window.setPricePreset = function(val) {
            const input = document.getElementById('av-price-input');
            if (input) input.value = val;
            document.querySelectorAll('.price-preset-btn').forEach(btn => {
                btn.classList.remove('active');
                const matches = val === ''
                    ? btn.textContent.includes('مجاني بدون كود')
                    : val === '0'
                        ? btn.textContent.includes('مجاني بكود')
                        : btn.textContent.includes(val);
                if (matches) {
                    btn.classList.add('active');
                }
            });
            updateLiveVideoSummary();
        };

        window.selectGradesGroup = function(group) {
            const checkboxes = document.querySelectorAll('input[name="video-grades-check"]');
            checkboxes.forEach(cb => {
                const label = cb.closest('label');
                const g = label?.getAttribute('data-group');
                if (group === 'all') {
                    cb.checked = true;
                } else if (group === 'none') {
                    cb.checked = false;
                } else if (group === 'prep') {
                    cb.checked = (g === 'prep');
                } else if (group === 'sec') {
                    cb.checked = (g === 'sec');
                }
                label?.classList.toggle('checked', cb.checked);
            });
            updateLiveVideoSummary();
        };

        window.updateLiveVideoSummary = function() {
            const teacherSelect = document.getElementById('av-teacher-select');
            const teacherText = teacherSelect && teacherSelect.selectedIndex > 0 ? teacherSelect.options[teacherSelect.selectedIndex].text : 'غير محدد';
            const teacherSummary = document.getElementById('summary-teacher');
            if (teacherSummary) teacherSummary.textContent = teacherText.split('-')[0].trim();

            const priceInput = document.getElementById('av-price-input');
            const priceVal = priceInput?.value;
            const priceSummary = document.getElementById('summary-price');
            if (priceSummary) {
                if (priceVal === '' || priceVal === null) priceSummary.textContent = 'مجاني';
                else if (priceVal === '0') priceSummary.textContent = 'مجاني بكود (0 ج)';
                else priceSummary.textContent = priceVal + ' جنيه';
            }

            const audienceType = document.getElementById('av-audience-type')?.value || 'school';
            const checkedGrades = audienceType === 'university' || audienceType === 'professional'
                ? 0
                    : document.querySelectorAll('input[name="video-grades-check"]:checked').length;
            const gradesSummary = document.getElementById('summary-grades');
            if (gradesSummary) gradesSummary.textContent = audienceType === 'university'
                ? 'طالب جامعي'
                : audienceType === 'professional' ? 'شركة · طلاب جامعيون' : checkedGrades + ' صفوف';
        };

        window.resetModernVideoForm = function() {
            removeCoverPreview();
            const partsList = document.getElementById('video-parts-list');
            if (partsList) partsList.innerHTML = '';
            _partCounter = 0;
            selectGradesGroup('none');
            applySelectedTeacherAudience('av', document.getElementById('av-teacher-select'));
            onAddVideoCourseChange(document.getElementById('add-video-course-select'));
            setTimeout(updateLiveVideoSummary, 50);
        };

            let _activeWatchersList = []; // مصفوفة لحفظ المشاهدين الحاليين وتصفيتهم وتصديرهم

        // عرض الأسئلة لفيديو معين في نافذة منبثقة
        window.viewQuestionsForVideo = function (videoId, videoTitle) {
            currentQuestionVideoId = videoId;
            const titleEl = document.getElementById('question-video-title');
            if (titleEl) titleEl.textContent = videoTitle || '';
            document.getElementById('videoQuestionsModal').classList.add('open');
            fetchVideoQuestions(videoId);
        };

        window.closeVideoQuestionsModal = function () {
            document.getElementById('videoQuestionsModal').classList.remove('open');
            currentQuestionVideoId = null;
        };

        // فتح نافذة الطلاب المشتركين والمشاهدين للمحاضرة
        window.openWatchersModal = function (id, videoTitle) {
            document.getElementById('watcher-video-title').textContent = videoTitle;
            document.getElementById('watcher-search-input').value = '';
            
            const tbody = document.getElementById('video-watchers-table');
            tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--txt3);">جاري جلب المشاهدين من قاعدة البيانات...</td></tr>';
            
            document.getElementById('videoWatchersModal').classList.add('open');

            fetch(`${API}/api/videos/${id}/watchers`)
                .then(r => r.json())
                .then(d => {
                    if (d.success) {
                        _activeWatchersList = d.watchers || [];
                        filterWatchersTable(); // رندرة وتصفية الجدول
                    } else {
                        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--accent2); padding: 20px;">خطأ: ${d.message}</td></tr>`;
                    }
                })
                .catch(() => {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--accent2); padding: 20px;">خطأ في الاتصال بالمنصة</td></tr>';
                });
        };

        window.closeWatchersModal = function () {
            document.getElementById('videoWatchersModal').classList.remove('open');
        };

        // تصفية وعرض جدول المشاهدين بناءً على مربع البحث الفوري
        window.filterWatchersTable = function () {
            const query = document.getElementById('watcher-search-input').value.toLowerCase().trim();
            const tbody = document.getElementById('video-watchers-table');
            
            let filtered = [..._activeWatchersList];
            if (query) {
                filtered = filtered.filter(w => 
                    (w.name || '').toLowerCase().includes(query) || 
                    (w.phone || '').includes(query)
                );
            }

            if (filtered.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--txt3);">لا توجد نتائج مطابقة لبحثك</td></tr>';
                return;
            }

            tbody.innerHTML = filtered.map(w => `
                <tr>
                    <td style="font-weight:700; color:var(--accent); padding:10px;">${w.name || `${w.firstName || ''} ${w.lastName || ''}`.trim() || '—'}</td>
                    <td style="direction:ltr; padding:10px;">${w.phone || '—'}</td>
                    <td style="padding:10px;"><span class="badge badge-blue" style="font-size:10px;">${(w.grade || '—').replace('الصف ', '')}</span></td>
                    <td style="padding:10px;">${w.governorate || '—'}</td>
                </tr>
            `).join('');
        };

        // ============================================================
        //  COURSE MANAGEMENT  – إدارة الكورسات
        // ============================================================

        let _allAdminCourses = [];

        // --- Populate teacher selects for the Add Course form ---
        function populateCourseTeacherSelects(teachers) {
            const selects = ['ac-teacher-select', 'courses-filter-teacher', 'edit-course-teacher-select'];
            selects.forEach(id => {
                const el = document.getElementById(id);
                if (!el) return;
                const isFilter = id === 'courses-filter-teacher';
                const current = el.value;
                el.innerHTML = isFilter
                    ? '<option value="">كل المعلمين</option>'
                    : '<option value="">-- اختر معلماً --</option>';
                (teachers || []).forEach(t => {
                    const opt = document.createElement('option');
                    opt.value = t._id;
                    const kind = t.providerType === 'professor' ? 'محاضر جامعي' : t.providerType === 'company' ? 'شركة' : 'مدرس مدارس';
                    opt.textContent = isFilter
                        ? `${t.name} — ${kind}`
                        : `${t.name} — ${kind}${t.subjectAr ? ` · ${t.subjectAr}` : ''}`;
                    opt.dataset.providerType = t.providerType || 'teacher';
                    opt.dataset.organization = t.organization || '';
                    opt.dataset.specialty = t.subjectAr || '';
                    el.appendChild(opt);
                });
                if (current) el.value = current;
            });
            filterTeacherOptionsForAudience('ac');
            const courseTeacher = document.getElementById('ac-teacher-select');
            if (courseTeacher && !courseTeacher.value) onAdminCourseTeacherChange(courseTeacher);
        }

        // --- Preview course cover image before upload ---
        window.previewCourseImage = function (input) {
            const preview = document.getElementById('ac-image-preview');
            const img     = document.getElementById('ac-preview-img');
            if (input.files && input.files[0]) {
                img.src = URL.createObjectURL(input.files[0]);
                preview.style.display = 'block';
            }
        };

        // --- Add a new course ---
        window.handleAdminAddCourse = async function (e) {
            e.preventDefault();
            const form = e.target;
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="ti ti-loader ti-spin"></i> جاري الإضافة...';

            const audienceType = document.getElementById('ac-audience-type')?.value || '';
            let grades = [...form.querySelectorAll('input[name="grades"]:checked')].map(c => c.value);
            if (!audienceType) {
                toast('يرجى اختيار نوع المحتوى المستهدف أولاً', 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="ti ti-plus"></i> إضافة الكورس';
                return;
            }
            if (audienceType !== 'school') grades = [];
            if (audienceType === 'school' && grades.length === 0) {
                toast('يرجى اختيار صف دراسي واحد على الأقل', 'error');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="ti ti-plus"></i> إضافة الكورس';
                return;
            }

            const fd = new FormData(form);
            fd.delete('grades');
            grades.forEach(g => fd.append('grades[]', g));
            fd.set('audienceType', audienceType);
            fd.set('university', '');
            fd.delete('companyUniversity');
            const teacherOption = document.getElementById('ac-teacher-select')?.selectedOptions?.[0];
            fd.set('providerType', teacherOption?.dataset?.providerType || 'teacher');
            fd.set('hidden', document.getElementById('ac-hidden').checked ? '1' : '0');

            try {
                const res = await fetch(`${API}/api/courses`, { method: 'POST', body: fd });
                const data = await res.json();
                if (data.success || data._id || data.id) {
                    toast('✅ تمت إضافة الكورس بنجاح!', 'success');
                    form.reset();
                    document.getElementById('ac-image-preview').style.display = 'none';
                    form.querySelectorAll('input[name="grades"]').forEach(c => {
                        c.checked = false;
                        c.closest('.grade-pill')?.classList.remove('checked');
                    });
                    document.getElementById('ac-hidden').checked = false;
                    onAdminCourseTeacherChange(document.getElementById('ac-teacher-select'));
                    // Refresh badge count
                    loadAdminCourses(true);
                } else {
                    toast(data.message || 'حدث خطأ أثناء إضافة الكورس', 'error');
                }
            } catch (err) {
                console.error(err);
                toast('تعذّر الاتصال بالخادم', 'error');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="ti ti-plus"></i> إضافة الكورس';
            }
        };

        // --- Load all courses for manage-courses table ---
        window.loadAdminCourses = async function (silent = false) {
            if (!silent) {
                document.getElementById('manage-courses-table-body').innerHTML =
                    '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--txt3);"><i class="ti ti-loader ti-spin" style="font-size:1.5rem;"></i></td></tr>';
                document.getElementById('manage-courses-count-label').textContent = 'جاري التحميل...';
            }
            try {
                const res  = await fetch(`${API}/api/courses`);
                const data = await res.json();
                _allAdminCourses = Array.isArray(data) ? data : (data.courses || data.data || []);
                renderAdminCoursesTable(_allAdminCourses);
                const badge = document.getElementById('nav-courses-count');
                if (badge) badge.textContent = _allAdminCourses.length;
                document.getElementById('manage-courses-count-label').textContent =
                    `إجمالي الكورسات: ${_allAdminCourses.length}`;
                // Populate filter
                const teacherFilter = document.getElementById('courses-filter-teacher');
                const seenIds = new Set();
                teacherFilter.innerHTML = '<option value="">كل المعلمين</option>';
                _allAdminCourses.forEach(c => {
                    const tId = c.teacherId || c.teacher?._id || '';
                    const tName = c.teacherName || c.teacher?.name || '';
                    if (tId && !seenIds.has(tId)) {
                        seenIds.add(tId);
                        teacherFilter.innerHTML += `<option value="${tId}">${tName}</option>`;
                    }
                });
            } catch (err) {
                console.error(err);
                document.getElementById('manage-courses-table-body').innerHTML =
                    '<tr><td colspan="7" style="text-align:center;padding:40px;color:#e74c3c;">تعذّر تحميل الكورسات</td></tr>';
            }
        };

        let _activeCourseEditId = null;
        let _currentCourseVideos = [];

        function renderAdminCoursesTable(courses) {
            const tbody = document.getElementById('manage-courses-table-body');
            if (!courses || courses.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--txt3);">لا توجد كورسات بعد</td></tr>';
                return;
            }
            tbody.innerHTML = courses.map(c => {
                const isOpenCourse = c.isFreeOpen === true || c.price == null || (Number(c.price) === 0 && c.requiresCode !== true);
                const price     = isOpenCourse
                    ? '<span style="color:var(--teal)">مجاني ومفتوح للفئة المستهدفة</span>'
                    : (Number(c.price) === 0 ? '<span style="color:var(--gold)">مجاني بكود</span>' : `<strong>${c.price}</strong> ج`);
                const hidden    = c.hidden || c.isHidden;
                const vidCount  = c.videoCount || (c.videoIds || c.videos || []).length;
                const grades    = c.audienceType === 'university'
                    ? `جامعة: ${c.university || '—'}`
                    : c.audienceType === 'professional'
                        ? `شركة: ${c.organization || '—'}${c.university ? ` · ${c.university}` : ''}${c.specialty ? ` · ${c.specialty}` : ''}`
                        : (c.grades || []).map(g => g.replace('الصف ', '')).join('، ') || '-';
                const tName     = c.teacherName || c.teacher?.name || '-';
                const imgSrc    = c.image || c.thumbnail || c.imageUrl || (c.imagePath ? resolveImg(c.imagePath) : '');
                const statusBadge = hidden
                    ? '<span class="badge" style="background:rgba(230,57,70,0.15);color:#e63946;font-size:10px;">مخفي</span>'
                    : '<span class="badge badge-teal" style="font-size:10px;">ظاهر</span>';
                return `
                    <tr style="cursor:pointer;" onclick="openEditCourseModal('${c._id}', 'videos')">
                        <td style="display:flex;align-items:center;gap:12px;padding:12px;">
                            ${imgSrc
                                ? `<img src="${imgSrc}" alt="" style="width:48px;height:36px;object-fit:cover;border-radius:6px;flex-shrink:0;">`
                                : `<div style="width:48px;height:36px;border-radius:6px;background:var(--bg3);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="ti ti-books" style="color:var(--txt3);"></i></div>`}
                            <span style="font-weight:700;color:var(--txt);">${c.title || c.name || '-'}</span>
                        </td>
                        <td>${tName}</td>
                        <td>${price}</td>
                        <td>
                            <button onclick="event.stopPropagation(); openEditCourseModal('${c._id}', 'videos')"
                                style="background:rgba(26,107,219,0.12);border:1px solid rgba(26,107,219,0.25);color:#1a6bdb;padding:4px 12px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:700;">
                                <i class="ti ti-video"></i> ${vidCount} فيديو
                            </button>
                        </td>
                        <td style="font-size:12px;color:var(--txt2);">${grades}</td>
                        <td>${statusBadge}</td>
                        <td style="white-space:nowrap;" onclick="event.stopPropagation()">
                            <button onclick="openEditCourseModal('${c._id}', 'videos')"
                                style="background:rgba(0,184,148,0.12);border:1px solid rgba(0,184,148,0.25);color:var(--teal);padding:5px 12px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:700;margin-left:6px;">
                                <i class="ti ti-edit"></i> تعديل وفيديوهات
                            </button>
                            <button onclick="toggleCourseVisibility('${c._id}',${!hidden})"
                                style="background:rgba(243,156,18,0.12);border:1px solid rgba(243,156,18,0.25);color:var(--gold);padding:5px 12px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;margin-left:6px;">
                                <i class="ti ti-eye${hidden ? '' : '-off'}"></i> ${hidden ? 'إظهار' : 'إخفاء'}
                            </button>
                            <button onclick="confirmDeleteCourse('${c._id}','${(c.title||c.name||'').replace(/'/g,"\\'")}')"
                                style="background:rgba(230,57,70,0.1);border:1px solid rgba(230,57,70,0.2);color:#e63946;padding:5px 12px;border-radius:6px;cursor:pointer;font-family:inherit;font-size:12px;font-weight:600;">
                                <i class="ti ti-trash"></i>
                            </button>
                        </td>
                    </tr>`;
            }).join('');
        }

        window.filterAdminCourses = function (val) {
            if (typeof val === 'undefined') val = document.getElementById('courses-search-input')?.value || '';
            const teacherFilter = document.getElementById('courses-filter-teacher')?.value || '';
            const q = val.toLowerCase();
            const filtered = _allAdminCourses.filter(c => {
                const title = (c.title || c.name || '').toLowerCase();
                const tId   = c.teacherId || c.teacher?._id || '';
                const matchText    = !q || title.includes(q);
                const matchTeacher = !teacherFilter || tId === teacherFilter;
                return matchText && matchTeacher;
            });
            renderAdminCoursesTable(filtered);
        };

        // Switch tabs inside the Course Editor Modal
        window.switchCourseModalTab = function (tabName) {
            const tabVideos = document.getElementById('course-tab-content-videos');
            const tabDetails = document.getElementById('course-tab-content-details');
            const btnVideos = document.getElementById('course-tab-btn-videos');
            const btnDetails = document.getElementById('course-tab-btn-details');

            if (tabName === 'videos') {
                if (tabVideos) tabVideos.style.display = 'block';
                if (tabDetails) tabDetails.style.display = 'none';
                if (btnVideos) {
                    btnVideos.style.background = 'rgba(46,196,182,0.15)';
                    btnVideos.style.color = 'var(--teal)';
                    btnVideos.style.borderColor = 'rgba(46,196,182,0.3)';
                }
                if (btnDetails) {
                    btnDetails.style.background = 'transparent';
                    btnDetails.style.color = 'var(--txt2)';
                    btnDetails.style.borderColor = 'transparent';
                }
            } else {
                if (tabVideos) tabVideos.style.display = 'none';
                if (tabDetails) tabDetails.style.display = 'block';
                if (btnDetails) {
                    btnDetails.style.background = 'rgba(46,196,182,0.15)';
                    btnDetails.style.color = 'var(--teal)';
                    btnDetails.style.borderColor = 'rgba(46,196,182,0.3)';
                }
                if (btnVideos) {
                    btnVideos.style.background = 'transparent';
                    btnVideos.style.color = 'var(--txt2)';
                    btnVideos.style.borderColor = 'transparent';
                }
            }
        };

        // --- Open unified edit course & videos modal ---
        window.openEditCourseModal = async function (courseId, defaultTab = 'videos') {
            try {
                let course = (_allAdminCourses || []).find(c => c && (c._id == courseId || c.id == courseId || String(c._id) === String(courseId)));
                if (!course) {
                    try {
                        const res = await fetch(`${API}/api/courses/${courseId}?includeHidden=true`);
                        const d = await res.json();
                        course = d.course || d;
                    } catch (e) {
                        console.error('Course fetch fallback error:', e);
                    }
                }
                if (!course) {
                    course = { _id: courseId, title: 'كورس', price: null, isFreeOpen: true };
                }
                _activeCourseEditId = course._id || courseId;

                // Fill details safely
                const idEl = document.getElementById('edit-course-id');
                if (idEl) idEl.value = course._id || courseId;
                const titleEl = document.getElementById('edit-course-title');
                if (titleEl) titleEl.value = course.title || course.name || '';
                const headerTitle = document.getElementById('edit-course-modal-title-header');
                if (headerTitle) headerTitle.textContent = course.title || course.name || '';
                const priceEl = document.getElementById('edit-course-price');
                if (priceEl) priceEl.value = course.isFreeOpen ? '' : (course.price ?? '');
                const descEl = document.getElementById('edit-course-desc');
                if (descEl) descEl.value = course.description || '';
                const hiddenEl = document.getElementById('edit-course-hidden');
                if (hiddenEl) hiddenEl.checked = !!(course.hidden || course.isHidden);

                // Populate teacher select
                const tSel = document.getElementById('edit-course-teacher-select');
                if (tSel) {
                    if (Array.isArray(_teachers) && _teachers.length > 0 && tSel.children.length <= 1) {
                        tSel.innerHTML = '<option value="">-- اختر معلماً --</option>' +
                            _teachers.map(t => `<option value="${t._id || t.id}">${t.name}</option>`).join('');
                    }
                    const tId = course.teacherId || course.teacher?._id || '';
                    if (tId) tSel.value = tId;
                }

                // Show modal robustly (both open and active classes + inline style)
                const modal = document.getElementById('editCourseModal');
                if (modal) {
                    modal.classList.add('open');
                    modal.classList.add('active');
                    modal.style.setProperty('display', 'flex', 'important');
                }
                document.body.style.overflow = 'hidden';

                // Switch to requested tab (default is videos tab)
                switchCourseModalTab(defaultTab);

                // Load videos in this course
                await loadCourseVideosInModal(courseId);

                // Populate available platform videos to link
                populateAvailableVideosForCourse(courseId);
            } catch (err) {
                console.error('Error opening course modal:', err);
                toast('حدث خطأ أثناء فتح استوديو الكورس: ' + err.message, 'error');
            }
        };

        window.openCourseVideosPanel = function (courseId) {
            openEditCourseModal(courseId, 'videos');
        };

        window.closeEditCourseModal = function () {
            const modal = document.getElementById('editCourseModal');
            if (modal) {
                modal.classList.remove('open');
                modal.classList.remove('active');
                modal.style.setProperty('display', 'none', 'important');
            }
            document.body.style.overflow = '';
        };

        // Load and render videos inside the course modal
        window.loadCourseVideosInModal = async function (courseId) {
            const container = document.getElementById('edit-course-videos-container');
            if (!container) return;
            container.innerHTML = '<div style="text-align:center;padding:35px;color:var(--txt3);"><i class="ti ti-loader ti-spin" style="font-size:2rem;display:block;margin-bottom:8px;"></i>جاري جلب فيديوهات الكورس...</div>';
            try {
                const res  = await fetch(`${API}/api/courses/${courseId}/videos`);
                const data = await res.json();
                const videos = Array.isArray(data) ? data : (data.videos || data.data || []);
                _currentCourseVideos = videos;
                const badge = document.getElementById('edit-course-videos-badge');
                if (badge) badge.textContent = videos.length;
                renderCourseVideosInModal(courseId, videos);
            } catch (err) {
                console.error(err);
                container.innerHTML = '<div style="text-align:center;padding:35px;color:#e74c3c;">تعذّر تحميل الفيديوهات</div>';
            }
        };

        function renderCourseVideosInModal(courseId, videos) {
            const container = document.getElementById('edit-course-videos-container');
            if (!container) return;
            if (!videos || videos.length === 0) {
                container.innerHTML = `
                    <div style="text-align:center;padding:35px;color:var(--txt3);background:var(--bg2);border:1px dashed var(--border2);border-radius:10px;">
                        <i class="ti ti-video-off" style="font-size:2.2rem;display:block;margin-bottom:8px;color:var(--txt3);"></i>
                        <h4 style="color:var(--txt);margin-bottom:4px;">لا توجد محاضرات في هذا الكورس بعد</h4>
                        <p style="font-size:12px;margin:0;">اختر محاضرة من القائمة أعلاه واضغط "ضم للكورس" لإضافتها فوراً.</p>
                    </div>`;
                return;
            }

            container.innerHTML = `
                <table style="width:100%; border-collapse:separate; border-spacing:0 8px;">
                    <thead>
                        <tr style="color:var(--txt3); font-size:11px;">
                            <th style="padding:8px 12px; text-align:right;">#</th>
                            <th style="padding:8px 12px; text-align:right;">المحاضرة</th>
                            <th style="padding:8px 12px; text-align:right;">السعر</th>
                            <th style="padding:8px 12px; text-align:right;">الامتحان والمرفقات</th>
                            <th style="padding:8px 12px; text-align:right;">الحالة</th>
                            <th style="padding:8px 12px; text-align:right;">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${videos.map((v, i) => {
                            const hidden = v.hidden || v.isHidden;
                            const imgSrc = v.imagePath ? resolveImg(v.imagePath) : 'imges/st.jpg';
                            const priceText = v.price != null ? `${v.price} ج` : '<span style="color:var(--teal); font-weight:700;">مجاني لمشتركي الكورس</span>';
                            
                            const hasReqExam = !!v.requiredExamId;
                            const bookletCount = (v.bookletFiles && Array.isArray(v.bookletFiles)) ? v.bookletFiles.length : 0;
                            const homeworkCount = (v.homeworkFiles && Array.isArray(v.homeworkFiles)) ? v.homeworkFiles.length : 0;

                            const badgesHtml = `
                                ${hasReqExam ? '<span style="background:rgba(245,158,11,0.15);color:#f59e0b;padding:2px 6px;border-radius:4px;font-size:10px;display:inline-flex;align-items:center;gap:3px;"><i class="ti ti-lock"></i> امتحان قبلي</span> ' : ''}
                                ${(bookletCount + homeworkCount > 0) ? `<span style="background:rgba(67,97,238,0.12);color:var(--blue);padding:2px 6px;border-radius:4px;font-size:10px;display:inline-flex;align-items:center;gap:3px;"><i class="ti ti-paperclip"></i> ${bookletCount + homeworkCount} ملفات</span>` : ''}
                            `;

                            return `
                            <tr style="background:var(--bg2); border-radius:8px;">
                                <td style="padding:10px 12px; color:var(--txt3); font-size:12px; font-weight:700;">${i + 1}</td>
                                <td style="padding:10px 12px;">
                                    <div style="display:flex; align-items:center; gap:10px;">
                                        <img src="${imgSrc}" style="width:44px; height:32px; object-fit:cover; border-radius:6px; flex-shrink:0;" onerror="this.onerror=null;this.src='imges/st.jpg'">
                                        <span style="font-weight:700; color:var(--txt); font-size:13px;">${v.title || '-'}</span>
                                    </div>
                                </td>
                                <td style="padding:10px 12px; font-size:12px;">${priceText}</td>
                                <td style="padding:10px 12px;">${badgesHtml || '<span style="color:var(--txt3); font-size:11px;">—</span>'}</td>
                                <td style="padding:10px 12px;">
                                    ${hidden
                                        ? '<span style="font-size:10px;background:rgba(230,57,70,0.15);color:#e63946;padding:3px 8px;border-radius:8px;font-weight:700;">مخفي</span>'
                                        : '<span style="font-size:10px;background:rgba(0,184,148,0.15);color:var(--teal);padding:3px 8px;border-radius:8px;font-weight:700;">ظاهر</span>'}
                                </td>
                                <td style="padding:10px 12px; white-space:nowrap;">
                                    <button type="button" onclick="toggleCourseVideoVisibility('${v._id}','${courseId}',${!hidden})"
                                        style="background:rgba(243,156,18,0.12);border:1px solid rgba(243,156,18,0.2);color:var(--gold);padding:4px 10px;border-radius:6px;cursor:pointer;font-size:11px;font-family:inherit;font-weight:700;margin-left:4px;">
                                        <i class="ti ti-eye${hidden ? '' : '-off'}"></i> ${hidden ? 'إظهار' : 'إخفاء'}
                                    </button>
                                    <button type="button" onclick="removeVideoFromCourse('${v._id}','${courseId}')"
                                        style="background:rgba(230,57,70,0.1);border:1px solid rgba(230,57,70,0.2);color:#e63946;padding:4px 10px;border-radius:6px;cursor:pointer;font-size:11px;font-family:inherit;font-weight:700;">
                                        <i class="ti ti-unlink"></i> فصل
                                    </button>
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>`;
        }

        // Populate available videos dropdown for linking to this course
        window.populateAvailableVideosForCourse = function (courseId) {
            const select = document.getElementById('link-video-to-course-select');
            if (!select) return;
            select.innerHTML = '<option value="">-- اختر محاضرة لضمها لهذا الكورس --</option>';

            const courseVideoIds = new Set((_currentCourseVideos || []).map(v => String(v._id)));
            const available = (_videos || []).filter(v => !courseVideoIds.has(String(v._id)) && String(v.courseId) !== String(courseId));

            if (available.length === 0) {
                select.innerHTML = '<option value="">-- جميع المحاضرات مرتبطة بالفعل بهذا الكورس --</option>';
                return;
            }

            available.forEach(v => {
                select.innerHTML += `<option value="${v._id}">${v.title} (${v.price != null ? v.price + ' ج' : 'مجاني'})</option>`;
            });
        };

        // Link video to course
        window.handleLinkVideoToCourse = async function () {
            const select = document.getElementById('link-video-to-course-select');
            const videoId = select?.value;
            if (!videoId) {
                toast('يرجى اختيار محاضرة لضمها للكورس', 'warning');
                return;
            }
            try {
                const res = await fetch(`${API}/api/videos/${videoId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ courseId: _activeCourseEditId })
                });
                const d = await res.json();
                if (d.success || d._id || d.video) {
                    toast('تم ضم المحاضرة للكورس بنجاح ✅', 'success');
                    await loadCourseVideosInModal(_activeCourseEditId);
                    populateAvailableVideosForCourse(_activeCourseEditId);
                    loadAdminCourses(true);
                } else {
                    toast(d.message || 'فشل ضم المحاضرة للكورس', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            }
        };

        // Toggle visibility of a video inside course modal
        window.toggleCourseVideoVisibility = async function (videoId, courseId, newHidden) {
            try {
                const res = await fetch(`${API}/api/videos/${videoId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ hidden: newHidden })
                });
                const data = await res.json();
                if (data.success || data._id || data.video) {
                    toast(newHidden ? 'تم إخفاء الفيديو' : 'تم إظهار الفيديو', 'success');
                    await loadCourseVideosInModal(courseId);
                } else {
                    toast(data.message || 'فشل تغيير حالة الفيديو', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            }
        };

        // Remove video from course
        window.removeVideoFromCourse = async function (videoId, courseId) {
            if (!confirm('هل تريد فصل هذه المحاضرة عن الكورس؟ (لن يتم حذفها، ستظل متوفرة في قسم الفيديوهات)')) return;
            try {
                const res = await fetch(`${API}/api/videos/${videoId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ courseId: '' })
                });
                const data = await res.json();
                if (data.success || data._id || data.video) {
                    toast('تم فصل المحاضرة عن الكورس بنجاح', 'success');
                    await loadCourseVideosInModal(courseId);
                    populateAvailableVideosForCourse(courseId);
                    loadAdminCourses(true);
                } else {
                    toast(data.message || 'فشل فصل المحاضرة', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            }
        };

        // Save course details
        window.handleSaveEditCourse = async function (e) {
            e.preventDefault();
            const id   = document.getElementById('edit-course-id').value;
            const btn  = e.target.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="ti ti-loader ti-spin"></i> جاري الحفظ...';

            const fd = new FormData();
            fd.append('title',       document.getElementById('edit-course-title').value.trim());
            fd.append('price',       document.getElementById('edit-course-price').value);
            fd.append('teacherId',   document.getElementById('edit-course-teacher-select').value);
            fd.append('description', document.getElementById('edit-course-desc').value.trim());
            fd.append('hidden',      document.getElementById('edit-course-hidden').checked ? '1' : '0');
            const imgFile = document.getElementById('edit-course-image').files[0];
            if (imgFile) fd.append('image', imgFile);

            try {
                const res  = await fetch(`${API}/api/courses/${id}`, { method: 'POST', body: fd });
                const data = await res.json();
                if (data.success || data._id) {
                    toast('✅ تم حفظ بيانات الكورس بنجاح', 'success');
                    const headerTitle = document.getElementById('edit-course-modal-title-header');
                    if (headerTitle) headerTitle.textContent = document.getElementById('edit-course-title').value.trim();
                    loadAdminCourses(true);
                } else {
                    toast(data.message || 'حدث خطأ أثناء الحفظ', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            } finally {
                btn.disabled = false;
                btn.innerHTML = '<i class="ti ti-check"></i> حفظ تعديلات الكورس';
            }
        };

        // --- Toggle course visibility from the table ---
        window.toggleCourseVisibility = async function (courseId, newHidden) {
            try {
                const res = await fetch(`${API}/api/courses/${courseId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ hidden: newHidden })
                });
                const data = await res.json();
                if (data.success || data._id) {
                    toast(newHidden ? 'تم إخفاء الكورس' : 'تم إظهار الكورس', 'success');
                    loadAdminCourses();
                } else {
                    toast(data.message || 'فشل تغيير حالة الكورس', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            }
        };

        // --- Delete course ---
        window.confirmDeleteCourse = function (courseId, courseTitle) {
            if (!confirm(`هل تريد حذف الكورس "${courseTitle}" نهائياً؟\n(لن يتم حذف الفيديوهات، بل سيتم فصلها فقط)`)) return;
            deleteCourse(courseId);
        };

        async function deleteCourse(courseId) {
            try {
                const res  = await fetch(`${API}/api/courses/${courseId}`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success || data.deleted) {
                    toast('✅ تم حذف الكورس بنجاح', 'success');
                    loadAdminCourses();
                } else {
                    toast(data.message || 'فشل حذف الكورس', 'error');
                }
            } catch (err) {
                toast('تعذّر الاتصال بالخادم', 'error');
            }
        }

        // تصدير قائمة الطلاب المشتركين كملف Excel/CSV بضغطة زر
        window.exportWatchersCSV = function () {
            if (_activeWatchersList.length === 0) {
                toast('لا توجد بيانات طلاب لتصديرها لهذه المحاضرة', 'error');
                return;
            }
            const videoTitle = document.getElementById('watcher-video-title').textContent || 'watchers';
            let csv = '\uFEFFاسم الطالب,رقم الهاتف,الصف الدراسي,المحافظة\n';
            _activeWatchersList.forEach(w => {
                csv += `"${w.name || ''}",${w.phone || ''},"${w.grade || ''}","${w.governorate || ''}"\n`;
            });
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `مشتركين_${videoTitle}_${Date.now()}.csv`;
            a.click();
            toast('تم تصدير ملف مشتركين المحاضرة بنجاح! 📥', 'success');
        };
            

        // ===== STUDENT 360° PROFILE MODAL =====

        let _currentStudentId = null;

        window.openStudentFullProfile = function(userId) {
            const user = _users.find(u => u._id === userId);
            if (!user) { toast('الطالب غير موجود في القائمة المحلية', 'error'); return; }
            _currentStudentId = userId;

            // --- Header ---
            const name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
            document.getElementById('sp-avatar').textContent = (user.firstName || '؟')[0].toUpperCase();
            document.getElementById('sp-fullname').textContent = name || '—';
            document.getElementById('sp-username').textContent = user.username ? `@${user.username}` : '—';
            document.getElementById('sp-email').textContent = user.username ? `${user.username}@edgeacademy.edu` : '—';
            document.getElementById('sp-grade-badge').textContent = user.educationType === 'university'
                ? `طالب جامعي${user.university ? ` · ${user.university}` : ''}`
                : (user.grade || '—');
            document.getElementById('sp-section-badge').textContent = user.section || '—';
            document.getElementById('sp-created-at').textContent = user.createdAt ? new Date(user.createdAt).toLocaleDateString('ar-EG') : '—';
            document.getElementById('sp-userid').textContent = userId;

            // --- Overview fields ---
            const phone = user.phone || '—';
            const parentPhone = user.parentPhone || '—';
            document.getElementById('sp-phone').textContent = phone;
            document.getElementById('sp-phone-link').href = `tel:${user.phone || ''}`;
            document.getElementById('sp-parent-phone').textContent = parentPhone;
            document.getElementById('sp-parent-phone-link').href = `tel:${user.parentPhone || ''}`;
            document.getElementById('sp-parent-whatsapp').href = user.parentPhone ? `https://wa.me/2${user.parentPhone.replace(/^0/,'')}` : '#';
            document.getElementById('sp-national-id').textContent = user.nationalId || '—';
            document.getElementById('sp-gov').textContent = user.governorate || '—';
            document.getElementById('sp-birthdate').textContent = user.birthDate ? new Date(user.birthDate).toLocaleDateString('ar-EG') : '—';
            document.getElementById('sp-lang').textContent = user.secondLanguage || '—';
            document.getElementById('sp-last-active').textContent = user.lastActive ? new Date(user.lastActive).toLocaleString('ar-EG') : '—';
            document.getElementById('sp-followed-count').textContent = (user.followedTeachers || []).length + ' معلم';

            // --- Stat badges ---
            const subVideos = user.subscribedVideos || [];
            document.getElementById('sp-stat-videos').textContent = subVideos.length;
            document.getElementById('sp-stat-balance').textContent = (user.balance || 0) + ' ج.م';
            document.getElementById('sp-videos-count').textContent = subVideos.length;
            document.getElementById('sp-devices-count').textContent = (user.devices || []).length;

            // Reset exam/attend stats (loaded async)
            document.getElementById('sp-stat-exams').textContent = '…';
            document.getElementById('sp-stat-avg').textContent = '…';
            document.getElementById('sp-stat-attend').textContent = '…';
            document.getElementById('sp-exams-count').textContent = '…';
            document.getElementById('sp-attendance-count').textContent = '…';

            // --- Reset tabs to overview ---
            document.querySelectorAll('.sp-tab-pane').forEach(p => p.style.display = 'none');
            document.getElementById('sp-overview').style.display = '';
            document.querySelectorAll('.sp-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelector('.sp-tab-btn').classList.add('active');

            // --- Render Videos tab eagerly ---
            renderStudentVideosTab(subVideos, user.contentAccessBlocks || []);

            // --- Render Devices tab eagerly ---
            renderStudentDevicesTab(user);

            // --- Load async data ---
            loadStudentExamsData(userId);
            loadStudentAttendanceData(userId);

            // --- Show modal ---
            const modal = document.getElementById('studentProfileAnalyticsModal');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        };

        window.closeStudentProfileModal = function() {
            document.getElementById('studentProfileAnalyticsModal').style.display = 'none';
            document.body.style.overflow = '';
            _currentStudentId = null;
        };

        // Close on backdrop click
        document.getElementById('studentProfileAnalyticsModal').addEventListener('click', function(e) {
            if (e.target === this) closeStudentProfileModal();
        });

        window.switchStudentTab = function(tabId, btn) {
            document.querySelectorAll('.sp-tab-pane').forEach(p => p.style.display = 'none');
            document.querySelectorAll('.sp-tab-btn').forEach(b => b.classList.remove('active'));
            const pane = document.getElementById(tabId);
            if (pane) pane.style.display = '';
            if (btn) btn.classList.add('active');
        };

        window.manageStudentContentAccess = async function() {
            const student = _users.find(user => String(user._id) === String(_currentStudentId));
            if (!student) {
                toast('الطالب غير موجود في القائمة الحالية.', 'error');
                return;
            }

            const courseOptions = (_courses || []).map(course =>
                `<option value="course:${escapeHtml(String(course._id))}">${escapeHtml(course.title || 'كورس بدون اسم')}</option>`
            ).join('');
            const videoOptions = (_videos || []).map(video =>
                `<option value="video:${escapeHtml(String(video._id))}">${escapeHtml(video.title || 'محاضرة بدون اسم')}</option>`
            ).join('');
            if (!courseOptions && !videoOptions) {
                toast('لا يوجد كورس أو محاضرة متاحان للإدارة حالياً.', 'error');
                return;
            }

            const blocks = Array.isArray(student.contentAccessBlocks) ? student.contentAccessBlocks : [];
            const blockLabels = blocks.map(block => {
                const list = block.contentType === 'course' ? _courses : _videos;
                const content = (list || []).find(item => String(item._id) === String(block.contentId));
                const typeLabel = block.contentType === 'course' ? 'كورس' : 'محاضرة';
                return `<li>${typeLabel}: ${escapeHtml(content?.title || 'محتوى غير متاح')} <small>(${escapeHtml(String(block.contentId))})</small></li>`;
            }).join('');
            const result = await Swal.fire({
                title: 'إدارة إتاحة المحتوى',
                html: `
                    <div style="text-align:right;font-family:inherit">
                        <p style="margin:0 0 12px;color:var(--txt2)">اختر كورسًا أو محاضرة، ثم حدّد الإجراء.</p>
                        <label for="student-access-content" style="display:block;margin:10px 0 5px;font-weight:700">المحتوى</label>
                        <select id="student-access-content" class="swal2-select" style="width:100%;margin:0">
                            <option value="">اختر المحتوى</option>
                            ${courseOptions ? `<optgroup label="الكورسات">${courseOptions}</optgroup>` : ''}
                            ${videoOptions ? `<optgroup label="المحاضرات">${videoOptions}</optgroup>` : ''}
                        </select>
                        <label for="student-access-action" style="display:block;margin:14px 0 5px;font-weight:700">الإجراء</label>
                        <select id="student-access-action" class="swal2-select" style="width:100%;margin:0">
                            <option value="block">إيقاف الوصول</option>
                            <option value="unblock">إعادة إتاحة المحتوى</option>
                        </select>
                        <p style="margin:10px 0 0;color:var(--txt3);font-size:.85rem">إيقاف الوصول لا يحذف الاشتراك ولا يخصم أو يعيد أي مبلغ.</p>
                        <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
                            <strong>المحتوى الموقوف حاليًا</strong>
                            ${blockLabels ? `<ul style="margin:8px 0 0;padding-right:20px">${blockLabels}</ul>` : '<p style="margin:7px 0 0;color:var(--txt3)">لا يوجد محتوى موقوف لهذا الطالب.</p>'}
                        </div>
                    </div>`,
                showCancelButton: true,
                confirmButtonText: 'تطبيق',
                cancelButtonText: 'إلغاء',
                preConfirm: () => {
                    const selection = document.getElementById('student-access-content')?.value || '';
                    const action = document.getElementById('student-access-action')?.value;
                    const [contentType, contentId] = selection.split(':');
                    if (!contentId || !['course', 'video'].includes(contentType)) {
                        Swal.showValidationMessage('اختر كورسًا أو محاضرة أولاً.');
                        return false;
                    }
                    return { contentType, contentId, blocked: action === 'block' };
                }
            });
            if (!result.isConfirmed) return;

            try {
                const response = await fetch(`${API}/api/users/${encodeURIComponent(_currentStudentId)}/content-access`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(result.value)
                });
                const data = await response.json();
                if (!response.ok || !data.success) {
                    toast(data.message || 'تعذر تحديث إتاحة المحتوى.', 'error');
                    return;
                }
                student.contentAccessBlocks = data.contentAccessBlocks || [];
                renderStudentVideosTab(student.subscribedVideos || [], student.contentAccessBlocks);
                toast(data.message, 'success');
            } catch (err) {
                console.error('Update student content access failed:', err);
                toast('تعذر الاتصال بالخادم لتحديث إتاحة المحتوى.', 'error');
            }
        };

        function renderStudentVideosTab(subVideoIds, contentAccessBlocks = []) {
            const container = document.getElementById('sp-videos-container');
            if (!subVideoIds || subVideoIds.length === 0) {
                container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--txt3)"><i class="ti ti-video-off" style="font-size:2rem;display:block;margin-bottom:10px"></i>لا توجد فيديوهات مشتركة بعد</div>`;
                return;
            }
            // Match video IDs against _videos array
            const matched = subVideoIds.map(vid => {
                const idStr = typeof vid === 'object' ? (vid.$oid || vid._id || JSON.stringify(vid)) : String(vid);
                return _videos.find(v => String(v._id) === idStr || String(v._id?.$oid) === idStr) || { _id: idStr, title: idStr, subject: '—' };
            });
            const isAccessBlocked = video => contentAccessBlocks.some(block =>
                (block.contentType === 'video' && String(block.contentId) === String(video._id)) ||
                (block.contentType === 'course' && video.courseId && String(block.contentId) === String(video.courseId))
            );
            container.innerHTML = `
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px">
                    ${matched.map(v => `
                        <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
                            <div style="width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#3b82f6,#2563eb);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                                <i class="ti ti-video" style="color:#fff;font-size:1.1rem"></i>
                            </div>
                            <div style="min-width:0">
                                <div style="font-size:13px;font-weight:700;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v.title || 'فيديو غير معروف'}</div>
                                <div style="font-size:11px;color:${isAccessBlocked(v) ? 'var(--danger,#dc2626)' : 'var(--txt3)'};margin-top:2px">${isAccessBlocked(v) ? 'موقوف من الإدارة' : (v.subject || v.grade || '—')}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        async function loadStudentExamsData(userId) {
            const container = document.getElementById('sp-exams-container');
            container.innerHTML = `<div style="text-align:center;padding:30px;color:var(--txt3)"><i class="ti ti-loader" style="font-size:1.5rem;display:block;margin-bottom:8px"></i>جاري تحميل نتائج الامتحانات…</div>`;
            try {
                const res = await fetch(`${API}/api/exams/student/${userId}/results`);
                const data = await res.json();
                const results = data.results || [];
                document.getElementById('sp-stat-exams').textContent = results.length;
                document.getElementById('sp-exams-count').textContent = results.length;
                if (results.length === 0) {
                    document.getElementById('sp-stat-avg').textContent = '0%';
                    container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--txt3)"><i class="ti ti-file-off" style="font-size:2rem;display:block;margin-bottom:10px"></i>لم يجرِ الطالب أي امتحانات بعد</div>`;
                    return;
                }
                // Calculate average
                const scores = results.filter(r => typeof r.score === 'number' && typeof r.total === 'number' && r.total > 0);
                if (scores.length) {
                    const avg = scores.reduce((s, r) => s + (r.score / r.total * 100), 0) / scores.length;
                    document.getElementById('sp-stat-avg').textContent = Math.round(avg) + '%';
                } else {
                    document.getElementById('sp-stat-avg').textContent = '—';
                }
                container.innerHTML = `
                    <div style="display:flex;flex-direction:column;gap:10px">
                        ${results.map(r => {
                            const pct = (r.total > 0) ? Math.round((r.score || 0) / r.total * 100) : 0;
                            const color = pct >= 80 ? '#10b981' : pct >= 50 ? '#f59e0b' : '#ef4444';
                            const dateStr = r.submittedAt ? new Date(r.submittedAt).toLocaleString('ar-EG') : '—';
                            return `
                                <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;display:flex;align-items:center;gap:14px;">
                                    <div style="width:48px;height:48px;border-radius:10px;background:${color}22;border:2px solid ${color};display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:800;color:${color};flex-shrink:0">${pct}%</div>
                                    <div style="flex:1;min-width:0">
                                        <div style="font-size:13px;font-weight:700;color:var(--txt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r.examTitle || r.examId || 'امتحان'}</div>
                                        <div style="font-size:11px;color:var(--txt3);margin-top:3px">${r.score || 0} / ${r.total || 0} درجة &nbsp;·&nbsp; ${dateStr}</div>
                                    </div>
                                    <div style="font-size:1.2rem;font-weight:900;color:${color};flex-shrink:0">${r.score || 0}<span style="font-size:0.65rem;color:var(--txt3)">/${r.total || 0}</span></div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } catch(e) {
                document.getElementById('sp-stat-exams').textContent = '!';
                document.getElementById('sp-stat-avg').textContent = '!';
                container.innerHTML = `<div style="text-align:center;padding:30px;color:#ef4444">فشل تحميل نتائج الامتحانات</div>`;
            }
        }

        async function loadStudentAttendanceData(userId) {
            const container = document.getElementById('sp-attendance-container');
            container.innerHTML = `<div style="text-align:center;padding:30px;color:var(--txt3)"><i class="ti ti-loader" style="font-size:1.5rem;display:block;margin-bottom:8px"></i>جاري تحميل سجل الحضور…</div>`;
            try {
                const res = await fetch(`${API}/api/users/${userId}/attendance`);
                const data = await res.json();
                const records = data.attendance || [];
                document.getElementById('sp-stat-attend').textContent = records.length;
                document.getElementById('sp-attendance-count').textContent = records.length;
                if (records.length === 0) {
                    container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--txt3)"><i class="ti ti-qrcode-off" style="font-size:2rem;display:block;margin-bottom:10px"></i>لا توجد سجلات حضور في السنتر بعد</div>`;
                    return;
                }
                container.innerHTML = `
                    <div style="display:flex;flex-direction:column;gap:8px">
                        ${records.map((rec, i) => {
                            const dateStr = rec.scannedAt || rec.timestamp || rec.date || rec.createdAt;
                            const formattedDate = dateStr ? new Date(dateStr).toLocaleString('ar-EG') : '—';
                            const center = rec.center || 'سنتر غير محدد';
                            const lesson = rec.lesson || rec.videoTitle || '';
                            return `
                                <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:12px 16px;display:flex;align-items:center;gap:12px">
                                    <div style="width:34px;height:34px;border-radius:8px;background:#8b5cf622;border:1px solid #8b5cf6;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:0.85rem;font-weight:700;color:#8b5cf6">${i + 1}</div>
                                    <div style="flex:1">
                                        <div style="font-size:13px;font-weight:600;color:var(--txt)">${formattedDate}</div>
                                        <div style="font-size:11px;color:var(--teal);margin-top:4px"><i class="ti ti-building-community"></i> السنتر: ${center}</div>
                                        ${lesson ? `<div style="font-size:11px;color:var(--txt3);margin-top:2px">المحاضرة: ${lesson}</div>` : ''}
                                        ${rec.day || rec.time ? `<div style="font-size:11px;color:var(--txt3);margin-top:2px">${rec.day || ''}${rec.day && rec.time ? ' · ' : ''}${rec.time || ''}</div>` : ''}
                                        ${rec.scannedBy ? `<div style="font-size:11px;color:var(--txt3)">سُجّل بواسطة: ${rec.scannedBy}</div>` : ''}
                                    </div>
                                    <span style="font-size:11px;background:#10b98122;color:#10b981;padding:3px 8px;border-radius:6px;font-weight:700">حاضر</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } catch(e) {
                document.getElementById('sp-stat-attend').textContent = '!';
                container.innerHTML = `<div style="text-align:center;padding:30px;color:#ef4444">فشل تحميل سجل الحضور</div>`;
            }
        }

        function renderStudentDevicesTab(user) {
            const container = document.getElementById('sp-devices-container');
            const devices = user.devices || [];
            if (devices.length === 0) {
                container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--txt3)"><i class="ti ti-device-mobile-off" style="font-size:2rem;display:block;margin-bottom:10px"></i>لا توجد أجهزة مرتبطة بهذا الحساب</div>`;
                return;
            }
            container.innerHTML = `
                <div style="margin-bottom:10px;font-size:12px;color:var(--txt3)">الحد الأقصى المسموح به: <b style="color:var(--accent)">جهازين</b> &nbsp;·&nbsp; مرتبط حالياً: <b style="color:var(--txt)">${devices.length}</b></div>
                <div style="display:flex;flex-direction:column;gap:10px">
                    ${devices.map(dev => {
                        const lastUsed = dev.lastUsed ? new Date(dev.lastUsed).toLocaleString('ar-EG') : 'غير متوفر';
                        return `
                            <div style="background:var(--bg);border:1px solid var(--border);border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px">
                                <div style="width:42px;height:42px;border-radius:10px;background:var(--bg3);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                                    <i class="ti ti-device-mobile" style="font-size:1.3rem;color:var(--accent)"></i>
                                </div>
                                <div style="flex:1;min-width:0">
                                    <div style="font-size:13px;font-weight:700;color:var(--txt)">${dev.deviceName || 'جهاز غير معروف'}</div>
                                    <div style="font-size:11px;color:var(--txt3);margin-top:3px">IP: ${dev.ip || '—'} &nbsp;·&nbsp; آخر استخدام: ${lastUsed}</div>
                                </div>
                                <button onclick="unlinkDevice('${user._id}','${dev.deviceId}')" style="background:#ef444422;border:1px solid #ef4444;color:#ef4444;font-family:inherit;font-size:11px;padding:6px 12px;border-radius:8px;cursor:pointer;display:flex;align-items:center;gap:4px;transition:all 0.2s;white-space:nowrap;" onmouseover="this.style.background='#ef4444';this.style.color='#fff'" onmouseout="this.style.background='#ef444422';this.style.color='#ef4444'">
                                    <i class="ti ti-unlink"></i> إلغاء الربط
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }

        