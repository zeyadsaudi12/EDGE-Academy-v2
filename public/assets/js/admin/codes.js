/* =========================================================
 * EDGE Academy — Admin Codes Management Module
 * Extracted from admin/core.js (uses shared globals from core.js)
 * ========================================================= */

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
                        teacherSel.innerHTML += `<option value="${escapeAdminHtml(t._id)}">${escapeAdminHtml(t.name)}</option>`;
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
                    videoSel.innerHTML += `<option value="${escapeAdminHtml(v._id)}" ${isSelected}>${escapeAdminHtml(v.title)}</option>`;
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
                    const safeCode = escapeAdminHtml(c.code || '');
                    const safeVideoTitle = escapeAdminHtml(c.videoTitle || '—');
                    const safeId = escapeAdminHtml(c._id || '');
                    return `<div class="code-row">
                <div class="code-mono">${safeCode}</div>
                <div class="code-details" style="flex:1">
                    <div style="font-size:12px;color:var(--txt2)">${safeVideoTitle}</div>
                    <div style="font-size:11px;color:var(--txt3);margin-top:2px">${Number(c.value) || 0} جنيه</div>
                </div>
                <div class="code-usage" style="display:flex;flex-direction:column;align-items:center;gap:4px">
                    <div class="view-pips">${pips}</div>
                    <div style="font-size:10px;color:var(--txt3)">${views}/1 مشاهدة</div>
                </div>
                <span class="badge code-status ${isUsed ? 'badge-green' : 'badge-gray'}">${isUsed ? 'مفعّل' : 'جديد'}</span>
                <div class="action-btns">
                    <button class="action-btn" onclick="toggleCode('${safeId}')" title="${isUsed ? 'إلغاء التفعيل' : 'تفعيل'}">
                        <i class="ti ${isUsed ? 'ti-toggle-right' : 'ti-toggle-left'}"></i>
                    </button>
                    <button class="action-btn danger" onclick="confirmDeleteCode('${safeId}','${safeCode}')" title="حذف">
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
