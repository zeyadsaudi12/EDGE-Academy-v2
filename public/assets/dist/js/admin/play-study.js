function escapeHtml(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}let _adminPlayStudyData=[];async function loadAdminPlayStudy(){const e=document.getElementById("playstudy-players-tbody");if(e){e.innerHTML='<tr><td colspan="8" style="text-align:center; padding:35px; color:var(--txt3);"><i class="ti ti-loader fa-spin"></i> جاري تحميل السجلات...</td></tr>';try{const n=await(await fetch(`${typeof API<"u"?API:""}/api/play-study/admin/players`)).json();n.success?(_adminPlayStudyData=n.players||[],renderAdminPlayStudyTable(_adminPlayStudyData)):e.innerHTML='<tr><td colspan="8" style="text-align:center; padding:30px; color:#ef4444;">تعذر تحميل السجلات</td></tr>'}catch(a){console.error("Failed to fetch admin play study data:",a),e.innerHTML='<tr><td colspan="8" style="text-align:center; padding:30px; color:#ef4444;">خطأ في الاتصال بالخادم</td></tr>'}}}function renderAdminPlayStudyTable(e){const a=document.getElementById("playstudy-players-tbody");if(a){if(!e||e.length===0){a.innerHTML='<tr><td colspan="7" style="text-align:center; padding:40px; color:var(--txt3); font-weight:700;">لا توجد سجلات مطابقة للبحث</td></tr>';return}a.innerHTML=e.map(t=>{const n=t.isBanned,o=JSON.stringify(String(t.userId||"")).replace(/[<>&']/g,r=>({"<":"\\u003c",">":"\\u003e","&":"\\u0026","'":"\\u0027"})[r]),i=JSON.stringify(String(t.id||"")).replace(/[<>&']/g,r=>({"<":"\\u003c",">":"\\u003e","&":"\\u0026","'":"\\u0027"})[r]),s=JSON.stringify(String(t.name||"")).replace(/[<>&']/g,r=>({"<":"\\u003c",">":"\\u003e","&":"\\u0026","'":"\\u0027"})[r]),l=n?'<span style="background:rgba(239,68,68,0.15); color:#ef4444; border:1px solid #ef4444; padding:4px 10px; border-radius:50px; font-size:12px; font-weight:800;">🚫 محظور (غش)</span>':'<span style="background:rgba(16,185,129,0.15); color:#10b981; border:1px solid #10b981; padding:4px 10px; border-radius:50px; font-size:12px; font-weight:800;">✅ حساب نشط</span>';return`
            <tr style="border-bottom:1px solid var(--border2); transition:background 0.2s;">
                <td style="padding:14px 18px;">
                    <div style="font-weight:800; color:var(--txt1);">${escapeHtml(t.name)}</div>
                    <small style="color:var(--txt3); font-family:monospace;">${escapeHtml(t.phone)}</small>
                </td>
                <td style="padding:14px 18px; color:var(--txt2); font-weight:700;">${escapeHtml(t.grade)}</td>
                <td style="padding:14px 18px;">
                    <span style="font-size:1.15rem; font-weight:900; color:#f59e0b;">${t.points}</span>
                    <small style="color:var(--txt3); font-weight:700;"> نقطة</small>
                </td>
                <td style="padding:14px 18px;">
                    <span style="font-weight:800; color:${t.dailyEnergy>0?"#10b981":"#ef4444"};">${t.dailyEnergy} / 4</span>
                </td>
                <td style="padding:14px 18px; font-weight:700; color:var(--txt2);">
                    <div>🥇 ${t.perfectWins} مرة</div>
                    <small style="color:#0ea5e9; font-weight:800; display:inline-flex; align-items:center; gap:4px; margin-top:3px;">
                        🤖 روبوت EDGE: ${t.edgeRobotFinds||0}
                    </small>
                </td>
                <td style="padding:14px 18px;">
                    ${l}
                </td>
                <td style="padding:14px 18px; text-align:center;">
                    <div style="display:inline-flex; align-items:center; gap:8px;">
                        <!-- تعديل نقاط اللعبة -->
                        <button onclick='adminPromptAdjustPoints(${o}, ${s}, ${Number(t.points)||0})' class="edge-button edge-button--secondary btn-ghost" style="padding:6px 10px; font-size:12px; border:1px solid var(--border2);" title="إضافة أو خصم نقاط Play & Study">
                            <i class="ti ti-device-gamepad" style="color:#f59e0b;"></i> نقاط اللعبة
                        </button>
                        <!-- استعادة الطاقة -->
                        <button ${t.hasRecord?`onclick='adminResetPlayerEnergy(${i}, ${s})'`:'disabled title="يتاح بعد إنشاء سجل Play & Study للطالب"'} class="edge-button edge-button--secondary btn-ghost" style="padding:6px 10px; font-size:12px; border:1px solid var(--border2);" title="إعادة شحن المحاولات">
                            <i class="ti ti-bolt" style="color:#3b82f6;"></i> طاقة
                        </button>

                        <!-- حظر أو فك الحظر -->
                        ${t.hasRecord?n?`<button onclick='adminTogglePlayerBan(${i}, false, ${s})' class="edge-button edge-button--primary btn-primary" style="background:#10b981; padding:6px 12px; font-size:12px;">فك الحظر</button>`:`<button onclick='adminTogglePlayerBan(${i}, true, ${s})' class="edge-button edge-button--primary btn-primary" style="background:#ef4444; padding:6px 12px; font-size:12px;"><i class="ti ti-ban"></i> حظر الغش</button>`:'<button class="edge-button edge-button--secondary btn-ghost" disabled title="يتاح بعد إنشاء سجل Play & Study للطالب" style="padding:6px 12px; font-size:12px;">حظر</button>'}
                    </div>
                </td>
            </tr>
        `}).join("")}}function filterAdminPlayStudy(){const e=(document.getElementById("playstudy-search-input")?.value||"").trim().toLowerCase(),a=document.getElementById("playstudy-filter-status")?.value||"ALL",t=_adminPlayStudyData.filter(n=>{const o=!e||n.name&&n.name.toLowerCase().includes(e)||n.phone&&n.phone.includes(e),i=a==="ALL"||a==="BANNED"&&n.isBanned||a==="ACTIVE"&&!n.isBanned;return o&&i});renderAdminPlayStudyTable(t)}async function adminTogglePlayerBan(e,a,t){let n="";if(a){const o=await Swal.fire({title:`حظر الطالب: ${escapeCardHtml(t)}`,text:"هل أنت متأكد من حظر هذا الطالب من نظام Play & Study وإيقاف اللعبة عنده؟",input:"text",inputValue:"لقد تم حظرك بسبب الغش!",inputLabel:"رسالة وسبب الحظر التي ستظهر له:",showCancelButton:!0,confirmButtonText:"نعم، احظره الآن",cancelButtonText:"إلغاء",confirmButtonColor:"#ef4444"});if(!o.isConfirmed)return;n=o.value||"لقد تم حظرك بسبب الغش!"}else if(!(await Swal.fire({title:`فك حظر الطالب: ${escapeCardHtml(t)}`,text:"هل تريد السماح للطالب بالدخول لنظام Play & Study واللعب مجدداً؟",icon:"question",showCancelButton:!0,confirmButtonText:"فك الحظر",cancelButtonText:"إلغاء"})).isConfirmed)return;try{const s=await(await fetch(`${typeof API<"u"?API:""}/api/play-study/admin/toggle-ban`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({recordId:e,isBanned:a,reason:n})})).json();s.success?(Swal.fire({icon:"success",title:s.message,timer:1500,showConfirmButton:!1}),loadAdminPlayStudy()):Swal.fire({icon:"error",title:"خطأ",text:s.message})}catch(o){console.error("Toggle ban error:",o)}}async function adminPromptAdjustPoints(e,a,t){const n=escapeCardHtml(a),o=await Swal.fire({title:`تعديل نقاط ${n}`,html:`
            <p style="margin-bottom:12px;">رصيد نقاط اللعبة الحالي: <b style="color:#f59e0b; font-size:1.2rem;">${Number(t)||0} نقطة</b></p>
            <select id="admin-points-operation" class="swal2-select" style="width:100%; margin:0 0 10px;">
                <option value="add">إضافة نقاط</option>
                <option value="deduct">خصم نقاط</option>
                <option value="set">تحديد الرصيد</option>
            </select>
            <input id="admin-points-amount" class="swal2-input" type="number" min="0" max="1000000" step="1" value="100" placeholder="عدد النقاط" style="width:100%; margin:0;">
        `,showCancelButton:!0,confirmButtonText:"تنفيذ التعديل",cancelButtonText:"إلغاء",preConfirm:()=>{const i=document.getElementById("admin-points-operation")?.value,s=Number(document.getElementById("admin-points-amount")?.value);return!Number.isSafeInteger(s)||s<(i==="set"?0:1)||s>1e6?(Swal.showValidationMessage("أدخل عدد نقاط صحيحًا. الخصم والإضافة يبدأان من نقطة واحدة، ويمكن ضبط الرصيد على صفر."),!1):{operation:i,amount:s}}});if(o.isConfirmed)try{const l=await(await fetch(`${typeof API<"u"?API:""}/api/play-study/admin/adjust-points`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:e,operation:o.value.operation,amount:o.value.amount})})).json();l.success?(Swal.fire({icon:"success",title:"تم تعديل النقاط بنجاح!",timer:1500,showConfirmButton:!1}),loadAdminPlayStudy()):Swal.fire({icon:"error",title:"خطأ",text:l.message})}catch(i){console.error("Adjust points error:",i)}}async function adminResetPlayerEnergy(e,a){if((await Swal.fire({title:`إعادة شحن محاولات ${escapeCardHtml(a)}`,text:"هل تريد إعادة شحن طاقة الطالب إلى 4 محاولات كاملة لليوم؟",icon:"question",showCancelButton:!0,confirmButtonText:"شحن الطاقة (4/4)",cancelButtonText:"إلغاء"})).isConfirmed)try{const i=await(await fetch(`${typeof API<"u"?API:""}/api/play-study/admin/reset-energy`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({recordId:e})})).json();i.success?(Swal.fire({icon:"success",title:"تمت إعادة شحن المحاولات بنجاح!",timer:1500,showConfirmButton:!1}),loadAdminPlayStudy()):Swal.fire({icon:"error",title:"خطأ",text:i.message})}catch(n){console.error("Reset energy error:",n)}}
