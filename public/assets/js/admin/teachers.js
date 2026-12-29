/* EDGE Academy — Admin Teachers Module (extracted from admin/core.js) */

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

