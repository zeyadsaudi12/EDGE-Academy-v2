(function(){"use strict";const m=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;let c=null,p="ALL";const o=e=>document.getElementById(e);function d(e){return String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function v(){const e=localStorage.getItem("token")||sessionStorage.getItem("token")||"";return{credentials:"include",cache:"no-store",headers:e?{Authorization:`Bearer ${e}`}:{}}}function f(e){const t=o("coordToast");t&&(t.textContent=e,t.classList.add("show"),clearTimeout(f._timer),f._timer=setTimeout(()=>t.classList.remove("show"),2200))}function w(){let e=null;try{e=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}if(!e||!["coordinator","admin"].includes(e.role))return window.location.replace("/login"),null;const t=o("coordUserName");if(t){const n=[e.firstName,e.lastName].filter(Boolean).join(" ")||"مسؤول المتابعة";t.innerHTML=`<i class="fas fa-user-shield" aria-hidden="true"></i> ${d(n)}`}return e}function y(){const e=o("coordThemeToggle"),t=()=>{const n=document.body.classList.contains("dark-mode");e&&(e.innerHTML=`<i class="fas ${n?"fa-sun":"fa-moon"}" aria-hidden="true"></i>`)};t(),e?.addEventListener("click",()=>{const n=document.body.classList.toggle("dark-mode");localStorage.setItem("theme",n?"dark":"light"),t()}),o("coordLogoutBtn")?.addEventListener("click",async()=>{try{await fetch(`${m}/api/logout`,{method:"POST",credentials:"include"})}catch{}localStorage.removeItem("currentUser"),localStorage.removeItem("token"),sessionStorage.removeItem("token"),window.location.href="/login"})}async function $(){const e=o("coordTeacherSelect");if(e)try{const n=await(await fetch(`${m}/api/teachers`,v())).json().catch(()=>null),r=Array.isArray(n)?n:Array.isArray(n?.teachers)?n.teachers:[];if(!r.length){e.innerHTML='<option value="">لا يوجد معلمون متاحون حالياً</option>';return}e.innerHTML='<option value="">— اختر معلماً —</option>'+r.map(s=>`<option value="${d(s._id)}">${d(s.name||"معلم")}${s.subject?` — ${d(s.subject)}`:""}</option>`).join("")}catch{e.innerHTML='<option value="">تعذر تحميل قائمة المعلمين</option>'}}function L(){if(!c?.groups)return[];const e=(o("coordSearchInput")?.value||"").trim().toLocaleLowerCase();return c.groups.filter(t=>p==="ALL"||t.grade===p).map(t=>{const n=e?t.students.filter(r=>String(r.fullName||"").toLocaleLowerCase().includes(e)||String(r.phone||"").toLocaleLowerCase().includes(e)):t.students;return{grade:t.grade,count:n.length,students:n}}).filter(t=>t.students.length>0)}function S(e){const t=String(e||"").replace(/\D/g,"");return t?t.startsWith("20")?t:t.startsWith("0")?`2${t}`:t:""}function g(){const e=o("coordKpis"),t=o("coordGradePills"),n=o("coordResults"),r=o("coordPrintBtn"),s=o("coordExportCsvBtn");if(!n||!c)return;const u=L(),h=u.reduce((a,i)=>a+i.students.length,0);if(e&&(e.hidden=!1),t&&(t.hidden=!1),r&&(r.disabled=h===0),s&&(s.disabled=h===0),o("coordTotalStudents").textContent=String(c.totalStudents||0),o("coordTotalGrades").textContent=String(c.groups?.length||0),o("coordFilteredCount").textContent=String(h),t){const a=`<button type="button" class="coord-pill${p==="ALL"?" active":""}" data-grade="ALL">الكل <b>${c.totalStudents||0}</b></button>`,i=(c.groups||[]).map(l=>`<button type="button" class="coord-pill${p===l.grade?" active":""}" data-grade="${d(l.grade)}">${d(l.grade)} <b>${l.count}</b></button>`).join("");t.innerHTML=a+i,t.querySelectorAll(".coord-pill").forEach(l=>{l.addEventListener("click",()=>{p=l.dataset.grade,g()})})}if(!u.length){n.innerHTML=`
                <div class="coord-empty">
                    <i class="fas fa-user-slash" aria-hidden="true"></i>
                    <h3>لا توجد نتائج مطابقة</h3>
                    <p>${c.totalStudents?"جرّب تغيير كلمة البحث أو اختيار مرحلة أخرى.":"لا يوجد طلاب مسجلون لهذا المعلم حالياً."}</p>
                </div>
            `;return}n.innerHTML=u.map(a=>`
            <article class="coord-group-card">
                <div class="coord-group-header">
                    <h2><i class="fas fa-graduation-cap" aria-hidden="true"></i> ${d(a.grade)}</h2>
                    <span class="coord-group-count">${a.count} طالب</span>
                </div>
                <div class="coord-table-wrap">
                    <table class="coord-table">
                        <thead>
                            <tr>
                                <th style="width:60px;">#</th>
                                <th>اسم الطالب كامل</th>
                                <th>رقم الموبايل</th>
                                <th style="width:110px;">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${a.students.map((i,l)=>{const b=S(i.phone);return`
                                    <tr>
                                        <td>${l+1}</td>
                                        <td><strong>${d(i.fullName)}</strong></td>
                                        <td class="coord-phone-cell">${d(i.phone)}</td>
                                        <td>
                                            <div class="coord-row-actions">
                                                <button type="button" class="coord-mini-btn" data-copy-phone="${d(i.phone)}" title="نسخ الرقم" aria-label="نسخ الرقم">
                                                    <i class="fas fa-copy" aria-hidden="true"></i>
                                                </button>
                                                ${b?`<a class="coord-mini-btn coord-mini-btn--wa" href="https://wa.me/${encodeURIComponent(b)}" target="_blank" rel="noopener" title="واتساب" aria-label="واتساب"><i class="fab fa-whatsapp" aria-hidden="true"></i></a>`:""}
                                            </div>
                                        </td>
                                    </tr>
                                `}).join("")}
                        </tbody>
                    </table>
                </div>
            </article>
        `).join(""),n.querySelectorAll("[data-copy-phone]").forEach(a=>{a.addEventListener("click",async()=>{const i=a.dataset.copyPhone||"";if(!(!i||i==="—"))try{await navigator.clipboard.writeText(i),f(`تم نسخ الرقم: ${i}`)}catch{f("تعذر نسخ الرقم تلقائياً.")}})})}async function T(e){const t=o("coordResults"),n=o("coordSearchInput");if(!e){c=null,n&&(n.value="",n.disabled=!0),o("coordKpis")&&(o("coordKpis").hidden=!0),o("coordGradePills")&&(o("coordGradePills").hidden=!0),o("coordPrintBtn")&&(o("coordPrintBtn").disabled=!0),o("coordExportCsvBtn")&&(o("coordExportCsvBtn").disabled=!0),t&&(t.innerHTML=`
                    <div class="coord-empty">
                        <i class="fas fa-chalkboard-user" aria-hidden="true"></i>
                        <h3>اختر معلماً لبدء عرض الطلاب</h3>
                        <p>سيتم عرض جميع طلاب المعلم المختار مرتبين ومصنّفين حسب المرحلة الدراسية.</p>
                    </div>
                `);return}t&&(t.innerHTML=`
                <div class="coord-empty">
                    <i class="fas fa-spinner fa-spin" aria-hidden="true"></i>
                    <h3>جاري تحميل طلاب المعلم...</h3>
                </div>
            `);try{const r=await fetch(`${m}/api/teachers/${encodeURIComponent(e)}/students-directory`,v()),s=await r.json().catch(()=>null);if(!r.ok||!s?.success)throw new Error(s?.message||"تعذر تحميل بيانات الطلاب.");c=s,p="ALL",n&&(n.disabled=!1),g()}catch(r){c=null,t&&(t.innerHTML=`
                    <div class="coord-empty">
                        <i class="fas fa-circle-exclamation" aria-hidden="true"></i>
                        <h3>تعذر تحميل الطلاب</h3>
                        <p>${d(r.message)}</p>
                    </div>
                `)}}function k(){const e=L();if(!e.length)return;const t=[["المرحلة الدراسية","اسم الطالب كامل","رقم الموبايل"]];e.forEach(h=>{h.students.forEach(a=>{t.push([h.grade,a.fullName,a.phone])})});const n="\uFEFF"+t.map(h=>h.map(a=>`"${String(a).replace(/"/g,'""')}"`).join(",")).join(`\r
`),r=new Blob([n],{type:"text/csv;charset=utf-8;"}),s=URL.createObjectURL(r),u=document.createElement("a");u.href=s,u.download=`students-${(c?.teacher?.name||"teacher").replace(/\s+/g,"-")}.csv`,document.body.appendChild(u),u.click(),u.remove(),URL.revokeObjectURL(s),f("تم تصدير ملف CSV بنجاح.")}document.addEventListener("DOMContentLoaded",()=>{w()&&(y(),$(),o("coordTeacherSelect")?.addEventListener("change",e=>T(e.target.value)),o("coordSearchInput")?.addEventListener("input",()=>g()),o("coordPrintBtn")?.addEventListener("click",()=>window.print()),o("coordExportCsvBtn")?.addEventListener("click",k))})})();
