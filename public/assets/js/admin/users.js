/* =========================================================
 * EDGE Academy — Admin Overview, Users & Devices Module
 * Extracted from admin/core.js (uses shared globals from core.js)
 * ========================================================= */

            // ===== OVERVIEW TABLE =====
            function renderOverviewTable() {
                const tb = document.getElementById('overview-users-table');
                const recent = [..._users].slice(-5).reverse();
                if (!recent.length) {
                    tb.innerHTML = '<tr><td colspan="4" style="text-align:center; padding:30px; color:var(--txt3)">لا يوجد طلاب مسجلون</td></tr>';
                    return;
                }
                tb.innerHTML = recent.map(u => `
            <tr>
                <td><div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle">${escapeAdminHtml((u.firstName || '؟')[0])}</div>
                    <span>${escapeAdminHtml(u.firstName || '')} ${escapeAdminHtml(u.lastName || '')}</span>
                </div></td>
                <td style="direction:ltr">${escapeAdminHtml(u.phone || '—')}</td>
                <td><span class="badge badge-blue">${escapeAdminHtml(u.grade || '—')}</span></td>
                <td>${escapeAdminHtml(u.governorate || '—')}</td>
            </tr>
        `).join('');
            }

            // ===== USERS TABLE =====
            function renderUsersTable() {
                document.getElementById('users-count-label').textContent = `${_users.length} طالب مسجل`;
                filterUsers(_userFilter);
            }

            function filterUsers(q) {
                _userFilter = q;
                applyUserFilters();
            }

            function filterUsersByGrade(g) {
                _gradeFilter = g;
                applyUserFilters();
            }

            function applyUserFilters() {
                const tb = document.getElementById('users-table-body');
                let list = [..._users];
                if (_gradeFilter === '__university__') list = list.filter(u => u.educationType === 'university');
                else if (_gradeFilter) list = list.filter(u => u.educationType !== 'university' && u.grade === _gradeFilter);
                if (_userFilter) {
                    const q = _userFilter.toLowerCase();
                    list = list.filter(u =>
                        (u.firstName + ' ' + u.lastName).toLowerCase().includes(q) ||
                        (u.phone || '').includes(q) ||
                        (u.username || '').toLowerCase().includes(q) ||
                        (u.university || '').toLowerCase().includes(q) ||
                        (u.parentPhone || '').includes(q) ||
                        (u.nationalId || '').includes(q)
                    );
                }
                if (!list.length) {
                    tb.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--txt3)">لا توجد نتائج</td></tr>';
                    return;
                }
                tb.innerHTML = list.map(u => `
            <tr>
                <td style="cursor:pointer" onclick="openStudentFullProfile('${escapeAdminHtml(u._id)}')">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle" style="background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff">${escapeAdminHtml((u.firstName || '؟')[0])}</div>
                    <div>
                        <div style="font-weight:600;color:var(--txt)">${escapeAdminHtml(u.firstName || '')} ${escapeAdminHtml(u.lastName || '')}</div>
                        <div style="font-size:11px;color:var(--txt3)">${escapeAdminHtml(u.username || '')}</div>
                    </div>
                  </div>
                </td>
                <td style="direction:ltr;font-family:monospace">${escapeAdminHtml(u.phone || '—')}</td>
                <td><span class="badge badge-blue">${u.educationType === 'university' ? 'طالب جامعي' : escapeAdminHtml(u.grade || '—')}</span>${u.educationType === 'university' && u.university ? `<div style="font-size:11px;color:var(--txt3);margin-top:4px">${escapeAdminHtml(u.university)}</div>` : ''}</td>
                <td>${escapeAdminHtml(u.governorate || '—')}</td>
                <td>${escapeAdminHtml(u.section || '—')}</td>
                <td><div class="action-btns">
                    <button class="action-btn" onclick="openStudentFullProfile('${escapeAdminHtml(u._id)}')" title="ملف الطالب الشامل" style="background:#2563eb;color:#fff;"><i class="ti ti-chart-bar"></i></button>
                    <button class="action-btn warning" onclick="showUserDevices('${escapeAdminHtml(u._id)}','${escapeAdminHtml(`${u.firstName || ''} ${u.lastName || ''}`.trim())}')" title="الأجهزة المرتبطة" style="background-color: var(--warning);"><i class="ti ti-device-mobile"></i></button>
                    <button class="action-btn danger" onclick="confirmDeleteUser('${escapeAdminHtml(u._id)}','${escapeAdminHtml(u.firstName || '')}')" title="حذف"><i class="ti ti-trash"></i></button>
                </div></td>
            </tr>
        `).join('');
            }

            function confirmDeleteUser(id, name) {
                showModal('حذف الطالب', `هل تريد حذف الطالب "${name}"؟ لا يمكن التراجع.`, () => {
                    fetch(`${API}/api/users/${id}`, { method: 'DELETE' })
                        .then(r => r.json()).then(d => {
                            if (d.success) { toast('تم حذف الطالب', 'success'); loadAll(); }
                            else toast('فشل الحذف: ' + d.message, 'error');
                        }).catch(() => toast('خطأ في الاتصال', 'error'));
                });
            }

            window.showUserDevices = async function(userId, userName) {
                const user = _users.find(u => u._id === userId);
                if (!user) {
                    toast('الطالب غير موجود', 'error');
                    return;
                }

                const devices = user.devices || [];
                const safeUserName = escapeAdminHtml(userName || '');
                if (devices.length === 0) {
                    Swal.fire({
                        title: 'الأجهزة المرتبطة بـ ' + safeUserName,
                        html: '<p style="color: var(--txt3); margin: 20px 0; font-family:\'Cairo\';">لا توجد أجهزة مرتبطة بهذا الحساب حالياً.</p>',
                        confirmButtonText: 'حسناً',
                        confirmButtonColor: '#e74c3c'
                    });
                    return;
                }

                let htmlContent = `
                    <div style="text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">
                        <p style="margin-bottom: 15px; color: var(--txt3); font-size: 13px;">الحد الأقصى المسموح به: <b style="color: var(--accent);">جهازين</b></p>
                        <div style="display: flex; flex-direction: column; gap: 12px;">
                `;

                devices.forEach(dev => {
                    const lastActiveStr = dev.lastUsed ? new Date(dev.lastUsed).toLocaleString('ar-EG') : 'غير متوفر';
                    htmlContent += `
                        <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                            <div style="text-align: right;">
                                <div style="font-weight: 700; color: var(--txt); font-size: 13px;"><i class="ti ti-device-mobile" style="margin-left: 5px; color: var(--accent);"></i>${escapeAdminHtml(dev.deviceName || 'جهاز غير معروف')}</div>
                                <div style="font-size: 11px; color: var(--txt3); margin-top: 4px;">IP: ${escapeAdminHtml(dev.ip || '—')} <span style="margin: 0 4px; color:var(--border)">|</span> آخر نشاط: ${escapeAdminHtml(lastActiveStr)}</div>
                            </div>
                            <button onclick="unlinkDevice('${escapeAdminHtml(userId)}', '${escapeAdminHtml(dev.deviceId)}')" style="background: #e74c3c; font-family: 'Cairo'; font-size: 11px; padding: 6px 12px; border-radius: 6px; border: none; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 4px; transition: opacity 0.2s;">
                                <i class="ti ti-trash"></i> إلغاء الربط
                            </button>
                        </div>
                    `;
                });

                htmlContent += `
                        </div>
                    </div>
                `;

                Swal.fire({
                    title: 'الأجهزة المرتبطة بـ ' + safeUserName,
                    html: htmlContent,
                    showConfirmButton: false,
                    showCancelButton: true,
                    cancelButtonText: 'إغلاق',
                    cancelButtonColor: '#95a5a6'
                });
            };

            window.unlinkDevice = async function(userId, deviceId) {
                Swal.fire({
                    title: 'هل أنت متأكد؟',
                    text: "سيتم إلغاء ربط هذا الجهاز وتدوين خروج الطالب تلقائياً إذا كان متصلاً حالياً منه.",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#e74c3c',
                    cancelButtonColor: '#95a5a6',
                    confirmButtonText: 'نعم، قم بإلغاء الربط',
                    cancelButtonText: 'إلغاء'
                }).then(async (result) => {
                    if (result.isConfirmed) {
                        try {
                            const res = await fetch(`${API}/api/users/${userId}/devices/${deviceId}`, {
                                method: 'DELETE'
                            });
                            const data = await res.json();
                            if (res.ok) {
                                toast('تم إلغاء ربط الجهاز بنجاح', 'success');
                                Swal.close();
                                loadAll(); // Reload all to update local lists
                            } else {
                                toast(data.message || 'حدث خطأ أثناء إلغاء الربط', 'error');
                            }
                        } catch (err) {
                            console.error(err);
                            toast('خطأ في الاتصال بالخادم', 'error');
                        }
                    }
                });
            };
