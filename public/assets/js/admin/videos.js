/* EDGE Academy — Admin Videos Module (extracted from admin/core.js) */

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

        // Courses management module loaded from /js/admin/courses.js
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
            

        // Student 360 profile modal loaded from /js/admin/student-profile.js

