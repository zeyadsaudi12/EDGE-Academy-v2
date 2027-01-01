/* EDGE Academy — Admin Banners & Video Questions Module (extracted from admin/core.js) */

            // ===== BANNERS =====
            let _bannerTeachersCache = [];

            async function loadBannerTeachersSelect() {
                const select = document.getElementById('banner-teacher-select');
                if (!select) return;
                try {
                    const res = await fetch(`${API}/api/teachers`, { credentials: 'include', cache: 'no-store' });
                    const data = await res.json().catch(() => null);
                    const list = Array.isArray(data) ? data : (Array.isArray(data?.teachers) ? data.teachers : []);
                    _bannerTeachersCache = list;
                    const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
                    const prev = select.value;
                    select.innerHTML = '<option value="">— إعلان عام للمنصة (بدون مدرس) —</option>' + list
                        .map(t => `<option value="${esc(t._id)}">${esc(t.name || 'معلم')}${t.subject ? ` — ${esc(t.subject)}` : ''}</option>`)
                        .join('');
                    if (prev) select.value = prev;
                } catch (_) {}
            }

            function onBannerTeacherSelected(select) {
                const id = select?.value || '';
                const teacher = _bannerTeachersCache.find(t => String(t._id) === String(id));
                const nameEl = document.getElementById('banner-teacher');
                const subjectEl = document.getElementById('banner-teacher-subject');
                const linkEl = document.getElementById('banner-link');
                const ctaEl = document.getElementById('banner-cta-text');
                if (teacher) {
                    if (nameEl) nameEl.value = teacher.name || '';
                    if (subjectEl) subjectEl.value = teacher.subject || '';
                    if (linkEl && !linkEl.value.trim()) linkEl.value = `teacher-profile?id=${teacher._id}`;
                    if (ctaEl && !ctaEl.value.trim()) ctaEl.value = 'عرض المدرس والكورسات';
                }
            }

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
                const title = (document.getElementById('banner-title')?.value || '').trim();
                const subtitle = (document.getElementById('banner-subtitle')?.value || '').trim();
                const badge = (document.getElementById('banner-badge')?.value || '').trim();
                const teacherId = (document.getElementById('banner-teacher-select')?.value || '').trim();
                const teacherName = (document.getElementById('banner-teacher')?.value || '').trim();
                const teacherSubject = (document.getElementById('banner-teacher-subject')?.value || '').trim();
                const grade = (document.getElementById('banner-grade')?.value || '').trim();
                const ctaText = (document.getElementById('banner-cta-text')?.value || '').trim();
                const link = (document.getElementById('banner-link')?.value || '').trim();
                const order = document.getElementById('banner-order')?.value || '0';

                if (!fileInput.files || !fileInput.files[0]) {
                    toast('يرجى اختيار صورة', 'error'); return;
                }

                const formData = new FormData();
                formData.append('image', fileInput.files[0]);
                formData.append('title', title);
                formData.append('subtitle', subtitle);
                formData.append('badge', badge);
                formData.append('teacherId', teacherId);
                formData.append('teacherName', teacherName);
                formData.append('teacherSubject', teacherSubject);
                formData.append('grade', grade);
                formData.append('ctaText', ctaText);
                formData.append('link', link);
                formData.append('order', order);

                try {
                    toast('جاري رفع الإعلان...', 'info');
                    const res = await fetch(`${API}/api/banners`, { method: 'POST', credentials: 'include', body: formData });
                    const d = await res.json();
                    if (d.success) {
                        toast('تم رفع الإعلان بنجاح ✅', 'success');
                        fileInput.value = '';
                        ['banner-title', 'banner-subtitle', 'banner-badge', 'banner-teacher-select', 'banner-teacher', 'banner-teacher-subject', 'banner-grade', 'banner-cta-text', 'banner-link'].forEach(id => {
                            const el = document.getElementById(id);
                            if (el) el.value = '';
                        });
                        const orderEl = document.getElementById('banner-order');
                        if (orderEl) orderEl.value = '0';
                        const previewBox = document.getElementById('banner-preview-box');
                        if (previewBox) previewBox.style.display = 'none';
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
                    const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
                    container.innerHTML = d.banners.map(b => {
                        const bImg = (b.imagePath && (b.imagePath.startsWith('http') || b.imagePath.startsWith('data:'))) ? b.imagePath : (b.imagePath ? (API + (b.imagePath.startsWith('/') ? '' : '/') + b.imagePath) : 'imges/man.webp');
                        const metaParts = [b.badge, b.teacherName, b.grade].filter(Boolean).map(esc).join(' · ');
                        return `
                        <div style="display:flex; align-items:center; gap:12px; background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:10px; overflow:hidden;">
                            <img src="${esc(bImg)}" alt="" style="width:96px; height:64px; object-fit:cover; border-radius:7px; flex-shrink:0; background:#222;" onerror="this.src='imges/man.webp'">
                            <div style="flex:1; min-width:0;">
                                <div style="font-weight:700; font-size:13px; color:var(--txt); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(b.title || '(بدون عنوان)')}</div>
                                ${metaParts ? `<div style="font-size:11px; color:var(--blue, #3d8ef0); margin-top:2px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${metaParts}</div>` : ''}
                                ${b.subtitle ? `<div style="font-size:11px; color:var(--txt2); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(b.subtitle)}</div>` : ''}
                                ${b.link ? `<div style="font-size:11px; color:var(--teal); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(b.ctaText ? `${b.ctaText}: ` : '')}${esc(b.link)}</div>` : ''}
                                <div style="font-size:11px; color:var(--txt3); margin-top:2px;">الترتيب: ${Number(b.order) || 0}</div>
                            </div>
                            <button onclick="deleteBanner('${esc(b._id)}')" style="background:rgba(230,57,70,0.12); border:1px solid rgba(230,57,70,0.3); color:#ff6b6b; border-radius:7px; padding:6px 10px; cursor:pointer; font-size:13px; flex-shrink:0;">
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

