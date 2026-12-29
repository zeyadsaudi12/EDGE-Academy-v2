function renderOverviewTable(){const i=document.getElementById("overview-users-table"),t=[..._users].slice(-5).reverse();if(!t.length){i.innerHTML='<tr><td colspan="4" style="text-align:center; padding:30px; color:var(--txt3)">لا يوجد طلاب مسجلون</td></tr>';return}i.innerHTML=t.map(e=>`
            <tr>
                <td><div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle">${escapeAdminHtml((e.firstName||"؟")[0])}</div>
                    <span>${escapeAdminHtml(e.firstName||"")} ${escapeAdminHtml(e.lastName||"")}</span>
                </div></td>
                <td style="direction:ltr">${escapeAdminHtml(e.phone||"—")}</td>
                <td><span class="badge badge-blue">${escapeAdminHtml(e.grade||"—")}</span></td>
                <td>${escapeAdminHtml(e.governorate||"—")}</td>
            </tr>
        `).join("")}function renderUsersTable(){document.getElementById("users-count-label").textContent=`${_users.length} طالب مسجل`,filterUsers(_userFilter)}function filterUsers(i){_userFilter=i,applyUserFilters()}function filterUsersByGrade(i){_gradeFilter=i,applyUserFilters()}function applyUserFilters(){const i=document.getElementById("users-table-body");let t=[..._users];if(_gradeFilter==="__university__"?t=t.filter(e=>e.educationType==="university"):_gradeFilter&&(t=t.filter(e=>e.educationType!=="university"&&e.grade===_gradeFilter)),_userFilter){const e=_userFilter.toLowerCase();t=t.filter(n=>(n.firstName+" "+n.lastName).toLowerCase().includes(e)||(n.phone||"").includes(e)||(n.username||"").toLowerCase().includes(e)||(n.university||"").toLowerCase().includes(e)||(n.parentPhone||"").includes(e)||(n.nationalId||"").includes(e))}if(!t.length){i.innerHTML='<tr><td colspan="6" style="text-align:center;padding:40px;color:var(--txt3)">لا توجد نتائج</td></tr>';return}i.innerHTML=t.map(e=>`
            <tr>
                <td style="cursor:pointer" onclick="openStudentFullProfile('${escapeAdminHtml(e._id)}')">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar-circle" style="background:linear-gradient(135deg,#3b82f6,#2563eb);color:#fff">${escapeAdminHtml((e.firstName||"؟")[0])}</div>
                    <div>
                        <div style="font-weight:600;color:var(--txt)">${escapeAdminHtml(e.firstName||"")} ${escapeAdminHtml(e.lastName||"")}</div>
                        <div style="font-size:11px;color:var(--txt3)">${escapeAdminHtml(e.username||"")}</div>
                    </div>
                  </div>
                </td>
                <td style="direction:ltr;font-family:monospace">${escapeAdminHtml(e.phone||"—")}</td>
                <td><span class="badge badge-blue">${e.educationType==="university"?"طالب جامعي":escapeAdminHtml(e.grade||"—")}</span>${e.educationType==="university"&&e.university?`<div style="font-size:11px;color:var(--txt3);margin-top:4px">${escapeAdminHtml(e.university)}</div>`:""}</td>
                <td>${escapeAdminHtml(e.governorate||"—")}</td>
                <td>${escapeAdminHtml(e.section||"—")}</td>
                <td><div class="action-btns">
                    <button class="action-btn" onclick="openStudentFullProfile('${escapeAdminHtml(e._id)}')" title="ملف الطالب الشامل" style="background:#2563eb;color:#fff;"><i class="ti ti-chart-bar"></i></button>
                    <button class="action-btn warning" onclick="showUserDevices('${escapeAdminHtml(e._id)}','${escapeAdminHtml(`${e.firstName||""} ${e.lastName||""}`.trim())}')" title="الأجهزة المرتبطة" style="background-color: var(--warning);"><i class="ti ti-device-mobile"></i></button>
                    <button class="action-btn danger" onclick="confirmDeleteUser('${escapeAdminHtml(e._id)}','${escapeAdminHtml(e.firstName||"")}')" title="حذف"><i class="ti ti-trash"></i></button>
                </div></td>
            </tr>
        `).join("")}function confirmDeleteUser(i,t){showModal("حذف الطالب",`هل تريد حذف الطالب "${t}"؟ لا يمكن التراجع.`,()=>{fetch(`${API}/api/users/${i}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?(toast("تم حذف الطالب","success"),loadAll()):toast("فشل الحذف: "+e.message,"error")}).catch(()=>toast("خطأ في الاتصال","error"))})}window.showUserDevices=async function(i,t){const e=_users.find(s=>s._id===i);if(!e){toast("الطالب غير موجود","error");return}const n=e.devices||[],r=escapeAdminHtml(t||"");if(n.length===0){Swal.fire({title:"الأجهزة المرتبطة بـ "+r,html:`<p style="color: var(--txt3); margin: 20px 0; font-family:'Cairo';">لا توجد أجهزة مرتبطة بهذا الحساب حالياً.</p>`,confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"});return}let a=`
                    <div style="text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">
                        <p style="margin-bottom: 15px; color: var(--txt3); font-size: 13px;">الحد الأقصى المسموح به: <b style="color: var(--accent);">جهازين</b></p>
                        <div style="display: flex; flex-direction: column; gap: 12px;">
                `;n.forEach(s=>{const l=s.lastUsed?new Date(s.lastUsed).toLocaleString("ar-EG"):"غير متوفر";a+=`
                        <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 12px; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                            <div style="text-align: right;">
                                <div style="font-weight: 700; color: var(--txt); font-size: 13px;"><i class="ti ti-device-mobile" style="margin-left: 5px; color: var(--accent);"></i>${escapeAdminHtml(s.deviceName||"جهاز غير معروف")}</div>
                                <div style="font-size: 11px; color: var(--txt3); margin-top: 4px;">IP: ${escapeAdminHtml(s.ip||"—")} <span style="margin: 0 4px; color:var(--border)">|</span> آخر نشاط: ${escapeAdminHtml(l)}</div>
                            </div>
                            <button onclick="unlinkDevice('${escapeAdminHtml(i)}', '${escapeAdminHtml(s.deviceId)}')" style="background: #e74c3c; font-family: 'Cairo'; font-size: 11px; padding: 6px 12px; border-radius: 6px; border: none; color: #fff; cursor: pointer; display: flex; align-items: center; gap: 4px; transition: opacity 0.2s;">
                                <i class="ti ti-trash"></i> إلغاء الربط
                            </button>
                        </div>
                    `}),a+=`
                        </div>
                    </div>
                `,Swal.fire({title:"الأجهزة المرتبطة بـ "+r,html:a,showConfirmButton:!1,showCancelButton:!0,cancelButtonText:"إغلاق",cancelButtonColor:"#95a5a6"})},window.unlinkDevice=async function(i,t){Swal.fire({title:"هل أنت متأكد؟",text:"سيتم إلغاء ربط هذا الجهاز وتدوين خروج الطالب تلقائياً إذا كان متصلاً حالياً منه.",icon:"warning",showCancelButton:!0,confirmButtonColor:"#e74c3c",cancelButtonColor:"#95a5a6",confirmButtonText:"نعم، قم بإلغاء الربط",cancelButtonText:"إلغاء"}).then(async e=>{if(e.isConfirmed)try{const n=await fetch(`${API}/api/users/${i}/devices/${t}`,{method:"DELETE"}),r=await n.json();n.ok?(toast("تم إلغاء ربط الجهاز بنجاح","success"),Swal.close(),loadAll()):toast(r.message||"حدث خطأ أثناء إلغاء الربط","error")}catch(n){console.error(n),toast("خطأ في الاتصال بالخادم","error")}})};
