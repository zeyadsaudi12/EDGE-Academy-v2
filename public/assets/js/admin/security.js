/* EDGE Academy — Admin Security Violations Module (extracted from admin/core.js) */

            function renderViolationsTable() {
        const container = document.getElementById('violations-list');
        if (!container) return;

        container.innerHTML = `
            <div class="table-header">
                <div>
                    <h3>🚨 محاولات الاختراق والتسجيل المرصودة</h3>
                    <p>${_violations.length} محاولة مرصودة ومسجلة في حسابات الطلاب</p>
                </div>
                <button class="topbar-btn" onclick="clearAllViolations()" style="border-color: rgba(230,57,70,0.4); color: var(--accent2);">
                    <i class="ti ti-trash"></i> مسح السجل بالكامل
                </button>
            </div>
        `;

        if (_violations.length === 0) {
            container.innerHTML += `
                <div class="empty-state">
                    <i class="ti ti-shield-check" style="color: var(--green);"></i>
                    <p>سجل الاختراقات نظيف. لا توجد محاولات تلاعب حالياً بالمنصة.</p>
                </div>`;
            return;
        }

        let tableHTML = `
            <div class="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>الطالب (الاسم والهاتف)</th>
                            <th>المحاضرة المستهدفة</th>
                            <th>نوع الاختراق / الأداة</th>
                            <th>التوقيت</th>
                            <th>حجم الشاشة</th>
                            <th>الإجراءات السريعة</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        _violations.forEach(v => {
            const dateStr = new Date(v.timestamp).toLocaleString('ar-EG');
            tableHTML += `
                <tr>
                    <td>
                        <strong style="color: var(--txt);">${v.studentName || 'طالب مجهول'}</strong>
                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${v.studentPhone || '—'}</div>
                    </td>
                    <td style="font-weight: 700; color: var(--txt);">${v.videoTitle || '—'}</td>
                    <td>
                        <span class="badge badge-red" style="font-size: 11px; font-weight: 800; padding: 4px 10px;">
                            ${v.reason || 'محاولة تصوير'}
                        </span>
                    </td>
                    <td style="font-size: 12px; color: var(--txt2);">${dateStr}</td>
                    <td style="font-size: 12px; font-family: monospace; color: var(--txt3);">${v.screenSize || '—'}</td>
                    <td>
                        <button onclick="unlockStudentVideo('${v.studentPhone}', '${v.videoId}', this)" class="topbar-btn" style="background: rgba(44,167,114,0.12); color: var(--green); border-color: rgba(44,167,114,0.3); font-weight: 700; padding: 6px 14px; font-size: 12px; font-family: inherit;">
                            🔓 إلغاء الحظر وتفعيل الفيديو
                        </button>
                    </td>
                </tr>
            `;
        });

        tableHTML += `
                    </tbody>
                </table>
            </div>
        `;

        container.innerHTML += tableHTML;
    }

    async function unlockStudentVideo(studentPhone, videoId, btnElement) {
        if (!confirm('تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟')) return;

        if (btnElement) {
            btnElement.disabled = true;
            btnElement.textContent = 'جاري الفتح...';
        }

        try {
            const res = await fetch(`${API}/api/security/unlock`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ studentPhone, videoId })
            });
            const data = await res.json();
            if (data.success) {
                toast('✅ تم إلغاء حظر المحاضرة بنجاح وإعادة تفعيلها للطالب!', 'success');
                loadAll(); 
            } else {
                toast('❌ خطأ: ' + (data.message || 'فشل إلغاء الحظر'), 'error');
                if (btnElement) {
                    btnElement.disabled = false;
                    btnElement.textContent = '🔓 إلغاء الحظر وتفعيل الفيديو';
                }
            }
        } catch (err) {
            toast('❌ خطأ في الاتصال بالخادم لإجراء فك الحظر الإداري', 'error');
            if (btnElement) {
                btnElement.disabled = false;
                btnElement.textContent = '🔓 إلغاء الحظر وتفعيل الفيديو';
            }
        }
    }

    async function clearAllViolations() {
        if (!confirm('تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟')) return;

        try {
            const res = await fetch(`${API}/api/security/reports`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
                toast('✅ تم مسح السجل الأمني بنجاح', 'success');
                loadAll();
            }
        } catch (err) {
            console.error(err);
        }
    }


