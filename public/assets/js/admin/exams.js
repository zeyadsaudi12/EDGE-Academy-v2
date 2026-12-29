/* EDGE Academy — Admin Exams Module (extracted from admin/core.js) */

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
                            addReqExamSel.innerHTML += `<option value="${escapeAdminHtml(ex._id)}" ${sel}>${escapeAdminHtml(ex.title)} (${escapeAdminHtml(ex.subject || '')} - ${qLen} سؤال)</option>`;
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

