const API = window.location.origin + (window.location.pathname.includes('/masar') ? '/masar' : '');
        // Exam text/options are authored by staff; escape before innerHTML so a
        // compromised staff account cannot script every student's browser.
        function escapeHtml(value) {
            return String(value ?? '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
        }
        let _student = null;
        let _isAdmin = false;
        let _exams = [];
        let _currentExam = null;
        let _examTimer = null;
        let _secondsLeft = 0;
        let _answers = [];
        let _scratchpadStorageKey = '';

        // Auth Protection Check
        const savedUser = localStorage.getItem('currentUser');
        if (!savedUser) {
            window.location.href = 'login';
        } else {
            try {
                _student = JSON.parse(savedUser) || {};
            } catch(e) {
                _student = {};
            }
            _isAdmin = _student && (_student.role === 'admin' || _student.phone === '01556448880' || _student.phone === '01234567890' || _student.isAdmin === true);
            const dispName = _student.firstName ? `${_student.firstName} ${_student.lastName || ''}` : (_student.name || 'طالب');
            const nameEl = document.getElementById('student-name-display');
            if (nameEl) nameEl.textContent = dispName;
            const gradeEl = document.getElementById('student-grade-display');
            if (gradeEl) gradeEl.textContent = _isAdmin ? '| مسؤول (وصول شامل)' : `| ${_student.grade || 'طالب'}`;
        }

        // Toast helper
        function toast(msg, type = 'info') {
            const container = document.getElementById('toast-container');
            const el = document.createElement('div');
            el.className = `toast ${type}`;
            el.innerHTML = `<i class="ti ti-info-circle"></i> ${msg}`;
            container.appendChild(el);
            setTimeout(() => el.remove(), 4000);
        }

        // Load Teachers and Exams
        async function initPage() {
            try {
                // 1. Fetch teachers to populate filters
                try {
                    const teachersRes = await fetch(`${API}/api/teachers`);
                    const teachers = await teachersRes.json();
                    const sel = document.getElementById('teacherFilter');
                    if (sel && Array.isArray(teachers)) {
                        sel.innerHTML = '<option value="">كل المعلمين</option>';
                        teachers.forEach(t => {
                            sel.innerHTML += `<option value="${t._id}">${t.name} - ${t.subjectAr || t.subject || ''}</option>`;
                        });
                    }
                } catch(e) {
                    console.warn('Failed to load teachers for filter:', e);
                }

                // 2. Fetch all student exams with studentId to obtain attempt status
                const stId = _student?._id || '';
                const examsUrl = `${API}/api/exams?studentId=${encodeURIComponent(stId)}`;
                const examsRes = await fetch(examsUrl);
                const data = await examsRes.json();
                
                if (data.success && Array.isArray(data.exams)) {
                    _exams = data.exams;

                    // Set initial grade filter
                    const gradeSel = document.getElementById('gradeFilter');
                    const noticeEl = document.getElementById('gradeNoticeContainer');
                    if (gradeSel && _student && _student.grade && !_isAdmin) {
                        // Check if any exams match student's grade
                        const hasMatchingGrade = _exams.some(e => e.grades && Array.isArray(e.grades) && e.grades.includes(_student.grade));
                        if (hasMatchingGrade) {
                            gradeSel.value = _student.grade;
                            if (noticeEl) noticeEl.style.display = 'none';
                        } else {
                            gradeSel.value = ""; // Show all if student grade has no specific exams
                            if (noticeEl) {
                                noticeEl.innerHTML = `
                                    <div style="background:rgba(221,168,82,0.1); border:1px solid rgba(221,168,82,0.3); border-radius:10px; padding:12px 16px; font-size:13px; color:var(--accent); display:flex; align-items:center; gap:8px;">
                                        <i class="ti ti-info-circle" style="font-size:1.2rem;"></i>
                                        <span>لا توجد امتحانات مخصصة لصف <b>${_student.grade}</b> حالياً. تم عرض جميع الامتحانات المتاحة لتتمكن من تصفحها واختيار ما يناسبك.</span>
                                    </div>
                                `;
                                noticeEl.style.display = 'block';
                            }
                        }
                    }

                    filterExams();

                    // إذا تم تمرير معرف الامتحان عبر الرابط لبدئه مباشرة من المحاضرة
                    const urlParams = new URLSearchParams(window.location.search);
                    const targetExamId = urlParams.get('examId');
                    if (targetExamId) {
                        const target = _exams.find(e => e._id === targetExamId);
                        if (target) {
                            const hasDone = target.results && Array.isArray(target.results) && target.results.find(r => r.studentId === stId);
                            if (hasDone && !_isAdmin) {
                                viewExamResultDirect(targetExamId);
                            } else {
                                startExam(targetExamId);
                            }
                        }
                    }
                } else {
                    document.getElementById('studentExamsGrid').innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--red); padding:40px;"><i class="ti ti-alert-circle" style="font-size:2rem;display:block;margin-bottom:8px;"></i>تعذر تحميل الامتحانات، يرجى المحاولة لاحقاً.</p>`;
                }
            } catch (err) {
                console.error(err);
                document.getElementById('studentExamsGrid').innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--red); padding:40px;"><i class="ti ti-wifi-off" style="font-size:2rem;display:block;margin-bottom:8px;"></i>حدث خطأ في الاتصال بالخادم</p>`;
            }
        }

        window.filterExams = function() {
            const query = (document.getElementById('searchExamInput')?.value || '').toLowerCase().trim();
            const teacherId = document.getElementById('teacherFilter')?.value || '';
            const selectedGrade = document.getElementById('gradeFilter')?.value || '';

            let filtered = [..._exams];
            if (query) {
                filtered = filtered.filter(e => 
                    (e.title && e.title.toLowerCase().includes(query)) || 
                    (e.teacherName && e.teacherName.toLowerCase().includes(query)) ||
                    (e.subject && e.subject.toLowerCase().includes(query))
                );
            }
            if (teacherId) {
                filtered = filtered.filter(e => e.teacherId === teacherId);
            }
            if (selectedGrade) {
                filtered = filtered.filter(e => e.grades && Array.isArray(e.grades) && e.grades.includes(selectedGrade));
            }
            renderExams(filtered, selectedGrade);
        };

        function renderExams(list, activeGradeFilter = '') {
            const grid = document.getElementById('studentExamsGrid');
            if (!grid) return;
            if (list.length === 0) {
                const gradeMsg = activeGradeFilter 
                    ? `لا توجد امتحانات مخصصة لـ (${activeGradeFilter}) حالياً.` 
                    : `لا توجد امتحانات تطابق خيارات البحث الحالية.`;
                grid.innerHTML = `
                    <div style="grid-column:1/-1; text-align:center; padding:50px 20px; color:var(--txt3);">
                        <i class="ti ti-clipboard-x" style="font-size:3rem; color:var(--accent); display:block; margin-bottom:12px;"></i>
                        <h3 style="color:var(--txt); margin-bottom:8px; font-weight:700;">${gradeMsg}</h3>
                        <p style="font-size:14px; margin-bottom:16px;">يمكنك اختيار "كل الصفوف الدراسية" لتصفح كافة الامتحانات المتاحة على المنصة.</p>
                        <button class="btn secondary edge-button edge-button--secondary" onclick="document.getElementById('gradeFilter').value=''; document.getElementById('searchExamInput').value=''; document.getElementById('teacherFilter').value=''; filterExams();" style="display:inline-flex; align-items:center; gap:6px;">
                            <i class="ti ti-refresh"></i> عرض جميع الامتحانات
                        </button>
                    </div>
                `;
                return;
            }

            const stId = _student?._id || '';

            grid.innerHTML = list.map(exam => {
                // Check if student already did the exam
                const hasDone = exam.results && Array.isArray(exam.results) && exam.results.find(r => r.studentId === stId);
                const scoreHTML = hasDone 
                    ? `<span style="font-size:12px; color:var(--green); font-weight:700;"><i class="ti ti-check"></i> تم إجراؤه: ${hasDone.score} من ${exam.totalMarks || hasDone.total || '-'} (${hasDone.percentage}%)</span>` 
                    : `<span style="font-size:12px; color:var(--txt3);"><i class="ti ti-clock"></i> لم يتم إجراء الامتحان بعد</span>`;
                
                const btnText = hasDone ? 'عرض النتيجة' : 'ابدأ الامتحان';
                const btnAction = hasDone ? `viewExamResultDirect('${exam._id}')` : `startExam('${exam._id}')`;
                const btnClass = hasDone ? 'btn secondary' : 'btn';

                const qCount = (exam.questions && Array.isArray(exam.questions)) ? exam.questions.length : 0;
                const gradesLabel = (exam.grades && Array.isArray(exam.grades) && exam.grades.length > 0)
                    ? exam.grades.join(' · ')
                    : 'لكل الصفوف الدراسية';

                return `
                    <div class="exam-card">
                        <div class="exam-card-header">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
                                <span class="exam-card-subject">${exam.subject || 'مادة دراسية'}</span>
                                <span class="exam-card-grade-badge"><i class="ti ti-school"></i> ${gradesLabel}</span>
                            </div>
                            <h3 class="exam-card-title">${exam.title || 'امتحان بدون عنوان'}</h3>
                            <p class="exam-card-desc">${exam.description || 'امتحان شامل لقياس مستوى الفهم واستيعاب الدروس'}</p>
                        </div>
                        <div>
                            <div class="exam-meta">
                                <div class="exam-meta-item"><i class="ti ti-hourglass"></i> ${exam.duration || 30} دقيقة</div>
                                <div class="exam-meta-item"><i class="ti ti-help"></i> ${qCount} أسئلة</div>
                            </div>
                            <div class="exam-card-footer">
                                <div class="teacher-info">
                                    <div class="teacher-avatar">👨‍🏫</div>
                                    <span class="teacher-name">${exam.teacherName || 'معلم المادة'}</span>
                                </div>
                                <button class="${btnClass}" onclick="${btnAction}">${btnText}</button>
                            </div>
                            <div style="margin-top:12px; border-top:1px solid var(--border); padding-top:8px; display:flex; justify-content:space-between; align-items:center;">
                                ${scoreHTML}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Native System Exam Taking
        async function startExam(id) {
            // التحقق أمنياً من وجود محاولة سابقة وحظر الدخول للمحاولة مجدداً
            const localExam = _exams.find(e => e._id === id);
            if (localExam && localExam.results && localExam.results.some(r => r.studentId === _student._id)) {
                alert('⚠️ لقد أتممت هذا الامتحان بالفعل ولا يمكن إعادة دخوله!');
                return;
            }

            toast('جاري تحضير الامتحان وتأمين الشاشة...', 'info');
            try {
                const res = await fetch(`${API}/api/exams/${id}?studentId=${encodeURIComponent(_student._id)}&studentName=${encodeURIComponent(_student.firstName + ' ' + (_student.lastName || ''))}&studentPhone=${encodeURIComponent(_student.phone)}`);
                const data = await res.json();
                if (!data.success) { toast('فشل تحميل الأسئلة', 'error'); return; }

                _currentExam = data.exam;
                _answers = Array(_currentExam.questions.length).fill('');
                _scratchpadStorageKey = `edge-exam-draft:${_student._id}:${_currentExam._id}`;
                
                // Show Quiz Page
                document.getElementById('mainContainer').style.display = 'none';
                document.getElementById('quizOverlay').style.display = 'flex';
                
                document.getElementById('quizTitle').textContent = _currentExam.title;
                document.getElementById('quizTeacher').textContent = `المعلم: ${_currentExam.teacherName}`;
                
                // Build Questions HTML
                const container = document.getElementById('quizQuestionsContainer');
                container.innerHTML = _currentExam.questions.map((q, i) => {
                    let answersHTML = '';
                    if (q.type === 'mcq') {
                        answersHTML = `<div class="mcq-options-grid">
                            ${q.options.map((opt, oIdx) => `
                                <label class="mcq-option-label" id="lbl-q-${i}-o-${oIdx}">
                                    <input type="radio" name="q-${i}" value="${oIdx}" onchange="selectOption(${i}, ${oIdx})">
                                    <span>${escapeHtml(opt)}</span>
                                </label>
                            `).join('')}
                        </div>`;
                    } else if (q.type === 'truefalse') {
                        answersHTML = `<div class="mcq-options-grid" style="grid-template-columns:1fr 1fr; gap:16px;">
                            <label class="mcq-option-label" id="lbl-q-${i}-o-true">
                                <input type="radio" name="q-${i}" value="true" onchange="selectOption(${i}, 'true')">
                                <span>صح ✓</span>
                            </label>
                            <label class="mcq-option-label" id="lbl-q-${i}-o-false">
                                <input type="radio" name="q-${i}" value="false" onchange="selectOption(${i}, 'false')">
                                <span>خطأ ✗</span>
                            </label>
                        </div>`;
                    } else { // essay
                        answersHTML = `
                            <textarea class="essay-textarea" placeholder="اكتب إجابتك النموذجية بالتفصيل هنا..." oninput="recordEssay(${i}, this.value)"></textarea>
                        `;
                    }

                    return `
                        <div class="q-item-box" id="exam-question-${i}" data-question-index="${i}">
                            <div class="q-item-header">
                                <div class="q-num">${i + 1}</div>
                                <div class="q-text">${escapeHtml(q.text)}</div>
                            </div>
                            ${answersHTML}
                        </div>
                    `;
                }).join('');

                renderQuestionNavigator();
                updateQuizProgress();
                const scratchpad = document.getElementById('quizScratchpad');
                if (scratchpad) scratchpad.value = sessionStorage.getItem(_scratchpadStorageKey) || '';
                setupQuestionScrollTracking();

                // Start Timer
                _secondsLeft = _currentExam.duration * 60;
                startTimerCountdown();

                // تفعيل الحماية والتقديم التلقائي فور مغادرة الصفحة
                initActiveExamSecurity();

            } catch (err) {
                toast('خطأ في الاتصال بالخادم', 'error');
            }
        }

        function isQuestionAnswered(answer) {
            return answer !== undefined && answer !== null && String(answer).trim() !== '';
        }

        function renderQuestionNavigator() {
            const nav = document.getElementById('questionNavGrid');
            if (!nav || !_currentExam) return;
            nav.innerHTML = _currentExam.questions.map((_, index) =>
                `<button type="button" class="question-nav-btn" id="question-nav-${index}" onclick="goToQuestion(${index})" title="الانتقال إلى السؤال ${index + 1}">${index + 1}</button>`
            ).join('');
            setCurrentQuestion(0);
        }

        function updateQuizProgress() {
            const total = _answers.length;
            const answered = _answers.filter(isQuestionAnswered).length;
            const percentage = total ? Math.round((answered / total) * 100) : 0;
            const fill = document.getElementById('quizProgressFill');
            const text = document.getElementById('quizProgressText');
            const count = document.getElementById('quizAnsweredCount');
            if (fill) fill.style.width = `${percentage}%`;
            if (text) text.textContent = `${answered} / ${total}`;
            if (count) count.textContent = `${answered} مجاب`;
            _answers.forEach((answer, index) => {
                const button = document.getElementById(`question-nav-${index}`);
                if (button) button.classList.toggle('answered', isQuestionAnswered(answer));
            });
        }

        function setCurrentQuestion(index) {
            document.querySelectorAll('.question-nav-btn').forEach((button, buttonIndex) => button.classList.toggle('current', buttonIndex === index));
            document.querySelectorAll('.q-item-box').forEach((card, cardIndex) => card.classList.toggle('active-question', cardIndex === index));
        }

        window.goToQuestion = function(index) {
            const question = document.getElementById(`exam-question-${index}`);
            if (!question) return;
            setCurrentQuestion(index);
            question.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        function setupQuestionScrollTracking() {
            const overlay = document.getElementById('quizOverlay');
            if (!overlay) return;
            let scrollFrame;
            overlay.onscroll = () => {
                cancelAnimationFrame(scrollFrame);
                scrollFrame = requestAnimationFrame(() => {
                    const cards = Array.from(document.querySelectorAll('.q-item-box'));
                    let currentIndex = 0;
                    let closestDistance = Infinity;
                    cards.forEach((card, index) => {
                        const distance = Math.abs(card.getBoundingClientRect().top - 120);
                        if (distance < closestDistance) { closestDistance = distance; currentIndex = index; }
                    });
                    setCurrentQuestion(currentIndex);
                });
            };
        }

        window.saveQuizScratchpad = function(value) {
            if (_scratchpadStorageKey) sessionStorage.setItem(_scratchpadStorageKey, value);
        };

        // ===== EXAM SCREENSHOT PROTECTION OVERLAY =====
        (function() {
            const overlay = document.createElement('div');
            overlay.id = 'exam-blackout-overlay';
            overlay.style.cssText = 'display:none;position:fixed;inset:0;z-index:999999;background:#000;opacity:0.97;align-items:center;justify-content:center;flex-direction:column;color:#fff;font-size:1.4rem;font-weight:800;font-family:Cairo,sans-serif;text-align:center;gap:12px;';
            overlay.innerHTML = '<div style="font-size:3rem;">🔒</div><div>تم اكتشاف محاولة لقطة الشاشة!</div><div style="font-size:0.9rem;opacity:0.7;margin-top:4px;">الامتحان مؤمَّن — لقطات الشاشة محظورة</div>';
            document.body.appendChild(overlay);
            window._examBlackout = function(show) {
                overlay.style.display = show ? 'flex' : 'none';
                if (show) setTimeout(() => overlay.style.display = 'none', 2500);
            };
        })();

        // تفعيل نظام قفل وتقديم الامتحان التلقائي عند مغادرة الصفحة أو فقدان التركيز
        function initActiveExamSecurity() {
            // 1. قفل الامتحان التلقائي عند تبديل التبويب (Tab Change)
            document.onvisibilitychange = function () {
                if (document.hidden && _currentExam) {
                    autoLockAndSubmitExam("محاولة مغادرة التبويب أو تبديل الصفحة");
                }
            };

            // 2. قفل الامتحان عند الخروج من المتصفح أو فتح تطبيق آخر (Blur)
            window.onblur = function () {
                if (_currentExam) {
                    autoLockAndSubmitExam("الخروج من الشاشة النشطة للامتحان (فقدان التركيز)");
                }
            };

            // 3. منع الأزرار المشبوهة ولقطات الشاشة + تفعيل Blackout
            document.onkeydown = function (e) {
                const blocked =
                    e.key === 'F12' ||
                    (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'S'].includes(e.key.toUpperCase())) ||
                    (e.ctrlKey && e.key.toLowerCase() === 'u') ||
                    (e.ctrlKey && e.key.toLowerCase() === 'p') ||
                    e.key === 'PrintScreen' ||
                    (e.metaKey && e.shiftKey && ['3','4','5','s'].includes(e.key.toLowerCase())) || // macOS
                    (e.key === 'Meta' && e.shiftKey); // Win+Shift+S
                if (blocked) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    if (_currentExam) window._examBlackout(true);
                    // مسح الحافظة بعد أي ضغطة
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText('').catch(() => {});
                    }
                    toast('⚠️ لقطات الشاشة وتصوير الامتحان محظوران!', 'error');
                    return false;
                }
            };

            // 4. منع النسخ واللصق أثناء الامتحان
            document.addEventListener('copy', _examPreventCopy, true);
            document.addEventListener('cut', _examPreventCopy, true);

            // 5. منع Screen Capture API
            if (navigator.mediaDevices) {
                const _origGetDisplay = navigator.mediaDevices.getDisplayMedia?.bind(navigator.mediaDevices);
                Object.defineProperty(navigator.mediaDevices, 'getDisplayMedia', {
                    value: function() {
                        if (_currentExam) {
                            if (window._examBlackout) window._examBlackout(true);
                            toast('⚠️ تصوير الشاشة محظور أثناء الامتحان!', 'error');
                            return Promise.reject(new Error('Screen capture is disabled during exam'));
                        }
                        return _origGetDisplay ? _origGetDisplay(...arguments) : Promise.reject(new Error('Not available'));
                    },
                    configurable: true, writable: true
                });
            }
        }

        function _examPreventCopy(e) {
            if (_currentExam) {
                e.preventDefault();
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText('').catch(() => {});
                }
            }
        }

        // إنهاء الامتحان فورياً وحفظ النتيجة عند المخالفة
        async function autoLockAndSubmitExam(reason) {
            if (!_currentExam) return;
            
            // إلغاء المراقبة لمنع التكرار اللانهائي
            document.onvisibilitychange = null;
            window.onblur = null;
            document.onkeydown = null;
            document.removeEventListener('copy', _examPreventCopy, true);
            document.removeEventListener('cut', _examPreventCopy, true);
            
            alert(`🔒 تم قفل الامتحان وتقديمه تلقائياً بسبب: ${reason}`);
            await submitExamAnswers();
        }

        function selectOption(qIdx, optVal) {
            _answers[qIdx] = optVal;
            
            // Toggle highlight styling
            if (_currentExam.questions[qIdx].type === 'mcq') {
                for (let o = 0; o < 4; o++) {
                    const label = document.getElementById(`lbl-q-${qIdx}-o-${o}`);
                    if (label) {
                        label.classList.toggle('selected', o.toString() === optVal.toString());
                    }
                }
            } else {
                ['true', 'false'].forEach(o => {
                    const label = document.getElementById(`lbl-q-${qIdx}-o-${o}`);
                    if (label) {
                        label.classList.toggle('selected', o === optVal);
                    }
                });
            }
            updateQuizProgress();
        }

        function recordEssay(qIdx, val) {
            _answers[qIdx] = val;
            updateQuizProgress();
        }

        function startTimerCountdown() {
            if (_examTimer) clearInterval(_examTimer);
            
            const timerVal = document.getElementById('timerValue');
            const timerBadge = document.getElementById('quizTimer');
            
            _examTimer = setInterval(() => {
                _secondsLeft--;
                
                if (_secondsLeft <= 0) {
                    clearInterval(_examTimer);
                    toast('انتهى وقت الامتحان! جاري تقديم إجاباتك تلقائياً...', 'success');
                    submitExamAnswers();
                    return;
                }

                if (_secondsLeft < 60) {
                    timerBadge.classList.add('warning');
                }

                const mins = Math.floor(_secondsLeft / 60);
                const secs = _secondsLeft % 60;
                timerVal.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
            }, 1000);
        }

        async function submitExamAnswers() {
            clearInterval(_examTimer);
            window.onblur = null;
            document.onvisibilitychange = null;
            document.onkeydown = null;
            document.removeEventListener('copy', _examPreventCopy, true);
            document.removeEventListener('cut', _examPreventCopy, true);
            toast('جاري تسجيل الإجابات وحساب النتيجة...', 'info');

            try {
                const res = await fetch(`${API}/api/exams/${_currentExam._id}/submit`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        studentId: _student._id,
                        studentName: `${_student.firstName} ${_student.lastName || ''}`,
                        studentPhone: _student.phone,
                        answers: _answers
                    })
                });
                const d = await res.json();
                if (d.success) {
                    if (_scratchpadStorageKey) sessionStorage.removeItem(_scratchpadStorageKey);
                    toast('تم تقديم الامتحان بنجاح!', 'success');
                    displayExamResult(d);
                } else {
                    toast('حدث خطأ: ' + d.message, 'error');
                    setTimeout(() => location.reload(), 3000);
                }
            } catch (err) {
                toast('حدث خطأ في الاتصال بالشبكة', 'error');
            }
        }

        function displayExamResult(data) {
            document.getElementById('quizOverlay').style.display = 'none';
            document.getElementById('mainContainer').style.display = 'none';
            document.getElementById('resultsContainer').style.display = 'block';
            document.getElementById('resultsBox').style.display = 'block'; // تعديل لإظهار صندوق النتائج وحل مشكلة التداخل في التنسيق

            // Circular progress fill
            const circle = document.getElementById('progressCircle');
            const percentage = data.percentage || 0;
            const offset = 439.6 - (439.6 * percentage) / 100;
            circle.style.strokeDashoffset = offset;
            
            document.getElementById('percentageDisplay').textContent = `${percentage}%`;
            document.getElementById('scoreDisplay').textContent = `حصلت على ${data.score} درجة من ${data.totalMarks}`;

            if (percentage >= 50) {
                circle.style.stroke = 'var(--green)';
                document.getElementById('resultsFeedback').textContent = data.isGraded 
                    ? 'ممتاز! لقد اجتزت الامتحان بنجاح.' 
                    : 'رائع! لقد اجتزت الأسئلة الاختيارية بنجاح، وبانتظار تصحيح المشرف للأسئلة المقالية.';
            } else {
                circle.style.stroke = 'var(--red)';
                document.getElementById('resultsFeedback').textContent = data.isGraded
                    ? 'حظاً أفضل في المرة القادمة، يرجى مراجعة المادة جيداً.'
                    : 'لقد قدمت الامتحان بنجاح، بانتظار مراجعة المشرف للأسئلة المقالية لتحديث درجتك الكلية.';
            }

            // Render feedback sheet
            const correctedBox = document.getElementById('correctedQuestions');
            correctedBox.innerHTML = data.corrected.map((q, i) => {
                let statusHTML = '';
                let borderStyle = '';
                
                if (q.isEssay) {
                    statusHTML = `<span style="color:var(--gold); font-weight:700;">📝 سؤال مقالي (تحت مراجعة المعلم)</span>`;
                    borderStyle = 'border-right: 4px solid var(--gold);';
                } else if (q.isCorrect) {
                    statusHTML = `<span style="color:var(--green); font-weight:700;">✓ إجابة صحيحة</span>`;
                    borderStyle = 'border-right: 4px solid var(--green);';
                } else {
                    statusHTML = `<span style="color:var(--red); font-weight:700;">✗ إجابة خاطئة</span>`;
                    borderStyle = 'border-right: 4px solid var(--red);';
                }

                return `
                    <div class="corrected-item" style="${borderStyle}">
                        <div class="corrected-item-header">
                            <span>س${i+1}: ${escapeHtml(q.question)}</span>
                            ${statusHTML}
                        </div>
                        <div style="font-size:12px; color:var(--txt2); margin-top:5px;">
                            <strong>إجابتك:</strong> ${escapeHtml(q.isEssay ? q.studentAnswer : (q.options[q.studentAnswer] || q.studentAnswer || 'لا توجد إجابة'))}
                        </div>
                        ${!q.isEssay && !q.isCorrect ? `
                        <div style="font-size:12px; color:var(--green); margin-top:2px;">
                            <strong>الإجابة الصحيحة:</strong> ${escapeHtml(q.options[q.correctAnswer] || q.correctAnswer)}
                        </div>
                        ` : ''}
                    </div>
                `;
            }).join('');
        }

        async function viewExamResultDirect(examId) {
            toast('جاري جلب النتيجة وتفريغ ورقة الإجابة...', 'info');
            try {
                const res = await fetch(`${API}/api/exams/${examId}`);
                const data = await res.json();
                if (!data.success) { toast('فشل التحميل', 'error'); return; }

                const exam = data.exam;
                const result = exam.results.find(r => r.studentId === _student._id);

                // Build a result payload mock to reuse the display method
                const corrected = exam.questions.map((q, i) => {
                    const studentAns = result.answers[i] || '';
                    let isCorrect = false;
                    let isEssay = q.type === 'essay';
                    if (!isEssay) {
                        isCorrect = studentAns.toString().trim() === q.correctAnswer.toString().trim();
                    }
                    return {
                        question: q.text,
                        options: q.options,
                        studentAnswer: studentAns,
                        correctAnswer: q.correctAnswer,
                        isCorrect,
                        isEssay
                    };
                });

                displayExamResult({
                    percentage: result.percentage,
                    score: result.score,
                    totalMarks: exam.totalMarks,
                    corrected,
                    isGraded: result.isGraded
                });

            } catch (err) {
                toast('حدث خطأ في الاتصال بالخادم', 'error');
            }
        }

        function confirmExitExam() {
            if (confirm('هل أنت متأكد من الانسحاب من الامتحان؟ سيتم حفظ إجاباتك الحالية وتقديمها.')) {
                submitExamAnswers();
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            // مشاركة نفس إعداد المظهر مع صفحات المنصة الأخرى.
            const savedTheme = localStorage.getItem('theme') || localStorage.getItem('examsTheme') || 'light';
            applyExamsTheme(savedTheme);
            updateExamNavbar();
            initPage();
        });

        // ===== THEME FUNCTIONS =====
        function applyExamsTheme(theme) {
            if (typeof applyTheme === 'function') {
                applyTheme(theme);
            } else {
                document.body.classList.toggle('dark-mode', theme === 'dark');
                document.body.classList.toggle('light-mode', theme === 'light');
                document.querySelectorAll('.theme-switcher').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.theme === theme);
                });
                localStorage.setItem('theme', theme);
            }
        }

        window.setExamsTheme = function(theme) { applyExamsTheme(theme); };

        function toggleExamsTheme() {
            const isDark = document.body.classList.contains('dark-mode');
            applyExamsTheme(isDark ? 'light' : 'dark');
        }

        function updateExamNavbar() {
            const user = _student || (() => { try { return JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (_) { return null; } })();
            const authActions = document.getElementById('examAuthActions');
            const userArea = document.getElementById('examUserArea');
            const mobileGuest = document.getElementById('examMobileGuest');
            const mobileUser = document.getElementById('examMobileUser');
            if (!user) {
                if (mobileGuest) mobileGuest.style.display = 'flex';
                if (mobileUser) mobileUser.style.display = 'none';
                return;
            }
            if (authActions) authActions.style.display = 'none';
            if (mobileGuest) mobileGuest.style.display = 'none';
            if (mobileUser) mobileUser.style.display = 'block';
            if (userArea) {
                userArea.style.display = 'inline-flex';
                const name = user.firstName || user.name || user.username || 'حسابي';
                document.getElementById('examNavUserName').textContent = name;
            }
        }

        function toggleExamsMenu() {
            const menu = document.getElementById('examsMobileMenu');
            const button = document.querySelector('.exams-hamburger');
            if (!menu) return;
            menu.classList.toggle('active');
            if (button) button.setAttribute('aria-expanded', String(menu.classList.contains('active')));
        }

        // إغلاق قائمة الموبايل عند الضغط خارجها
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.exams-hamburger') && !e.target.closest('#examsMobileMenu')) {
                const menu = document.getElementById('examsMobileMenu');
                if (menu) menu.classList.remove('active');
                const button = document.querySelector('.exams-hamburger');
                if (button) button.setAttribute('aria-expanded', 'false');
            }
        });
