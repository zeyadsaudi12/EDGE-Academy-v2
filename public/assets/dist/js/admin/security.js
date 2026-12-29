function renderViolationsTable(){const o=document.getElementById("violations-list");if(!o)return;if(o.innerHTML=`
            <div class="table-header">
                <div>
                    <h3>🚨 محاولات الاختراق والتسجيل المرصودة</h3>
                    <p>${_violations.length} محاولة مرصودة ومسجلة في حسابات الطلاب</p>
                </div>
                <button class="topbar-btn" onclick="clearAllViolations()" style="border-color: rgba(230,57,70,0.4); color: var(--accent2);">
                    <i class="ti ti-trash"></i> مسح السجل بالكامل
                </button>
            </div>
        `,_violations.length===0){o.innerHTML+=`
                <div class="empty-state">
                    <i class="ti ti-shield-check" style="color: var(--green);"></i>
                    <p>سجل الاختراقات نظيف. لا توجد محاولات تلاعب حالياً بالمنصة.</p>
                </div>`;return}let e=`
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
        `;_violations.forEach(t=>{const s=new Date(t.timestamp).toLocaleString("ar-EG");e+=`
                <tr>
                    <td>
                        <strong style="color: var(--txt);">${t.studentName||"طالب مجهول"}</strong>
                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${t.studentPhone||"—"}</div>
                    </td>
                    <td style="font-weight: 700; color: var(--txt);">${t.videoTitle||"—"}</td>
                    <td>
                        <span class="badge badge-red" style="font-size: 11px; font-weight: 800; padding: 4px 10px;">
                            ${t.reason||"محاولة تصوير"}
                        </span>
                    </td>
                    <td style="font-size: 12px; color: var(--txt2);">${s}</td>
                    <td style="font-size: 12px; font-family: monospace; color: var(--txt3);">${t.screenSize||"—"}</td>
                    <td>
                        <button onclick="unlockStudentVideo('${t.studentPhone}', '${t.videoId}', this)" class="topbar-btn" style="background: rgba(44,167,114,0.12); color: var(--green); border-color: rgba(44,167,114,0.3); font-weight: 700; padding: 6px 14px; font-size: 12px; font-family: inherit;">
                            🔓 إلغاء الحظر وتفعيل الفيديو
                        </button>
                    </td>
                </tr>
            `}),e+=`
                    </tbody>
                </table>
            </div>
        `,o.innerHTML+=e}async function unlockStudentVideo(o,e,t){if(confirm("تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟")){t&&(t.disabled=!0,t.textContent="جاري الفتح...");try{const a=await(await fetch(`${API}/api/security/unlock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentPhone:o,videoId:e})})).json();a.success?(toast("✅ تم إلغاء حظر المحاضرة بنجاح وإعادة تفعيلها للطالب!","success"),loadAll()):(toast("❌ خطأ: "+(a.message||"فشل إلغاء الحظر"),"error"),t&&(t.disabled=!1,t.textContent="🔓 إلغاء الحظر وتفعيل الفيديو"))}catch{toast("❌ خطأ في الاتصال بالخادم لإجراء فك الحظر الإداري","error"),t&&(t.disabled=!1,t.textContent="🔓 إلغاء الحظر وتفعيل الفيديو")}}}async function clearAllViolations(){if(confirm("تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟"))try{(await(await fetch(`${API}/api/security/reports`,{method:"DELETE"})).json()).success&&(toast("✅ تم مسح السجل الأمني بنجاح","success"),loadAll())}catch(o){console.error(o)}}
