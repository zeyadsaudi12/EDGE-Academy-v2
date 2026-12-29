/* =========================================================
 * EDGE Academy — Admin Student 360 Profile Module
 * Extracted from admin/core.js
 * ========================================================= */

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

        
