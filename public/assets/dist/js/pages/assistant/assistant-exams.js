const API=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");let currentUser=null;try{currentUser=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{localStorage.removeItem("currentUser")}const isAllowedRole=currentUser&&(currentUser.role==="assistant"||(currentUser.role==="teacher"||currentUser.role==="admin")&&!currentUser.isTeacherAccount);isAllowedRole||(alert("جلسة الدخول غير صالحة، يرجى تسجيل الدخول أولاً."),window.location.href="login");const nameEl=document.getElementById("navUserName")||document.getElementById("userName");if(nameEl&&currentUser){const n=((currentUser.firstName||"")+" "+(currentUser.lastName||"")).trim()||currentUser.name||"المساعد";nameEl.textContent=n}function goBack(){document.referrer&&document.referrer.includes(window.location.host)&&!document.referrer.endsWith("/assistant-exams")||window.history.length>1?window.history.back():window.location.href="assistant-hub"}function handleLogout(){doLogout()}function doLogout(){fetch(`${API}/api/logout`,{method:"POST",credentials:"include"}).catch(()=>{}),localStorage.removeItem("currentUser"),localStorage.removeItem("token"),sessionStorage.removeItem("assistantLoggedIn"),window.location.href="login"}let allExams=[],currentExam=null,currentExamResults=[],activeGradingStudentId=null;function showToast(n,a="info"){const e=document.getElementById("toastContainer"),t=document.createElement("div");t.className=`toast ${a}`;const s=a==="success"?"ti-check":a==="error"?"ti-alert-circle":"ti-info-circle";t.innerHTML=`<i class="ti ${s}"></i> <span>${n}</span>`,e.appendChild(t),setTimeout(()=>{t.style.opacity="0",t.style.transform="translateY(10px)",t.style.transition="all 0.3s",setTimeout(()=>t.remove(),300)},3500)}async function loadExams(){const n=document.getElementById("examsGrid");n.innerHTML=`
            <div class="empty-state">
                <i class="ti ti-loader-2 ti-spin"></i>
                <h3>جاري تحميل الامتحانات...</h3>
            </div>
        `;try{const a=new URLSearchParams;a.append("all","true"),currentUser&&currentUser.teacherId&&a.append("teacherId",currentUser.teacherId);const e=await fetch(`${API}/api/exams?${a.toString()}`,{credentials:"include"});if(e.status===401){localStorage.removeItem("currentUser"),localStorage.removeItem("token"),window.location.href="login";return}const t=await e.json();if(!t.success){n.innerHTML=`
                    <div class="empty-state">
                        <i class="ti ti-alert-triangle" style="color:var(--red);"></i>
                        <h3>تعذر تحميل الامتحانات</h3>
                        <p>${t.message||"حدث خطأ غير متوقع"}</p>
                    </div>
                `;return}allExams=t.exams||[],applyFilters()}catch(a){console.error("Error loading exams:",a),n.innerHTML=`
                <div class="empty-state">
                    <i class="ti ti-wifi-off" style="color:var(--red);"></i>
                    <h3>خطأ في الاتصال بالخادم</h3>
                    <p>يرجى التأكد من تشغيل الخادم والاتصال بالإنترنت</p>
                </div>
            `}}function applyFilters(){const n=document.getElementById("gradeSelect").value,a=document.getElementById("searchInput").value.trim().toLowerCase();let e=allExams.filter(s=>{const o=n==="all"||Array.isArray(s.grades)&&s.grades.some(r=>r.includes(n)||n.includes(r)),i=!a||s.title&&s.title.toLowerCase().includes(a)||s.subject&&s.subject.toLowerCase().includes(a);return o&&i});document.getElementById("examsCount").textContent=e.length;const t=e.reduce((s,o)=>s+(o.resultsCount||0),0);document.getElementById("totalResultsCount").textContent=t,renderExamsGrid(e)}function renderExamsGrid(n){const a=document.getElementById("examsGrid");if(!n.length){a.innerHTML=`
                <div class="empty-state">
                    <i class="ti ti-notes-off"></i>
                    <h3>لا توجد امتحانات مضافة</h3>
                    <p>لم يتم العثور على امتحانات تطابق خيارات البحث الحالية</p>
                </div>
            `;return}a.innerHTML=n.map(e=>{const t=Array.isArray(e.grades)&&e.grades.length>0?e.grades.map(r=>`<span class="grade-pill">${r}</span>`).join(""):'<span class="grade-pill">عام</span>',s=Array.isArray(e.questions)?e.questions.length:0,o=Array.isArray(e.questions)?e.questions.filter(r=>r.type==="essay").length:0,i=e.resultsCount||0;return`
                <div class="exam-card">
                    <div class="exam-card-header">
                        <div class="exam-card-title">${e.title}</div>
                        <span class="exam-subject-badge">${e.subject||"عام"}</span>
                    </div>

                    <div class="grades-pills">
                        ${t}
                    </div>

                    <div class="exam-meta-row">
                        <div class="exam-meta-item">
                            <i class="ti ti-clock"></i> ${e.duration||30} دقيقة
                        </div>
                        <div class="exam-meta-item">
                            <i class="ti ti-star"></i> ${e.totalMarks||0} درجة
                        </div>
                        <div class="exam-meta-item">
                            <i class="ti ti-help-circle"></i> ${s} سؤال
                        </div>
                        ${o>0?`
                        <div class="exam-meta-item" style="color:var(--gold); background:rgba(221,168,82,0.1);">
                            <i class="ti ti-pencil"></i> ${o} مقالي
                        </div>
                        `:""}
                    </div>

                    <div class="exam-footer">
                        <div class="results-count-box">
                            <i class="ti ti-users"></i>
                            <span>الممتحنين: <strong>${i}</strong></span>
                        </div>
                        <button class="view-results-btn" onclick="openExamResults('${e._id}')">
                            <i class="ti ti-list-details"></i> استعراض النتائج
                        </button>
                    </div>
                </div>
            `}).join("")}async function openExamResults(n){showToast("جاري تحميل نتائج الامتحان...","info");try{const e=await(await fetch(`${API}/api/exams/${n}`)).json();if(!e.success||!e.exam){showToast("تعذر العثور على بيانات الامتحان","error");return}currentExam=e.exam,currentExamResults=currentExam.results||[],document.getElementById("activeExamTitle").innerHTML=`
                <i class="ti ti-file-text"></i> ${currentExam.title}
                <span class="exam-subject-badge">${currentExam.subject||"عام"}</span>
            `;const t=(currentExam.questions||[]).filter(s=>s.type==="essay").length;document.getElementById("activeExamMeta").innerHTML=`
                <div class="exam-meta-item"><i class="ti ti-star"></i> الدرجة الكلية: ${currentExam.totalMarks||0}</div>
                <div class="exam-meta-item"><i class="ti ti-help-circle"></i> الأسئلة: ${(currentExam.questions||[]).length}</div>
                ${t>0?`<div class="exam-meta-item" style="color:var(--gold);"><i class="ti ti-pencil"></i> ${t} سؤال مقالي</div>`:""}
                <div class="exam-meta-item"><i class="ti ti-calendar"></i> تاريخ الإضافة: ${new Date(currentExam.createdAt).toLocaleDateString("ar-EG")}</div>
            `,document.getElementById("examsSection").style.display="none",document.getElementById("resultsSection").classList.add("active"),window.scrollTo({top:0,behavior:"smooth"}),document.getElementById("studentSearchInput").value="",document.getElementById("statusFilterSelect").value="all",filterResultsTable()}catch(a){console.error("Error fetching exam results:",a),showToast("خطأ في تحميل النتائج","error")}}function showExamsList(){document.getElementById("resultsSection").classList.remove("active"),document.getElementById("examsSection").style.display="block",currentExam=null,currentExamResults=[],loadExams()}function filterResultsTable(){const n=document.getElementById("studentSearchInput").value.trim().toLowerCase(),a=document.getElementById("statusFilterSelect").value,e=currentExamResults.filter(t=>{const s=!n||t.studentName&&t.studentName.toLowerCase().includes(n)||t.studentPhone&&t.studentPhone.toLowerCase().includes(n);let o=!0;return a==="pending"?o=t.isGraded===!1:a==="graded"&&(o=t.isGraded!==!1),s&&o});document.getElementById("studentsCount").textContent=e.length,renderResultsTable(e)}function renderResultsTable(n){const a=document.getElementById("resultsTableBody");if(!n.length){a.innerHTML=`
                <tr>
                    <td colspan="8" style="text-align:center; padding:40px; color:var(--txt2);">
                        <i class="ti ti-user-x" style="font-size:2rem; display:block; margin-bottom:8px; color:var(--txt3);"></i>
                        لا يوجد طلاب مطابقين للبحث أو لم يقم أحد بالاختبار بعد
                    </td>
                </tr>
            `;return}const e=(currentExam.questions||[]).some(t=>t.type==="essay");a.innerHTML=n.map((t,s)=>{const o=typeof t.percentage=="number"?t.percentage:Math.round(t.score/(currentExam.totalMarks||1)*100);let i="score-low";o>=75?i="score-high":o>=50&&(i="score-mid");const c=t.isGraded!==!1?'<span class="status-badge status-graded"><i class="ti ti-check"></i> مكتمل</span>':'<span class="status-badge status-pending"><i class="ti ti-clock"></i> بانتظار المقالي</span>',l=t.submittedAt?new Date(t.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"-",d=(t.studentPhone||"").replace(/[^0-9]/g,"");return`
                <tr>
                    <td style="color:var(--txt3); font-weight:700;">${s+1}</td>
                    <td>
                        <div class="student-cell">
                            <div class="student-avatar">${escapeHtml((t.studentName||"ط")[0])}</div>
                            <div>
                                <div style="font-weight:700;">${escapeHtml(t.studentName||"طالب مجهول")}</div>
                                <div style="font-size:0.75rem; color:var(--txt3);">${escapeHtml(t.studentId||"")}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        ${t.studentPhone?`
                            <a href="https://wa.me/2${d}" target="_blank" class="phone-link" title="مراسلة عبر واتساب">
                                <i class="ti ti-brand-whatsapp" style="color:var(--green);"></i>
                                ${t.studentPhone}
                            </a>
                        `:'<span style="color:var(--txt3);">-</span>'}
                    </td>
                    <td>
                        <span class="score-pill ${i}">
                            ${t.score||0} / ${currentExam.totalMarks||0}
                        </span>
                    </td>
                    <td>
                        <strong style="color:var(--txt);">${o}%</strong>
                    </td>
                    <td>${c}</td>
                    <td style="font-size:0.8rem; color:var(--txt2);">${l}</td>
                    <td>
                        <div class="actions-cell">
                            ${e?`
                                <button class="btn-action btn-grade" onclick="openGradeModal('${t.studentId}', '${escapeHtml(t.studentName||"")}')" title="تصحيح المقالي">
                                    <i class="ti ti-checklist"></i> تصحيح
                                </button>
                            `:""}
                            <button class="btn-action btn-reset" onclick="confirmResetAttempt('${t.studentId}', '${escapeHtml(t.studentName||"")}')" title="السماح للطالب بإعادة الامتحان">
                                <i class="ti ti-refresh"></i> إعادة الامتحان
                            </button>
                        </div>
                    </td>
                </tr>
            `}).join("")}function escapeHtml(n){return n.replace(/'/g,"\\'").replace(/"/g,"&quot;")}function openGradeModal(n,a){activeGradingStudentId=n,document.getElementById("modalStudentName").textContent=a;const e=currentExamResults.find(i=>i.studentId===n);if(!e){showToast("لم يتم العثور على إجابة الطالب","error");return}const t=document.getElementById("essayGradingFields");let s="",o=0;currentExam.questions.forEach((i,r)=>{if(i.type==="essay"){o++;const c=e.answers&&e.answers[r]?e.answers[r]:"لم يقدم إجابة",l=e.essayScores&&e.essayScores.find(d=>d.questionIndex===r)?.score||0;s+=`
                    <div class="essay-card">
                        <div class="essay-question-text">
                            <strong>سؤال ${o}:</strong> ${i.text}
                        </div>
                        <div class="student-answer-box">
                            <span style="font-size:0.78rem; color:var(--txt2); font-weight:700; display:block; margin-bottom:4px;">إجابة الطالب:</span>
                            ${c}
                        </div>
                        ${i.correctAnswer?`
                            <div class="model-answer-box">
                                <strong>💡 الإجابة النموذجية:</strong> ${i.correctAnswer}
                            </div>
                        `:""}
                        <div class="grade-input-row">
                            <label>الدرجة الممنوحة:</label>
                            <input type="number" class="essay-score-input" data-index="${r}" value="${l}" min="0" step="0.5">
                        </div>
                    </div>
                `}}),t.innerHTML=s||'<p style="text-align:center; color:var(--txt2); padding:20px;">لا توجد أسئلة مقالية في هذا الامتحان</p>',document.getElementById("gradeEssayModal").classList.add("open")}function closeGradeModal(){document.getElementById("gradeEssayModal").classList.remove("open"),activeGradingStudentId=null}async function saveEssayGrades(){if(!currentExam||!activeGradingStudentId)return;const n=document.querySelectorAll(".essay-score-input"),a={};n.forEach(e=>{const t=e.getAttribute("data-index");a[t]=parseFloat(e.value)||0}),showToast("جاري حفظ الدرجات وتحديث النتيجة...","info");try{const t=await(await fetch(`${API}/api/exams/${currentExam._id}/grade-essay`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentId:activeGradingStudentId,grades:a})})).json();if(t.success){showToast("تم حفظ الدرجات وتحديث النتيجة بنجاح","success"),closeGradeModal();const s=currentExamResults.findIndex(o=>o.studentId===activeGradingStudentId);s!==-1&&t.result&&(currentExamResults[s]=t.result),filterResultsTable()}else showToast(t.message||"فشل حفظ الدرجات","error")}catch(e){console.error("Error grading essays:",e),showToast("خطأ في الاتصال بالخادم أثناء حفظ الدرجات","error")}}let pendingResetCallback=null;function confirmResetAttempt(n,a){document.getElementById("confirmTitle").textContent="إعادة الامتحان للطالب",document.getElementById("confirmMessage").innerHTML=`
            هل أنت متأكد من حذف محاولة الطالب <strong>"${a}"</strong> والسماح له بإعادة هذا الامتحان مرة أخرى؟<br>
            <span style="color:var(--txt3); font-size:0.85rem; display:block; margin-top:6px;">⚠️ سيتم مسح درجته الحالية وإتاحة الامتحان له من جديد.</span>
        `,pendingResetCallback=async()=>{closeConfirmModal(),showToast("جاري إعادة تعيين محاولة الطالب...","info");try{const s=await(await fetch(`${API}/api/exams/${currentExam._id}/results/${n}`,{method:"DELETE"})).json();s.success?(showToast("تمت إعادة فتح الامتحان للطالب بنجاح!","success"),currentExamResults=currentExamResults.filter(o=>o.studentId!==n),filterResultsTable()):showToast(s.message||"تعذر إعادة تعيين الامتحان","error")}catch(t){console.error("Error resetting exam:",t),showToast("خطأ في الاتصال بالخادم","error")}};const e=document.getElementById("confirmActionBtn");e.onclick=pendingResetCallback,document.getElementById("confirmModal").classList.add("open")}function closeConfirmModal(){document.getElementById("confirmModal").classList.remove("open"),pendingResetCallback=null}function exportResultsCSV(){if(!currentExamResults||!currentExamResults.length){showToast("لا توجد نتائج لتصديرها لهذا الامتحان","error");return}const n=currentExam?currentExam.title:"نتائج_الامتحان";let a=`\uFEFFم,اسم الطالب,رقم الهاتف,الدرجة,النسبة,الحالة,تاريخ التسليم
`;currentExamResults.forEach((s,o)=>{const i=s.isGraded!==!1?"تم التصحيح":"بانتظار تصحيح المقالي",r=s.submittedAt?new Date(s.submittedAt).toLocaleDateString("ar-EG"):"",c=typeof s.percentage=="number"?s.percentage:Math.round(s.score/(currentExam.totalMarks||1)*100);a+=`${o+1},"${s.studentName||""}",${s.studentPhone||""},${s.score||0},${c}%,${i},${r}
`});const e=new Blob([a],{type:"text/csv;charset=utf-8;"}),t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=`نتائج_${n}_${Date.now()}.csv`,t.click(),showToast("تم تصدير ملف النتائج بنجاح","success")}loadExams();
