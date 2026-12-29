/* =========================================================
 * EDGE Academy — Admin Wallet & Deposits Module
 * Extracted from admin/core.js
 * ========================================================= */

            let _walletDepositStatus = 'pending';

            function walletAdminFetch(path, options = {}) {
                const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
                const headers = new Headers(options.headers || {});
                if (token) headers.set('Authorization', `Bearer ${token}`);
                return fetch(`${API}/api/wallet${path}`, {
                    ...options,
                    credentials: 'include',
                    cache: 'no-store',
                    headers
                });
            }

            window.loadWalletDeposits = async function () {
                const body = document.getElementById('wallet-deposits-table-body');
                if (!body) return;
                body.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--txt3)">جاري تحميل الطلبات...</td></tr>';
                try {
                    const response = await walletAdminFetch(`/admin/deposits?status=${encodeURIComponent(_walletDepositStatus)}`);
                    const data = await response.json();
                    if (!response.ok || !data.success) throw new Error(data.message || 'تعذر تحميل طلبات الشحن.');
                    const deposits = data.deposits || [];
                    const pendingCount = document.getElementById('nav-wallet-pending-count');
                    if (pendingCount) {
                        const pending = _walletDepositStatus === 'pending' ? deposits.length : deposits.filter(item => item.status === 'pending').length;
                        pendingCount.textContent = String(pending);
                    }
                    if (!deposits.length) {
                        body.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--txt3)">لا توجد طلبات بهذه الحالة.</td></tr>';
                        return;
                    }
                    const statusLabels = { pending: 'قيد المراجعة', approved: 'مقبول', rejected: 'مرفوض' };
                    const methodLabels = { wallet: 'محفظة إلكترونية', instapay: 'InstaPay' };
                    body.innerHTML = deposits.map(deposit => {
                        const id = escapeHtml(deposit.id);
                        const student = deposit.student || {};
                        const actions = deposit.status === 'pending' ? `
                            <div style="display:flex;gap:6px;flex-wrap:wrap">
                                <button class="topbar-btn primary" type="button" onclick="reviewWalletDeposit('${id}','approve')">اعتماد</button>
                                <button class="topbar-btn" type="button" onclick="reviewWalletDeposit('${id}','reject')">رفض</button>
                            </div>` : `<span class="badge badge-blue">${statusLabels[deposit.status] || 'غير معروف'}</span>`;
                        return `<tr>
                            <td>${escapeHtml(new Date(deposit.createdAt).toLocaleString('ar-EG'))}</td>
                            <td><strong>${escapeHtml(student.name || 'طالب')}</strong><div style="font-size:11px;color:var(--txt3)">${escapeHtml(student.phone || '—')}</div></td>
                            <td>${methodLabels[deposit.method] || '—'}<div style="direction:ltr;text-align:right;font-size:12px">${escapeHtml(deposit.senderPhone)}</div></td>
                            <td><strong>${Number(deposit.amount).toLocaleString('ar-EG')} ج.م</strong></td>
                            <td><button class="topbar-btn" type="button" onclick="viewWalletProof('${id}')">عرض الإيصال</button></td>
                            <td>${deposit.status === 'rejected' ? escapeHtml(deposit.adminNote || '—') : (statusLabels[deposit.status] || '—')}</td>
                            <td>${actions}</td>
                        </tr>`;
                    }).join('');
                } catch (error) {
                    console.error('Failed to load wallet deposits:', error);
                    body.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--accent2)">${escapeHtml(error.message || 'تعذر تحميل الطلبات.')}</td></tr>`;
                    toast(error.message || 'تعذر تحميل طلبات الشحن.', 'error');
                }
            };

            window.setWalletDepositStatus = function (status) {
                _walletDepositStatus = status;
                loadWalletDeposits();
            };

            window.viewWalletProof = async function (id) {
                try {
                    const response = await walletAdminFetch(`/deposits/${encodeURIComponent(id)}/proof`);
                    if (!response.ok) {
                        const data = await response.json().catch(() => ({}));
                        throw new Error(data.message || 'تعذر تحميل صورة الإيصال.');
                    }
                    const imageUrl = URL.createObjectURL(await response.blob());
                    await Swal.fire({
                        title: 'إيصال التحويل',
                        imageUrl,
                        imageAlt: 'صورة إيصال التحويل',
                        showConfirmButton: false,
                        showCloseButton: true,
                        didClose: () => URL.revokeObjectURL(imageUrl)
                    });
                } catch (error) {
                    toast(error.message || 'تعذر عرض الإيصال.', 'error');
                }
            };

            window.reviewWalletDeposit = async function (id, decision) {
                let note = '';
                if (decision === 'approve') {
                    const result = await Swal.fire({
                        title: 'اعتماد طلب الشحن؟',
                        text: 'سيُضاف المبلغ إلى رصيد الطالب.',
                        icon: 'question',
                        showCancelButton: true,
                        confirmButtonText: 'اعتماد وإضافة الرصيد',
                        cancelButtonText: 'إلغاء',
                        confirmButtonColor: '#16845b'
                    });
                    if (!result.isConfirmed) return;
                } else {
                    const result = await Swal.fire({
                        title: 'سبب رفض الطلب',
                        input: 'textarea',
                        inputPlaceholder: 'اكتب السبب الذي سيظهر للطالب',
                        inputValidator: value => value?.trim() ? undefined : 'اكتب سبب الرفض.',
                        showCancelButton: true,
                        confirmButtonText: 'رفض الطلب',
                        cancelButtonText: 'إلغاء',
                        confirmButtonColor: '#c62828'
                    });
                    if (!result.isConfirmed) return;
                    note = result.value.trim();
                }

                try {
                    const response = await walletAdminFetch(`/admin/deposits/${encodeURIComponent(id)}/review`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ decision, note })
                    });
                    const data = await response.json();
                    if (!response.ok || !data.success) throw new Error(data.message || 'تعذرت مراجعة الطلب.');
                    toast(decision === 'approve' ? 'تم اعتماد التحويل وإضافة الرصيد.' : 'تم رفض الطلب.', 'success');
                    await loadWalletDeposits();
                } catch (error) {
                    toast(error.message || 'تعذرت مراجعة الطلب.', 'error');
                }
            };

