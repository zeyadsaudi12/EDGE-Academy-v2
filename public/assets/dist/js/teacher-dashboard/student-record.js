async function openTeacherStudentRecord(l){const s=document.getElementById("tdStudentModalOverlay");if(s){s.style.display="flex",document.getElementById("tdModalStudentName").textContent="جاري جلب الملف...",document.getElementById("tdModalStudentCode").textContent="...",document.getElementById("tdModalAttendTbody").innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>',document.getElementById("tdModalExamsTbody").innerHTML='<tr><td colspan="6" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>',document.getElementById("tdModalVideosTbody").innerHTML='<tr><td colspan="5" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>',document.getElementById("tdModalPurchasesTbody").innerHTML='<tr><td colspan="6" style="text-align:center; padding:20px;">جاري التحميل...</td></tr>';try{const r=dashData&&dashData.teacher?dashData.teacher._id:currentUser.teacherId,a=await fetch(`${API}/api/teachers/${r}/student-record/${l}`),n=await a.json();if(!a.ok||!n.success)throw new Error(n.message||"تعذر جلب ملف الطالب");const e=n.student||{},d=n.stats||{},m=n.attendances||[],y=n.examResults||[],c=n.watchedVideos||[],g=n.purchasedCourses||[];document.getElementById("tdModalAvatar").textContent=(e.fullName||e.firstName||"ط").charAt(0),document.getElementById("tdModalStudentName").textContent=e.fullName||`${e.firstName||""} ${e.lastName||""}`,document.getElementById("tdModalStudentCode").textContent=`كود: ${(e._id||"").slice(-6).toUpperCase()}`,document.getElementById("tdModalStudentGrade").textContent=e.educationType==="university"?`طالب جامعي${e.university?` · ${e.university}`:""}`:e.grade||"—",document.getElementById("tdModalStudentGov").textContent=e.governorate||"—",document.getElementById("tdModalAttendCount").textContent=d.attendancesCount||0,document.getElementById("tdModalExamsCount").textContent=d.examsCount||0,document.getElementById("tdModalAvgScore").textContent=`${d.avgExamScore||0}%`,document.getElementById("tdModalWatchedCount").textContent=`${d.watchedCount||0} من ${d.totalTeacherVideos||0}`,document.getElementById("tdModalBadgeAttend").textContent=m.length,document.getElementById("tdModalBadgeExams").textContent=y.length,document.getElementById("tdModalBadgeVideos").textContent=c.length,document.getElementById("tdModalBadgePurchases").textContent=g.length+c.filter(t=>t.isSubscribed).length;const h=document.getElementById("tdModalAttendTbody");h.innerHTML=m.length?m.map((t,o)=>`
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${o+1}</td>
                            <td style="font-weight:800; color:var(--dash-primary);">${escapeHtml(t.center||"—")}</td>
                            <td>${escapeHtml(t.day||"—")}</td>
                            <td style="font-family:'Outfit';">${escapeHtml(t.time||"—")}</td>
                            <td>${escapeHtml(t.grade||"—")}</td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${t.scannedAt?new Date(t.scannedAt).toLocaleString("ar-EG",{dateStyle:"short",timeStyle:"short"}):"—"}</td>
                            <td>${t.videoId&&t.videoId!=="none"&&t.videoId!=="pending"?'<span style="color:var(--dash-primary); font-weight:800;">محاضرة أونلاين</span>':'<span style="color:#059669; font-weight:800;">سنتر عادي</span>'}</td>
                        </tr>
                    `).join(""):'<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد تسجيلات حضور بالسناتر بعد.</td></tr>';const f=document.getElementById("tdModalExamsTbody");f.innerHTML=y.length?y.map((t,o)=>`
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${o+1}</td>
                            <td style="font-weight:800;">${escapeHtml(t.examTitle)}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${t.score} / ${t.totalMarks}</td>
                            <td style="font-family:'Outfit'; font-weight:900;">${t.percentage}%</td>
                            <td style="font-weight:800; color:${t.percentage>=50?"#059669":"#dc2626"};">${t.percentage>=50?"ناجح":"راسب"}</td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${t.submittedAt?new Date(t.submittedAt).toLocaleString("ar-EG",{dateStyle:"short",timeStyle:"short"}):"—"}</td>
                        </tr>
                    `).join(""):'<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--dash-muted);">لم يحل الطالب أي امتحانات لهذا المعلم بعد.</td></tr>';const E=document.getElementById("tdModalVideosTbody");E.innerHTML=c.length?c.map((t,o)=>`
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${o+1}</td>
                            <td style="font-weight:800;">${escapeHtml(t.title)}</td>
                            <td>${escapeHtml(t.playlistName||"عام")}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${t.watchCount} مرة</td>
                            <td style="font-weight:800; color:${t.isWatched?"#059669":"var(--dash-muted)"};">${t.isWatched?"مشاهدة":"مشترك فقط"}</td>
                        </tr>
                    `).join(""):'<tr><td colspan="5" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد محاضرات مشتركة أو مشاهدة بعد.</td></tr>';const p=[...g.map(t=>({type:"كورس",title:t.title,price:t.price,date:t.purchasedAt,method:t.codeUsed==="WALLET_BALANCE"?"محفظة":t.codeUsed==="FREE_OPEN"?"اشتراك مجاني":t.codeUsed||"اشتراك"})),...c.filter(t=>t.isSubscribed).map(t=>({type:"محاضرة",title:t.title,price:t.price,date:null,method:"اشتراك مفعل"}))],$=document.getElementById("tdModalPurchasesTbody");$.innerHTML=p.length?p.map((t,o)=>`
                        <tr>
                            <td style="color:var(--dash-muted); font-family:'Outfit';">${o+1}</td>
                            <td style="font-weight:800; color:var(--dash-primary);">${escapeHtml(t.type)}</td>
                            <td style="font-weight:800;">${escapeHtml(t.title)}</td>
                            <td style="font-family:'Outfit'; font-weight:800;">${Number(t.price||0)} ج</td>
                            <td style="font-family:'Outfit'; font-size:0.84rem;">${t.date?new Date(t.date).toLocaleDateString("ar-EG"):"—"}</td>
                            <td style="font-weight:800;">${escapeHtml(t.method)}</td>
                        </tr>
                    `).join(""):'<tr><td colspan="6" style="text-align:center; padding:20px; color:var(--dash-muted);">لا توجد مشتريات مسجلة لهذا الطالب عند هذا المدرس.</td></tr>';const i=e.parentPhone&&e.parentPhone!=="—"?e.parentPhone:e.phone;document.getElementById("tdModalParentPhone").textContent=i||"—";const u=document.getElementById("tdModalWhatsAppBtn");if(i&&i!=="—"){const t=`السلام عليكم ولي أمر الطالب: ${e.fullName||e.firstName}
تقرير مستوى الطالب بمادة ${dashData?.teacher?.subjectAr||""}:
- الحضور بالسنتر: ${d.attendancesCount} حصة
- الامتحانات المنجزة: ${d.examsCount}
- متوسط الدرجات: ${d.avgExamScore}%
- المحاضرات المشاهدة: ${d.watchedCount}
منصة EDGE Academy.`;u.href=`https://wa.me/20${i.replace(/^0+/,"")}?text=${encodeURIComponent(t)}`,u.style.display="inline-flex"}else u.style.display="none"}catch(r){alert(r.message),closeTeacherStudentModal()}}}function switchTdModalTab(l,s){document.querySelectorAll(".td-m-btn").forEach(a=>{a.style.background="transparent",a.style.color="var(--dash-muted)"}),document.querySelectorAll(".td-pane").forEach(a=>a.style.display="none"),s&&(s.style.background="var(--dash-primary)",s.style.color="#fff");const r=document.getElementById(`tdPane-${l}`);r&&(r.style.display="block")}function closeTeacherStudentModal(){const l=document.getElementById("tdStudentModalOverlay");l&&(l.style.display="none")}
