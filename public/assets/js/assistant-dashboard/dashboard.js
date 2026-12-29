
        const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        let currentUser = null;
        try {
            currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
        } catch (_) {
            localStorage.removeItem('currentUser');
        }

        // Auth Guard: Assistant, Teacher, or Admin
        if (!currentUser || (currentUser.role !== 'assistant' && currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
            alert('🚫 غير مصرح بالدخول: هذه اللوحة مخصصة للمساعدين والمعلمين فقط.');
            window.location.href = 'login';
        }

        
    function goBack() {
        if (document.referrer && document.referrer.includes(window.location.host) && !document.referrer.includes('/assistant-dashboard')) {
            window.history.back();
        } else if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = 'assistant-hub';
        }
    }

    function toggleTheme() {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('assistant_theme', isDark ? 'dark' : 'light');
            const icon = document.getElementById('themeIcon');
            const txt = document.getElementById('themeText');
            if (icon) icon.className = isDark ? 'ti ti-sun' : 'ti ti-moon';
            if (txt) txt.textContent = isDark ? 'وضع نهاري' : 'وضع ليلي';
        }

        if (localStorage.getItem('assistant_theme') === 'dark') {
            document.body.classList.add('dark-mode');
            const icon = document.getElementById('themeIcon');
            const txt = document.getElementById('themeText');
            if (icon) icon.className = 'ti ti-sun';
            if (txt) txt.textContent = 'وضع نهاري';
        }

        
function handleLogout() {
    logout();
}

function logout() {
            fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
            localStorage.removeItem('currentUser');
            localStorage.removeItem('token');
            sessionStorage.removeItem('assistantLoggedIn');
            window.location.href = 'login';
        }

        function escapeHtml(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#039;');
        }

        let dashData = null;
        let allStudentsList = [];
        let targetTeacherId = null;
        let isSchoolProviderDashboard = true;

        document.addEventListener('DOMContentLoaded', async () => {
            try {
                const urlParams = new URLSearchParams(window.location.search);
                targetTeacherId = currentUser.role === 'admin'
                    ? (urlParams.get('teacherId') || null)
                    : currentUser.teacherId;

                // If admin without teacherId, pick first teacher
                if (!targetTeacherId && currentUser.role === 'admin') {
                    const teachersRes = await fetch(`${API}/api/teachers?includeHidden=true`);
                    const teachers = await teachersRes.json();
                    if (Array.isArray(teachers) && teachers.length > 0) {
                        targetTeacherId = teachers[0]._id;
                    }
                }

                if (!targetTeacherId) {
                    throw new Error('حساب المساعد غير مرتبط بمعلم. يرجى مراجعة إدارة المنصة.');
                }

                // Fetch Dashboard Data strictly for this teacher
                const res = await fetch(`${API}/api/teachers/dashboard/${targetTeacherId}?userId=${currentUser._id}`, { credentials: 'include' });
                if (res.status === 401) {
                    localStorage.removeItem('currentUser');
                    localStorage.removeItem('token');
                    window.location.href = 'login';
                    return;
                }
                const data = await res.json();

                if (!res.ok || !data.success) {
                    throw new Error(data.message || 'تعذر تحميل بيانات المدرس والطلاب');
                }

                dashData = data;
                renderDashboard(data);

            } catch (err) {
                document.getElementById('loaderArea').innerHTML = `
                    <div style="color:var(--accent-red); font-weight:800; font-size:1.1rem;">
                        <i class="ti ti-alert-triangle" style="font-size:2.5rem; display:block; margin-bottom:10px;"></i>
                        خطأ أثناء تحميل البيانات: ${escapeHtml(err.message)}
                        <br>
                        <button onclick="location.reload()" style="margin-top:16px; padding:10px 22px; background:var(--primary); color:#fff; border:none; border-radius:10px; cursor:pointer; font-weight:700;">إعادة المحاولة</button>
                    </div>
                `;
            }
        });

        function renderDashboard(d) {
            document.getElementById('loaderArea').style.display = 'none';
            document.getElementById('mainContent').style.display = 'flex';

            const teacher = d.teacher || {};
            const stats = d.stats || {};
            const attendances = d.attendances || [];
            const videos = d.videos || [];
            const exams = d.exams || [];
            const analytics = d.analytics || {};
            isSchoolProviderDashboard = !['professor', 'company'].includes(teacher.providerType);
            document.body.dataset.providerType = teacher.providerType || 'teacher';
            document.querySelectorAll('[data-school-only="true"]').forEach(element => {
                element.hidden = !isSchoolProviderDashboard;
                element.style.display = isSchoolProviderDashboard ? '' : 'none';
            });

            // Teacher Hero
            document.getElementById('teacherName').textContent = `أ. ${teacher.name || 'المعلم'}`;
            const providerLabel = teacher.providerType === 'professor' ? 'طلاب الجامعة' : teacher.providerType === 'company' ? 'المتدربين' : 'طلاب مادة';
            document.getElementById('teacherSubject').textContent = `لوحة متابعة ${providerLabel} ${teacher.subjectAr || ''}${isSchoolProviderDashboard ? ' والسناتر' : ''} والامتحانات والمشاهدات`;
            document.getElementById('metricAttendancesTitle').textContent = isSchoolProviderDashboard ? 'تسجيلات حضور السناتر' : 'سجلات الحضور';
            document.getElementById('attendanceColumnTitle').textContent = isSchoolProviderDashboard ? 'حضور السناتر' : 'سجلات الحضور';
            const attendFilter = document.getElementById('attendFilter');
            if (!isSchoolProviderDashboard && attendFilter) {
                attendFilter.options[1].textContent = 'سجل حضوره';
                attendFilter.options[2].textContent = 'لم يسجل حضوره';
            }
            if (teacher.imagePath) {
                document.getElementById('teacherAvatar').src = teacher.imagePath;
            }

            // Top Metrics
            document.getElementById('metricTotalStudents').textContent = stats.totalStudentsCount || analytics.studentsCount || 0;
            document.getElementById('metricAttendances').textContent = attendances.length;
            document.getElementById('metricExamsDone').textContent = stats.resultsCount || 0;
            const totalViews = videos.reduce((acc, v) => acc + (v.watchers ? v.watchers.length : 0), 0);
            document.getElementById('metricVideoViews').textContent = totalViews;

            // Build Comprehensive Students Roster
            // We combine watcher maps, exam results, and attendance records
            const studentMap = new Map();

            // 1. From videos watchers
            videos.forEach(v => {
                (v.watchers || []).forEach(w => {
                    const sid = String(w.id || w._id);
                    if (!studentMap.has(sid)) {
                        studentMap.set(sid, {
                            id: sid,
                            name: w.name,
                            phone: w.phone || '—',
                            grade: w.grade || '—',
                            gov: w.governorate || '—',
                            parentPhone: '—',
                            attendCount: 0,
                            examsDone: 0,
                            examScores: [],
                            viewsCount: 0,
                            status: 'مفعل'
                        });
                    }
                    studentMap.get(sid).viewsCount += 1;
                });
            });

            // 2. From Exams
            exams.forEach(e => {
                (e.results || []).forEach(r => {
                    const sid = String(r.studentId);
                    if (sid) {
                        if (!studentMap.has(sid)) {
                            studentMap.set(sid, {
                                id: sid,
                                name: r.studentName || 'طالب',
                                phone: r.studentPhone || '—',
                                grade: r.grade || '—',
                                gov: r.governorate || '—',
                                parentPhone: r.parentPhone || '—',
                                attendCount: 0,
                                examsDone: 0,
                                examScores: [],
                                viewsCount: 0,
                                status: 'مفعل'
                            });
                        }
                        const st = studentMap.get(sid);
                        st.examsDone += 1;
                        if (r.percentage != null) st.examScores.push(Number(r.percentage));
                        if (r.parentPhone && r.parentPhone !== '—') st.parentPhone = r.parentPhone;
                    }
                });
            });

            // 3. From Attendance
            attendances.forEach(a => {
                const sid = String(a.studentId);
                if (sid) {
                    if (!studentMap.has(sid)) {
                        studentMap.set(sid, {
                            id: sid,
                            name: a.studentName || 'طالب',
                            phone: a.studentPhone || '—',
                            grade: a.grade || '—',
                            gov: '—',
                            parentPhone: '—',
                            attendCount: 0,
                            examsDone: 0,
                            examScores: [],
                            viewsCount: 0,
                            status: 'مفعل'
                        });
                    }
                    studentMap.get(sid).attendCount += 1;
                    if (!studentMap.get(sid).attendances) studentMap.get(sid).attendances = [];
                    studentMap.get(sid).attendances.push(a);
                }
            });

            // 4. From Inactive / Registered students table
            (analytics.inactiveStudents || []).forEach(inact => {
                const sid = String(inact._id);
                if (!studentMap.has(sid)) {
                    studentMap.set(sid, {
                        id: sid,
                        name: inact.name,
                        phone: inact.phone || '—',
                        grade: inact.grade || '—',
                        gov: inact.governorate || '—',
                        parentPhone: inact.parentPhone || '—',
                        attendCount: 0,
                        examsDone: 0,
                        examScores: [],
                        viewsCount: 0,
                        status: inact.status || 'لم يشترك بعد'
                    });
                }
            });

            allStudentsList = Array.from(studentMap.values());

            initScopeSelector(d);
        }

        
        let allScheduleItems = [];
        let selectedScope = {
            grade: '',
            center: '',
            group: ''
        };

        function initScopeSelector(d) {
            const teacher = d.teacher || {};
            allScheduleItems = [];

            if (!isSchoolProviderDashboard) {
                selectedScope = { grade: 'ALL', center: 'ALL', group: 'ALL' };
                document.getElementById('selectionPromptArea').style.display = 'none';
                document.getElementById('metricsGrid').style.display = 'grid';
                document.getElementById('rosterCard').style.display = 'block';
                applyFilters();
                return;
            }

            // The selector is based only on schedules explicitly saved by an admin.
            if (Array.isArray(teacher.schedule) && teacher.schedule.length > 0) {
                teacher.schedule.forEach(s => {
                    const grade = (s.grade || '').trim();
                    const center = (s.center || s.centerName || '').trim();
                    const day = (s.day || '').trim();
                    const time = (s.time || '').trim();
                    if (grade && center && center !== '—' && day && time) {
                        const groupLabel = `${day} - ${time}`;
                        allScheduleItems.push({ grade, center, day, time, groupLabel });
                    }
                });
            }

            // Populate Grade select
            const gradeSelect = document.getElementById('selectGrade');
            const uniqueGrades = Array.from(new Set(allScheduleItems.map(s => s.grade).filter(Boolean)));
            gradeSelect.disabled = uniqueGrades.length === 0;
            gradeSelect.innerHTML = '<option value="">-- اختر الصف الدراسي --</option>' + 
                uniqueGrades.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');

            // Reset Center and Group
            document.getElementById('selectCenter').innerHTML = '<option value="">-- اختر السنتر --</option>';
            document.getElementById('selectCenter').disabled = true;
            document.getElementById('selectGroup').innerHTML = '<option value="">-- اختر المجموعة --</option>';
            document.getElementById('selectGroup').disabled = true;

            if (uniqueGrades.length) {
                hideDataAndShowPrompt('يرجى اختيار الصف الدراسي والسنتر والمجموعة أولاً');
                return;
            }

            // No schedule means show the teacher's associated student list as a whole,
            // without inventing a center, day, or group.
            selectedScope = { grade: 'ALL', center: 'ALL', group: 'ALL' };
            document.getElementById('selectionPromptArea').style.display = 'none';
            document.getElementById('metricsGrid').style.display = 'grid';
            document.getElementById('rosterCard').style.display = 'block';
            applyFilters();
        }

        function onScopeGradeChange() {
            const gradeVal = document.getElementById('selectGrade').value;
            selectedScope.grade = gradeVal;
            selectedScope.center = '';
            selectedScope.group = '';

            const centerSelect = document.getElementById('selectCenter');
            const groupSelect = document.getElementById('selectGroup');

            if (!gradeVal) {
                centerSelect.innerHTML = '<option value="">-- اختر السنتر --</option>';
                centerSelect.disabled = true;
                groupSelect.innerHTML = '<option value="">-- اختر المجموعة --</option>';
                groupSelect.disabled = true;
                hideDataAndShowPrompt('يرجى اختيار الصف الدراسي والسنتر والمجموعة أولاً');
                return;
            }

            const availableCenters = Array.from(new Set(
                allScheduleItems.filter(s => s.grade === gradeVal).map(s => s.center).filter(Boolean)
            ));

            centerSelect.innerHTML = '<option value="">-- اختر السنتر --</option>' + 
                availableCenters.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
            centerSelect.disabled = false;

            groupSelect.innerHTML = '<option value="">-- اختر المجموعة --</option>';
            groupSelect.disabled = true;

            hideDataAndShowPrompt('اختر السنتر والمجموعة التابعة لهذا الصف');
        }

        function onScopeCenterChange() {
            const centerVal = document.getElementById('selectCenter').value;
            selectedScope.center = centerVal;
            selectedScope.group = '';

            const groupSelect = document.getElementById('selectGroup');

            if (!centerVal) {
                groupSelect.innerHTML = '<option value="">-- اختر المجموعة --</option>';
                groupSelect.disabled = true;
                hideDataAndShowPrompt('اختر السنتر والمجموعة التابعة لهذا الصف');
                return;
            }

            const availableGroups = Array.from(new Set(
                allScheduleItems.filter(s => s.grade === selectedScope.grade && s.center === centerVal).map(s => s.groupLabel).filter(Boolean)
            ));

            groupSelect.innerHTML = '<option value="">-- اختر المجموعة --</option>' + 
                availableGroups.map(grp => `<option value="${escapeHtml(grp)}">${escapeHtml(grp)}</option>`).join('');
            groupSelect.disabled = false;

            hideDataAndShowPrompt('اختر المجموعة لإظهار كشف وبيانات الطلاب');
        }

        function onScopeGroupChange() {
            const groupVal = document.getElementById('selectGroup').value;
            selectedScope.group = groupVal;

            if (!groupVal) {
                hideDataAndShowPrompt('اختر المجموعة لإظهار كشف وبيانات الطلاب');
                return;
            }

            // ALL THREE SELECTED!
            document.getElementById('selectionPromptArea').style.display = 'none';
            document.getElementById('metricsGrid').style.display = 'grid';
            document.getElementById('rosterCard').style.display = 'block';

            applyFilters();
        }

        function hideDataAndShowPrompt(msg) {
            const mg = document.getElementById('metricsGrid');
            const rc = document.getElementById('rosterCard');
            const prompt = document.getElementById('selectionPromptArea');
            if (mg) mg.style.display = 'none';
            if (rc) rc.style.display = 'none';
            if (prompt) {
                prompt.style.display = 'flex';
                if (msg) prompt.querySelector('p').textContent = msg;
            }
        }

        function applyFilters() {
            if (isSchoolProviderDashboard && (!selectedScope.grade || !selectedScope.center || !selectedScope.group)) {
                return;
            }

            const query = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
            const selectedStatus = document.getElementById('statusFilter')?.value || 'ALL';
            const selectedAttend = document.getElementById('attendFilter')?.value || 'ALL';

            const filtered = allStudentsList.filter(s => {
                // Grade match
                const matchGrade = !selectedScope.grade || selectedScope.grade === 'ALL' || s.grade === selectedScope.grade || (!s.grade && selectedScope.grade === 'عام');
                if (!matchGrade) return false;

                // Search query
                const matchQ = !query || 
                    s.name.toLowerCase().includes(query) || 
                    s.phone.includes(query) || 
                    s.parentPhone.includes(query) || 
                    s.id.toLowerCase().includes(query);
                if (!matchQ) return false;

                // Attend status filter
                const matchAttend = selectedAttend === 'ALL' || 
                    (selectedAttend === 'attended' && s.attendCount > 0) || 
                    (selectedAttend === 'not_attended' && s.attendCount === 0);
                if (!matchAttend) return false;

                // Active status filter
                const matchStatus = selectedStatus === 'ALL' || 
                    (selectedStatus === 'active' && s.status === 'مفعل') || 
                    (selectedStatus === 'inactive' && s.status !== 'مفعل');
                if (!matchStatus) return false;

                return true;
            });

            // Update group-specific metrics
            document.getElementById('metricTotalStudents').textContent = filtered.length;
            const groupAttends = filtered.reduce((acc, s) => acc + (s.attendCount || 0), 0);
            document.getElementById('metricAttendances').textContent = groupAttends;
            const groupExams = filtered.reduce((acc, s) => acc + (s.examsDone || 0), 0);
            document.getElementById('metricExamsDone').textContent = groupExams;
            const groupViews = filtered.reduce((acc, s) => acc + (s.viewsCount || 0), 0);
            document.getElementById('metricVideoViews').textContent = groupViews;

            document.getElementById('displayedStudentsCount').textContent = filtered.length;
            renderStudentsTable(filtered);
        }

        function renderStudentsTable(list) {
            const tbody = document.getElementById('studentsTbody');
            if (!tbody) return;

            if (!list.length) {
                tbody.innerHTML = `<tr><td colspan="10" style="text-align:center; padding:35px; color:var(--text-muted); font-weight:700;">لا يوجد طلاب مطابقين لمعايير البحث.</td></tr>`;
                return;
            }

            tbody.innerHTML = list.map((s, idx) => {
                const avgScore = s.examScores.length 
                    ? Math.round(s.examScores.reduce((a, b) => a + b, 0) / s.examScores.length)
                    : null;

                const parentPhoneClean = s.parentPhone && s.parentPhone !== '—' ? s.parentPhone : s.phone;
                const waMsg = encodeURIComponent(`السلام عليكم ولي أمر الطالب/ة ${s.name} بخصوص مستواه في مادة ${dashData?.teacher?.subjectAr || ''}.`);

                return `
                    <tr>
                        <td style="text-align:center; font-family:'Outfit'; font-weight:800; color:var(--text-muted);">${idx + 1}</td>
                        <td>
                            <div class="student-cell">
                                <div class="student-avatar">${escapeHtml(s.name.charAt(0))}</div>
                                <div>
                                    <div style="font-weight:800; color:var(--text); cursor:pointer;" onclick="openStudentModal('${s.id}')">${escapeHtml(s.name)}</div>
                                    <span class="student-code-badge">${s.id.slice(-6).toUpperCase()}</span>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div style="font-weight:700;">${escapeHtml(s.grade)}</div>
                            <small style="color:var(--text-muted);">${escapeHtml(s.gov)}</small>
                        </td>
                        <td style="font-family:'Outfit'; direction:ltr; text-align:right;">
                            ${s.phone && s.phone !== '—' ? `<a href="tel:${s.phone}" style="color:var(--primary); font-weight:800; text-decoration:none;"><i class="ti ti-phone"></i> ${escapeHtml(s.phone)}</a>` : '—'}
                        </td>
                        <td style="font-family:'Outfit'; direction:ltr; text-align:right;">
                            ${s.parentPhone && s.parentPhone !== '—' ? `<span style="font-weight:700;">${escapeHtml(s.parentPhone)}</span>` : '—'}
                        </td>
                        <td style="text-align:center;">
                            ${s.attendCount > 0 
                                ? `<span class="pill-badge pill-green"><i class="ti ti-check"></i> ${s.attendCount} حصة</span>`
                                : `<span class="pill-badge pill-red"><i class="ti ti-x"></i> لم يحضر</span>`}
                        </td>
                        <td style="text-align:center;">
                            ${s.examsDone > 0 
                                ? `<span class="pill-badge pill-blue">${s.examsDone} امتحان (${avgScore}%)</span>`
                                : `<span style="color:var(--text-muted); font-size:0.8rem;">—</span>`}
                        </td>
                        <td style="text-align:center;">
                            <span class="pill-badge pill-gold"><i class="ti ti-eye"></i> ${s.viewsCount}</span>
                        </td>
                        <td style="text-align:center;">
                            <span class="pill-badge ${s.status === 'مفعل' ? 'pill-green' : 'pill-red'}">${escapeHtml(s.status)}</span>
                        </td>
                        <td style="text-align:center;">
                            <div style="display:flex; align-items:center; justify-content:center; gap:6px;">
                                <button type="button" class="btn-view-record" onclick="openStudentModal('${s.id}')" title="فتح الملف وسجلات الطالب">
                                    <i class="ti ti-id"></i> الملف الشامل
                                </button>
                                ${parentPhoneClean && parentPhoneClean !== '—' ? `
                                    <a href="https://wa.me/20${parentPhoneClean.replace(/^0+/, '')}?text=${waMsg}" target="_blank" class="btn-wa-icon" title="مراسلة واتساب">
                                        <i class="ti ti-brand-whatsapp"></i>
                                    </a>
                                ` : ''}
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        /* ════ OPEN / CLOSE STUDENT MODAL ════ */
        let currentModalStudent = null;

        async function openStudentModal(studentId) {
            const overlay = document.getElementById('studentModalOverlay');
            overlay.classList.add('active');

            // Reset modal data
            document.getElementById('modalStudentName').textContent = 'جاري جلب الملف...';
            document.getElementById('modalStudentCode').textContent = '...';
            document.getElementById('modalStudentGrade').textContent = '';
            document.getElementById('modalStudentGov').textContent = '';
            document.getElementById('modalAttendCount').textContent = '0';
            document.getElementById('modalExamsCount').textContent = '0';
            document.getElementById('modalAvgScore').textContent = '0%';
            document.getElementById('modalWatchedCount').textContent = '0';
            document.getElementById('modalAttendTbody').innerHTML = `<tr><td colspan="7" style="text-align:center; padding:25px;">جاري التحميل...</td></tr>`;
            document.getElementById('modalExamsTbody').innerHTML = `<tr><td colspan="6" style="text-align:center; padding:25px;">جاري التحميل...</td></tr>`;
            document.getElementById('modalVideosTbody').innerHTML = `<tr><td colspan="5" style="text-align:center; padding:25px;">جاري التحميل...</td></tr>`;

            try {
                const res = await fetch(`${API}/api/teachers/${targetTeacherId}/student-record/${studentId}`);
                const data = await res.json();
                if (!res.ok || !data.success) throw new Error(data.message || 'تعذر جلب ملف الطالب');

                currentModalStudent = data;
                renderStudentModalData(data);
            } catch (err) {
                Swal.fire({
                    icon: 'error',
                    title: 'خطأ',
                    text: err.message,
                    confirmButtonText: 'حسناً'
                });
                closeStudentModal();
            }
        }

        function renderStudentModalData(d) {
            const st = d.student || {};
            const stats = d.stats || {};
            const attendances = d.attendances || [];
            const exams = d.examResults || [];
            const videos = d.watchedVideos || [];

            document.getElementById('modalAvatar').textContent = (st.fullName || st.firstName || 'ط').charAt(0);
            document.getElementById('modalStudentName').textContent = st.fullName || `${st.firstName || ''} ${st.lastName || ''}`;
            document.getElementById('modalStudentCode').textContent = `كود: ${(st._id || '').slice(-6).toUpperCase()}`;
            document.getElementById('modalStudentGrade').textContent = st.grade || '—';
            document.getElementById('modalStudentGov').textContent = st.governorate || '—';

            document.getElementById('modalAttendCount').textContent = stats.attendancesCount || 0;
            document.getElementById('modalExamsCount').textContent = stats.examsCount || 0;
            document.getElementById('modalAvgScore').textContent = `${stats.avgExamScore || 0}%`;
            document.getElementById('modalWatchedCount').textContent = `${stats.watchedCount || 0} من أصل ${stats.totalTeacherVideos || 0}`;

            document.getElementById('modalTabAttendCount').textContent = attendances.length;
            document.getElementById('modalTabExamCount').textContent = exams.length;
            document.getElementById('modalTabVideoCount').textContent = videos.length;

            // Render Attendances
            const attendTbody = document.getElementById('modalAttendTbody');
            if (!attendances.length) {
                attendTbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding:25px; color:var(--text-muted);">لا توجد تسجيلات حضور في السناتر لهذا الطالب بعد.</td></tr>`;
            } else {
                attendTbody.innerHTML = attendances.map((a, i) => `
                    <tr>
                        <td style="text-align:center; font-family:'Outfit';">${i + 1}</td>
                        <td style="font-weight:800; color:var(--primary);">${escapeHtml(a.center || '—')}</td>
                        <td>${escapeHtml(a.day || '—')}</td>
                        <td style="font-family:'Outfit';">${escapeHtml(a.time || '—')}</td>
                        <td>${escapeHtml(a.grade || '—')}</td>
                        <td style="font-family:'Outfit'; font-size:0.84rem;">${a.scannedAt ? new Date(a.scannedAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : '—'}</td>
                        <td>
                            ${a.videoId && a.videoId !== 'none' && a.videoId !== 'pending'
                                ? `<span class="pill-badge pill-blue"><i class="ti ti-video"></i> مرتبط بمحاضرة</span>`
                                : `<span class="pill-badge pill-green"><i class="ti ti-user-check"></i> سنتر عادي</span>`}
                        </td>
                    </tr>
                `).join('');
            }

            // Render Exams
            const examsTbody = document.getElementById('modalExamsTbody');
            if (!exams.length) {
                examsTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:25px; color:var(--text-muted);">لم يقم الطالب بحل أي امتحانات لهذا المعلم بعد.</td></tr>`;
            } else {
                examsTbody.innerHTML = exams.map((e, i) => {
                    let badgeClass = 'pill-green';
                    let gradeText = 'ممتاز';
                    if (e.percentage < 50) { badgeClass = 'pill-red'; gradeText = 'راسب'; }
                    else if (e.percentage < 65) { badgeClass = 'pill-gold'; gradeText = 'مقبول'; }
                    else if (e.percentage < 75) { badgeClass = 'pill-blue'; gradeText = 'جيد'; }
                    else if (e.percentage < 85) { badgeClass = 'pill-blue'; gradeText = 'جيد جداً'; }

                    return `
                        <tr>
                            <td style="text-align:center; font-family:'Outfit';">${i + 1}</td>
                            <td style="font-weight:800;">${escapeHtml(e.examTitle)}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${e.score} / ${e.totalMarks}</td>
                            <td style="font-family:'Outfit'; font-weight:900; font-size:0.95rem;">${e.percentage}%</td>
                            <td><span class="pill-badge ${badgeClass}">${gradeText}</span></td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${e.submittedAt ? new Date(e.submittedAt).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }) : '—'}</td>
                        </tr>
                    `;
                }).join('');
            }

            // Render Videos
            const videosTbody = document.getElementById('modalVideosTbody');
            if (!videos.length) {
                videosTbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:25px; color:var(--text-muted);">لا توجد محاضرات مشتركة أو مشاهدة لهذا الطالب بعد.</td></tr>`;
            } else {
                videosTbody.innerHTML = videos.map((v, i) => `
                    <tr>
                        <td style="text-align:center; font-family:'Outfit';">${i + 1}</td>
                        <td style="font-weight:800;">${escapeHtml(v.title)}</td>
                        <td>${escapeHtml(v.playlistName || 'عام')}</td>
                        <td style="font-family:'Outfit'; font-weight:800; text-align:center;">${v.watchCount} مرة</td>
                        <td>
                            ${v.isWatched 
                                ? `<span class="pill-badge pill-green"><i class="ti ti-check"></i> تمت المشاهدة</span>`
                                : `<span class="pill-badge pill-gold">مشترك فقط</span>`}
                        </td>
                    </tr>
                `).join('');
            }

            // Parent Phone & WhatsApp Action
            const parentPhone = st.parentPhone && st.parentPhone !== '—' ? st.parentPhone : st.phone;
            document.getElementById('modalParentPhone').textContent = parentPhone || 'غير مسجل';

            const waBtn = document.getElementById('modalWhatsAppBtn');
            if (parentPhone && parentPhone !== '—') {
                const attendanceLabel = isSchoolProviderDashboard ? 'عدد مرات الحضور بالسنتر' : 'عدد سجلات الحضور';
                const reportMsg = `السلام عليكم ولي أمر الطالب: ${st.fullName || st.firstName}\nنحيطكم علماً بتقرير مستوى الطالب مع الأستاذ ${d.teacher?.name || ''} بمادة ${d.teacher?.subjectAr || ''}:\n- ${attendanceLabel}: ${stats.attendancesCount} حصة\n- عدد الامتحانات المنجزة: ${stats.examsCount}\n- متوسط درجات الامتحانات: ${stats.avgExamScore}%\n- المحاضرات المشاهدة: ${stats.watchedCount}\nمع تحيات منصة EDGE Academy.`;
                waBtn.href = `https://wa.me/20${parentPhone.replace(/^0+/, '')}?text=${encodeURIComponent(reportMsg)}`;
                waBtn.style.display = 'inline-flex';
            } else {
                waBtn.style.display = 'none';
            }
        }

        function switchModalTab(tabKey, btn) {
            document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.modal-tab-pane').forEach(p => p.classList.remove('active'));

            if (btn) btn.classList.add('active');
            const targetPane = document.getElementById(`modalTabContent-${tabKey}`);
            if (targetPane) targetPane.classList.add('active');
        }

        function closeStudentModal(e) {
            if (e && e.target && e.target !== document.getElementById('studentModalOverlay') && !e.target.classList.contains('btn-close-modal') && !e.target.closest('.btn-close-modal')) return;
            document.getElementById('studentModalOverlay').classList.remove('active');
        }
    