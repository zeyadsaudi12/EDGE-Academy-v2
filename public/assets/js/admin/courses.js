/* =========================================================
 * EDGE Academy — Admin Courses Management Module
 * Extracted from admin/core.js
 * ========================================================= */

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

