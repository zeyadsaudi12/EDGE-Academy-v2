// ─── AUTH & SETUP ───
    const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
    let currentUser = null;
    try {
        currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    } catch (_) {
        localStorage.removeItem('currentUser');
    }
    const isAllowedRole = currentUser && (
        currentUser.role === 'assistant' ||
        ((currentUser.role === 'teacher' || currentUser.role === 'admin') && !currentUser.isTeacherAccount)
    );

    if (!isAllowedRole) {
        alert('جلسة الدخول غير صالحة، يرجى تسجيل الدخول أولاً.');
        window.location.href = 'login';
    }

    // Set Name in Topbar
    const nameEl = document.getElementById('navUserName') || document.getElementById('userName');
    if (nameEl && currentUser) {
        const fullName = ((currentUser.firstName || '') + ' ' + (currentUser.lastName || '')).trim() || currentUser.name || 'المساعد';
        nameEl.textContent = fullName;
    }

    
    function goBack() {
        if (document.referrer && document.referrer.includes(window.location.host) && !document.referrer.endsWith('/assistant-exams')) {
            window.history.back();
        } else if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = 'assistant-hub';
        }
    }

    function handleLogout() {
        doLogout();
    }

    function doLogout() {
        fetch(`${API}/api/logout`, { method: 'POST', credentials: 'include' }).catch(() => {});
        localStorage.removeItem('currentUser');
        localStorage.removeItem('token');
        sessionStorage.removeItem('assistantLoggedIn');
        window.location.href = 'login';
    }

    // ─── STATE ───
    let allExams = [];
    let currentExam = null;
    let currentExamResults = [];
    let activeGradingStudentId = null;

    // Toast Notification Helper
    function showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = type === 'success' ? 'ti-check' : (type === 'error' ? 'ti-alert-circle' : 'ti-info-circle');
        toast.innerHTML = `<i class="ti ${icon}"></i> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // ─── FETCH EXAMS ───
    async function loadExams() {
        const grid = document.getElementById('examsGrid');
        grid.innerHTML = `
            <div class="empty-state">
                <i class="ti ti-loader-2 ti-spin"></i>
                <h3>جاري تحميل الامتحانات...</h3>
            </div>
        `;

        try {
            // Build query params
            const params = new URLSearchParams();
            params.append('all', 'true'); // get active + inactive

            // If assistant is tied to a specific teacher
            if (currentUser && currentUser.teacherId) {
                params.append('teacherId', currentUser.teacherId);
            }

            const res = await fetch(`${API}/api/exams?${params.toString()}`, { credentials: 'include' });
            if (res.status === 401) {
                localStorage.removeItem('currentUser');
                localStorage.removeItem('token');
                window.location.href = 'login';
                return;
            }
            const data = await res.json();

            if (!data.success) {
                grid.innerHTML = `
                    <div class="empty-state">
                        <i class="ti ti-alert-triangle" style="color:var(--red);"></i>
                        <h3>تعذر تحميل الامتحانات</h3>
                        <p>${data.message || 'حدث خطأ غير متوقع'}</p>
                    </div>
                `;
                return;
            }

            allExams = data.exams || [];
            applyFilters();
        } catch (err) {
            console.error('Error loading exams:', err);
            grid.innerHTML = `
                <div class="empty-state">
                    <i class="ti ti-wifi-off" style="color:var(--red);"></i>
                    <h3>خطأ في الاتصال بالخادم</h3>
                    <p>يرجى التأكد من تشغيل الخادم والاتصال بالإنترنت</p>
                </div>
            `;
        }
    }

    // ─── FILTER & RENDER EXAMS ───
    function applyFilters() {
        const selectedGrade = document.getElementById('gradeSelect').value;
        const searchVal = document.getElementById('searchInput').value.trim().toLowerCase();

        let filtered = allExams.filter(exam => {
            // Grade match
            const matchesGrade = selectedGrade === 'all' || 
                (Array.isArray(exam.grades) && exam.grades.some(g => g.includes(selectedGrade) || selectedGrade.includes(g)));

            // Search match
            const matchesSearch = !searchVal || 
                (exam.title && exam.title.toLowerCase().includes(searchVal)) ||
                (exam.subject && exam.subject.toLowerCase().includes(searchVal));

            return matchesGrade && matchesSearch;
        });

        // Update Stats
        document.getElementById('examsCount').textContent = filtered.length;
        const totalSubmissions = filtered.reduce((sum, e) => sum + (e.resultsCount || 0), 0);
        document.getElementById('totalResultsCount').textContent = totalSubmissions;

        renderExamsGrid(filtered);
    }

    function renderExamsGrid(exams) {
        const grid = document.getElementById('examsGrid');

        if (!exams.length) {
            grid.innerHTML = `
                <div class="empty-state">
                    <i class="ti ti-notes-off"></i>
                    <h3>لا توجد امتحانات مضافة</h3>
                    <p>لم يتم العثور على امتحانات تطابق خيارات البحث الحالية</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = exams.map(exam => {
            const gradesBadges = Array.isArray(exam.grades) && exam.grades.length > 0 
                ? exam.grades.map(g => `<span class="grade-pill">${g}</span>`).join('') 
                : '<span class="grade-pill">عام</span>';

            const questionsCount = Array.isArray(exam.questions) ? exam.questions.length : 0;
            const essayCount = Array.isArray(exam.questions) ? exam.questions.filter(q => q.type === 'essay').length : 0;
            const resultsCount = exam.resultsCount || 0;

            return `
                <div class="exam-card">
                    <div class="exam-card-header">
                        <div class="exam-card-title">${exam.title}</div>
                        <span class="exam-subject-badge">${exam.subject || 'عام'}</span>
                    </div>

                    <div class="grades-pills">
                        ${gradesBadges}
                    </div>

                    <div class="exam-meta-row">
                        <div class="exam-meta-item">
                            <i class="ti ti-clock"></i> ${exam.duration || 30} دقيقة
                        </div>
                        <div class="exam-meta-item">
                            <i class="ti ti-star"></i> ${exam.totalMarks || 0} درجة
                        </div>
                        <div class="exam-meta-item">
                            <i class="ti ti-help-circle"></i> ${questionsCount} سؤال
                        </div>
                        ${essayCount > 0 ? `
                        <div class="exam-meta-item" style="color:var(--gold); background:rgba(221,168,82,0.1);">
                            <i class="ti ti-pencil"></i> ${essayCount} مقالي
                        </div>
                        ` : ''}
                    </div>

                    <div class="exam-footer">
                        <div class="results-count-box">
                            <i class="ti ti-users"></i>
                            <span>الممتحنين: <strong>${resultsCount}</strong></span>
                        </div>
                        <button class="view-results-btn" onclick="openExamResults('${exam._id}')">
                            <i class="ti ti-list-details"></i> استعراض النتائج
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    // ─── DRILL-DOWN: OPEN RESULTS ───
    async function openExamResults(examId) {
        showToast('جاري تحميل نتائج الامتحان...', 'info');

        try {
            // Fetch complete exam with results and questions
            const res = await fetch(`${API}/api/exams/${examId}`);
            const data = await res.json();

            if (!data.success || !data.exam) {
                showToast('تعذر العثور على بيانات الامتحان', 'error');
                return;
            }

            currentExam = data.exam;
            currentExamResults = currentExam.results || [];

            // Populate active exam header
            document.getElementById('activeExamTitle').innerHTML = `
                <i class="ti ti-file-text"></i> ${currentExam.title}
                <span class="exam-subject-badge">${currentExam.subject || 'عام'}</span>
            `;

            const essayCount = (currentExam.questions || []).filter(q => q.type === 'essay').length;
            document.getElementById('activeExamMeta').innerHTML = `
                <div class="exam-meta-item"><i class="ti ti-star"></i> الدرجة الكلية: ${currentExam.totalMarks || 0}</div>
                <div class="exam-meta-item"><i class="ti ti-help-circle"></i> الأسئلة: ${(currentExam.questions || []).length}</div>
                ${essayCount > 0 ? `<div class="exam-meta-item" style="color:var(--gold);"><i class="ti ti-pencil"></i> ${essayCount} سؤال مقالي</div>` : ''}
                <div class="exam-meta-item"><i class="ti ti-calendar"></i> تاريخ الإضافة: ${new Date(currentExam.createdAt).toLocaleDateString('ar-EG')}</div>
            `;

            // Switch views
            document.getElementById('examsSection').style.display = 'none';
            document.getElementById('resultsSection').classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Reset filters and render
            document.getElementById('studentSearchInput').value = '';
            document.getElementById('statusFilterSelect').value = 'all';
            filterResultsTable();

        } catch (err) {
            console.error('Error fetching exam results:', err);
            showToast('خطأ في تحميل النتائج', 'error');
        }
    }

    function showExamsList() {
        document.getElementById('resultsSection').classList.remove('active');
        document.getElementById('examsSection').style.display = 'block';
        currentExam = null;
        currentExamResults = [];
        loadExams(); // refresh count
    }

    // ─── FILTER RESULTS TABLE ───
    function filterResultsTable() {
        const query = document.getElementById('studentSearchInput').value.trim().toLowerCase();
        const status = document.getElementById('statusFilterSelect').value;

        const filtered = currentExamResults.filter(r => {
            const matchesQuery = !query ||
                (r.studentName && r.studentName.toLowerCase().includes(query)) ||
                (r.studentPhone && r.studentPhone.toLowerCase().includes(query));

            let matchesStatus = true;
            if (status === 'pending') {
                matchesStatus = r.isGraded === false;
            } else if (status === 'graded') {
                matchesStatus = r.isGraded !== false;
            }

            return matchesQuery && matchesStatus;
        });

        document.getElementById('studentsCount').textContent = filtered.length;
        renderResultsTable(filtered);
    }

    function renderResultsTable(results) {
        const tbody = document.getElementById('resultsTableBody');

        if (!results.length) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="8" style="text-align:center; padding:40px; color:var(--txt2);">
                        <i class="ti ti-user-x" style="font-size:2rem; display:block; margin-bottom:8px; color:var(--txt3);"></i>
                        لا يوجد طلاب مطابقين للبحث أو لم يقم أحد بالاختبار بعد
                    </td>
                </tr>
            `;
            return;
        }

        const hasEssayQuestions = (currentExam.questions || []).some(q => q.type === 'essay');

        tbody.innerHTML = results.map((r, index) => {
            const pct = typeof r.percentage === 'number' ? r.percentage : Math.round((r.score / (currentExam.totalMarks || 1)) * 100);
            let scoreClass = 'score-low';
            if (pct >= 75) scoreClass = 'score-high';
            else if (pct >= 50) scoreClass = 'score-mid';

            const isGraded = r.isGraded !== false;
            const statusHtml = isGraded
                ? `<span class="status-badge status-graded"><i class="ti ti-check"></i> مكتمل</span>`
                : `<span class="status-badge status-pending"><i class="ti ti-clock"></i> بانتظار المقالي</span>`;

            const dateStr = r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('ar-EG', {
                month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
            }) : '-';

            const phoneClean = (r.studentPhone || '').replace(/[^0-9]/g, '');

            return `
                <tr>
                    <td style="color:var(--txt3); font-weight:700;">${index + 1}</td>
                    <td>
                        <div class="student-cell">
                            <div class="student-avatar">${escapeHtml((r.studentName || 'ط')[0])}</div>
                            <div>
                                <div style="font-weight:700;">${escapeHtml(r.studentName || 'طالب مجهول')}</div>
                                <div style="font-size:0.75rem; color:var(--txt3);">${escapeHtml(r.studentId || '')}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        ${r.studentPhone ? `
                            <a href="https://wa.me/2${phoneClean}" target="_blank" class="phone-link" title="مراسلة عبر واتساب">
                                <i class="ti ti-brand-whatsapp" style="color:var(--green);"></i>
                                ${r.studentPhone}
                            </a>
                        ` : '<span style="color:var(--txt3);">-</span>'}
                    </td>
                    <td>
                        <span class="score-pill ${scoreClass}">
                            ${r.score || 0} / ${currentExam.totalMarks || 0}
                        </span>
                    </td>
                    <td>
                        <strong style="color:var(--txt);">${pct}%</strong>
                    </td>
                    <td>${statusHtml}</td>
                    <td style="font-size:0.8rem; color:var(--txt2);">${dateStr}</td>
                    <td>
                        <div class="actions-cell">
                            ${hasEssayQuestions ? `
                                <button class="btn-action btn-grade" onclick="openGradeModal('${r.studentId}', '${escapeHtml(r.studentName || '')}')" title="تصحيح المقالي">
                                    <i class="ti ti-checklist"></i> تصحيح
                                </button>
                            ` : ''}
                            <button class="btn-action btn-reset" onclick="confirmResetAttempt('${r.studentId}', '${escapeHtml(r.studentName || '')}')" title="السماح للطالب بإعادة الامتحان">
                                <i class="ti ti-refresh"></i> إعادة الامتحان
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function escapeHtml(text) {
        return text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    }

    // ─── ESSAY GRADING MODAL ───
    function openGradeModal(studentId, studentName) {
        activeGradingStudentId = studentId;
        document.getElementById('modalStudentName').textContent = studentName;
        
        const result = currentExamResults.find(r => r.studentId === studentId);
        if (!result) {
            showToast('لم يتم العثور على إجابة الطالب', 'error');
            return;
        }

        const container = document.getElementById('essayGradingFields');
        let html = '';
        let essayIdx = 0;

        currentExam.questions.forEach((q, i) => {
            if (q.type === 'essay') {
                essayIdx++;
                const studentAns = (result.answers && result.answers[i]) ? result.answers[i] : 'لم يقدم إجابة';
                const currentScore = (result.essayScores && result.essayScores.find(s => s.questionIndex === i)?.score) || 0;

                html += `
                    <div class="essay-card">
                        <div class="essay-question-text">
                            <strong>سؤال ${essayIdx}:</strong> ${q.text}
                        </div>
                        <div class="student-answer-box">
                            <span style="font-size:0.78rem; color:var(--txt2); font-weight:700; display:block; margin-bottom:4px;">إجابة الطالب:</span>
                            ${studentAns}
                        </div>
                        ${q.correctAnswer ? `
                            <div class="model-answer-box">
                                <strong>💡 الإجابة النموذجية:</strong> ${q.correctAnswer}
                            </div>
                        ` : ''}
                        <div class="grade-input-row">
                            <label>الدرجة الممنوحة:</label>
                            <input type="number" class="essay-score-input" data-index="${i}" value="${currentScore}" min="0" step="0.5">
                        </div>
                    </div>
                `;
            }
        });

        container.innerHTML = html || '<p style="text-align:center; color:var(--txt2); padding:20px;">لا توجد أسئلة مقالية في هذا الامتحان</p>';
        document.getElementById('gradeEssayModal').classList.add('open');
    }

    function closeGradeModal() {
        document.getElementById('gradeEssayModal').classList.remove('open');
        activeGradingStudentId = null;
    }

    async function saveEssayGrades() {
        if (!currentExam || !activeGradingStudentId) return;

        const inputs = document.querySelectorAll('.essay-score-input');
        const grades = {};
        inputs.forEach(input => {
            const idx = input.getAttribute('data-index');
            grades[idx] = parseFloat(input.value) || 0;
        });

        showToast('جاري حفظ الدرجات وتحديث النتيجة...', 'info');

        try {
            const res = await fetch(`${API}/api/exams/${currentExam._id}/grade-essay`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    studentId: activeGradingStudentId,
                    grades: grades
                })
            });

            const data = await res.json();
            if (data.success) {
                showToast('تم حفظ الدرجات وتحديث النتيجة بنجاح', 'success');
                closeGradeModal();

                // Update local student in currentExamResults
                const idx = currentExamResults.findIndex(r => r.studentId === activeGradingStudentId);
                if (idx !== -1 && data.result) {
                    currentExamResults[idx] = data.result;
                }
                filterResultsTable();
            } else {
                showToast(data.message || 'فشل حفظ الدرجات', 'error');
            }
        } catch (err) {
            console.error('Error grading essays:', err);
            showToast('خطأ في الاتصال بالخادم أثناء حفظ الدرجات', 'error');
        }
    }

    // ─── RESET STUDENT ATTEMPT ───
    let pendingResetCallback = null;

    function confirmResetAttempt(studentId, studentName) {
        document.getElementById('confirmTitle').textContent = 'إعادة الامتحان للطالب';
        document.getElementById('confirmMessage').innerHTML = `
            هل أنت متأكد من حذف محاولة الطالب <strong>"${studentName}"</strong> والسماح له بإعادة هذا الامتحان مرة أخرى؟<br>
            <span style="color:var(--txt3); font-size:0.85rem; display:block; margin-top:6px;">⚠️ سيتم مسح درجته الحالية وإتاحة الامتحان له من جديد.</span>
        `;

        pendingResetCallback = async () => {
            closeConfirmModal();
            showToast('جاري إعادة تعيين محاولة الطالب...', 'info');

            try {
                const res = await fetch(`${API}/api/exams/${currentExam._id}/results/${studentId}`, {
                    method: 'DELETE'
                });

                const data = await res.json();
                if (data.success) {
                    showToast('تمت إعادة فتح الامتحان للطالب بنجاح!', 'success');
                    // Remove from local results
                    currentExamResults = currentExamResults.filter(r => r.studentId !== studentId);
                    filterResultsTable();
                } else {
                    showToast(data.message || 'تعذر إعادة تعيين الامتحان', 'error');
                }
            } catch (err) {
                console.error('Error resetting exam:', err);
                showToast('خطأ في الاتصال بالخادم', 'error');
            }
        };

        const actionBtn = document.getElementById('confirmActionBtn');
        actionBtn.onclick = pendingResetCallback;
        document.getElementById('confirmModal').classList.add('open');
    }

    function closeConfirmModal() {
        document.getElementById('confirmModal').classList.remove('open');
        pendingResetCallback = null;
    }

    // ─── EXPORT CSV ───
    function exportResultsCSV() {
        if (!currentExamResults || !currentExamResults.length) {
            showToast('لا توجد نتائج لتصديرها لهذا الامتحان', 'error');
            return;
        }

        const title = currentExam ? currentExam.title : 'نتائج_الامتحان';
        let csv = '\uFEFFم,اسم الطالب,رقم الهاتف,الدرجة,النسبة,الحالة,تاريخ التسليم\n';

        currentExamResults.forEach((r, i) => {
            const status = r.isGraded !== false ? 'تم التصحيح' : 'بانتظار تصحيح المقالي';
            const date = r.submittedAt ? new Date(r.submittedAt).toLocaleDateString('ar-EG') : '';
            const pct = typeof r.percentage === 'number' ? r.percentage : Math.round((r.score / (currentExam.totalMarks || 1)) * 100);
            csv += `${i + 1},"${r.studentName || ''}",${r.studentPhone || ''},${r.score || 0},${pct}%,${status},${date}\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `نتائج_${title}_${Date.now()}.csv`;
        a.click();
        showToast('تم تصدير ملف النتائج بنجاح', 'success');
    }

    // Initial Load
    loadExams();
