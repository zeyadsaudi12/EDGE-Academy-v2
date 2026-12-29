
function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

let _adminPlayStudyData = [];

async function loadAdminPlayStudy() {
    const tbody = document.getElementById('playstudy-players-tbody');
    if (!tbody) return;
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:35px; color:var(--txt3);"><i class="ti ti-loader fa-spin"></i> جاري تحميل السجلات...</td></tr>';

    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const res = await fetch(`${apiBase}/api/play-study/admin/players`);
        const data = await res.json();
        if (data.success) {
            _adminPlayStudyData = data.players || [];
            renderAdminPlayStudyTable(_adminPlayStudyData);
        } else {
            tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:30px; color:#ef4444;">تعذر تحميل السجلات</td></tr>';
        }
    } catch (err) {
        console.error('Failed to fetch admin play study data:', err);
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center; padding:30px; color:#ef4444;">خطأ في الاتصال بالخادم</td></tr>';
    }
}

function renderAdminPlayStudyTable(players) {
    const tbody = document.getElementById('playstudy-players-tbody');
    if (!tbody) return;

    if (!players || players.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:40px; color:var(--txt3); font-weight:700;">لا توجد سجلات مطابقة للبحث</td></tr>';
        return;
    }

    tbody.innerHTML = players.map(p => {
        const isBanned = p.isBanned;
        const playerIdArg = JSON.stringify(String(p.userId || '')).replace(/[<>&']/g, character => ({
            '<': '\\u003c', '>': '\\u003e', '&': '\\u0026', "'": '\\u0027'
        }[character]));
        const playerRecordArg = JSON.stringify(String(p.id || '')).replace(/[<>&']/g, character => ({
            '<': '\\u003c', '>': '\\u003e', '&': '\\u0026', "'": '\\u0027'
        }[character]));
        const playerNameArg = JSON.stringify(String(p.name || '')).replace(/[<>&']/g, character => ({
            '<': '\\u003c', '>': '\\u003e', '&': '\\u0026', "'": '\\u0027'
        }[character]));
        const statusBadge = isBanned 
            ? '<span style="background:rgba(239,68,68,0.15); color:#ef4444; border:1px solid #ef4444; padding:4px 10px; border-radius:50px; font-size:12px; font-weight:800;">🚫 محظور (غش)</span>'
            : '<span style="background:rgba(16,185,129,0.15); color:#10b981; border:1px solid #10b981; padding:4px 10px; border-radius:50px; font-size:12px; font-weight:800;">✅ حساب نشط</span>';

        return `
            <tr style="border-bottom:1px solid var(--border2); transition:background 0.2s;">
                <td style="padding:14px 18px;">
                    <div style="font-weight:800; color:var(--txt1);">${escapeHtml(p.name)}</div>
                    <small style="color:var(--txt3); font-family:monospace;">${escapeHtml(p.phone)}</small>
                </td>
                <td style="padding:14px 18px; color:var(--txt2); font-weight:700;">${escapeHtml(p.grade)}</td>
                <td style="padding:14px 18px;">
                    <span style="font-size:1.15rem; font-weight:900; color:#f59e0b;">${p.points}</span>
                    <small style="color:var(--txt3); font-weight:700;"> نقطة</small>
                </td>
                <td style="padding:14px 18px;">
                    <span style="font-weight:800; color:${p.dailyEnergy > 0 ? '#10b981' : '#ef4444'};">${p.dailyEnergy} / 4</span>
                </td>
                <td style="padding:14px 18px; font-weight:700; color:var(--txt2);">
                    <div>🥇 ${p.perfectWins} مرة</div>
                    <small style="color:#0ea5e9; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-top:3px;">
                        🤖 روبوت EDGE: ${p.edgeRobotFinds || 0}
                    </small>
                </td>
                <td style="padding:14px 18px;">
                    ${statusBadge}
                </td>
                <td style="padding:14px 18px; text-align:center;">
                    <div style="display:inline-flex; align-items:center; gap:8px;">
                        <!-- تعديل نقاط اللعبة -->
                        <button onclick='adminPromptAdjustPoints(${playerIdArg}, ${playerNameArg}, ${Number(p.points) || 0})' class="edge-button edge-button--secondary btn-ghost" style="padding:6px 10px; font-size:12px; border:1px solid var(--border2);" title="إضافة أو خصم نقاط Play & Study">
                            <i class="ti ti-device-gamepad" style="color:#f59e0b;"></i> نقاط اللعبة
                        </button>
                        <!-- استعادة الطاقة -->
                        <button ${p.hasRecord ? `onclick='adminResetPlayerEnergy(${playerRecordArg}, ${playerNameArg})'` : 'disabled title="يتاح بعد إنشاء سجل Play & Study للطالب"'} class="edge-button edge-button--secondary btn-ghost" style="padding:6px 10px; font-size:12px; border:1px solid var(--border2);" title="إعادة شحن المحاولات">
                            <i class="ti ti-bolt" style="color:#3b82f6;"></i> طاقة
                        </button>

                        <!-- حظر أو فك الحظر -->
                        ${!p.hasRecord
                            ? '<button class="edge-button edge-button--secondary btn-ghost" disabled title="يتاح بعد إنشاء سجل Play & Study للطالب" style="padding:6px 12px; font-size:12px;">حظر</button>'
                            : isBanned
                            ? `<button onclick='adminTogglePlayerBan(${playerRecordArg}, false, ${playerNameArg})' class="edge-button edge-button--primary btn-primary" style="background:#10b981; padding:6px 12px; font-size:12px;">فك الحظر</button>`
                            : `<button onclick='adminTogglePlayerBan(${playerRecordArg}, true, ${playerNameArg})' class="edge-button edge-button--primary btn-primary" style="background:#ef4444; padding:6px 12px; font-size:12px;"><i class="ti ti-ban"></i> حظر الغش</button>`
                        }
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function filterAdminPlayStudy() {
    const q = (document.getElementById('playstudy-search-input')?.value || '').trim().toLowerCase();
    const status = document.getElementById('playstudy-filter-status')?.value || 'ALL';

    const filtered = _adminPlayStudyData.filter(p => {
        const matchesQ = !q || (p.name && p.name.toLowerCase().includes(q)) || (p.phone && p.phone.includes(q));
        const matchesStatus = status === 'ALL' || (status === 'BANNED' && p.isBanned) || (status === 'ACTIVE' && !p.isBanned);
        return matchesQ && matchesStatus;
    });

    renderAdminPlayStudyTable(filtered);
}

async function adminTogglePlayerBan(recordId, banState, playerName) {
    let reason = '';
    if (banState) {
        const res = await Swal.fire({
            title: `حظر الطالب: ${escapeCardHtml(playerName)}`,
            text: 'هل أنت متأكد من حظر هذا الطالب من نظام Play & Study وإيقاف اللعبة عنده؟',
            input: 'text',
            inputValue: 'لقد تم حظرك بسبب الغش!',
            inputLabel: 'رسالة وسبب الحظر التي ستظهر له:',
            showCancelButton: true,
            confirmButtonText: 'نعم، احظره الآن',
            cancelButtonText: 'إلغاء',
            confirmButtonColor: '#ef4444'
        });
        if (!res.isConfirmed) return;
        reason = res.value || 'لقد تم حظرك بسبب الغش!';
    } else {
        const res = await Swal.fire({
            title: `فك حظر الطالب: ${escapeCardHtml(playerName)}`,
            text: 'هل تريد السماح للطالب بالدخول لنظام Play & Study واللعب مجدداً؟',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'فك الحظر',
            cancelButtonText: 'إلغاء'
        });
        if (!res.isConfirmed) return;
    }

    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const res = await fetch(`${apiBase}/api/play-study/admin/toggle-ban`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ recordId, isBanned: banState, reason })
        });
        const data = await res.json();
        if (data.success) {
            Swal.fire({ icon: 'success', title: data.message, timer: 1500, showConfirmButton: false });
            loadAdminPlayStudy();
        } else {
            Swal.fire({ icon: 'error', title: 'خطأ', text: data.message });
        }
    } catch (err) {
        console.error('Toggle ban error:', err);
    }
}

async function adminPromptAdjustPoints(userId, playerName, currentPoints) {
    const safePlayerName = escapeCardHtml(playerName);
    const res = await Swal.fire({
        title: `تعديل نقاط ${safePlayerName}`,
        html: `
            <p style="margin-bottom:12px;">رصيد نقاط اللعبة الحالي: <b style="color:#f59e0b; font-size:1.2rem;">${Number(currentPoints) || 0} نقطة</b></p>
            <select id="admin-points-operation" class="swal2-select" style="width:100%; margin:0 0 10px;">
                <option value="add">إضافة نقاط</option>
                <option value="deduct">خصم نقاط</option>
                <option value="set">تحديد الرصيد</option>
            </select>
            <input id="admin-points-amount" class="swal2-input" type="number" min="0" max="1000000" step="1" value="100" placeholder="عدد النقاط" style="width:100%; margin:0;">
        `,
        showCancelButton: true,
        confirmButtonText: 'تنفيذ التعديل',
        cancelButtonText: 'إلغاء',
        preConfirm: () => {
            const operation = document.getElementById('admin-points-operation')?.value;
            const amount = Number(document.getElementById('admin-points-amount')?.value);
            if (!Number.isSafeInteger(amount) || amount < (operation === 'set' ? 0 : 1) || amount > 1000000) {
                Swal.showValidationMessage('أدخل عدد نقاط صحيحًا. الخصم والإضافة يبدأان من نقطة واحدة، ويمكن ضبط الرصيد على صفر.');
                return false;
            }
            return { operation, amount };
        }
    });

    if (!res.isConfirmed) return;

    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const resApi = await fetch(`${apiBase}/api/play-study/admin/adjust-points`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, operation: res.value.operation, amount: res.value.amount })
        });
        const data = await resApi.json();
        if (data.success) {
            Swal.fire({ icon: 'success', title: 'تم تعديل النقاط بنجاح!', timer: 1500, showConfirmButton: false });
            loadAdminPlayStudy();
        } else {
            Swal.fire({ icon: 'error', title: 'خطأ', text: data.message });
        }
    } catch (err) {
        console.error('Adjust points error:', err);
    }
}

async function adminResetPlayerEnergy(recordId, playerName) {
    const res = await Swal.fire({
        title: `إعادة شحن محاولات ${escapeCardHtml(playerName)}`,
        text: 'هل تريد إعادة شحن طاقة الطالب إلى 4 محاولات كاملة لليوم؟',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'شحن الطاقة (4/4)',
        cancelButtonText: 'إلغاء'
    });

    if (!res.isConfirmed) return;

    try {
        const apiBase = typeof API !== 'undefined' ? API : '';
        const resApi = await fetch(`${apiBase}/api/play-study/admin/reset-energy`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ recordId })
        });
        const data = await resApi.json();
        if (data.success) {
            Swal.fire({ icon: 'success', title: 'تمت إعادة شحن المحاولات بنجاح!', timer: 1500, showConfirmButton: false });
            loadAdminPlayStudy();
        } else {
            Swal.fire({ icon: 'error', title: 'خطأ', text: data.message });
        }
    } catch (err) {
        console.error('Reset energy error:', err);
    }
}
