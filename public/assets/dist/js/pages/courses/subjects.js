const SUBJECT_ICONS_MAP={الرياضيات:"fa-calculator",رياضيات:"fa-calculator","رياضيات وتفاضل":"fa-square-root-variable","تفاضل وتكامل":"fa-infinity",العلوم:"fa-flask",علوم:"fa-flask","اللغة العربية":"fa-book-open",عربي:"fa-book-open","لغة عربية":"fa-book-open",الفيزياء:"fa-atom",فيزياء:"fa-atom",الكيمياء:"fa-vials",كيمياء:"fa-vials","اللغة الإنجليزية":"fa-language",انجليزي:"fa-language","لغة إنجليزية":"fa-language",الأحياء:"fa-dna",أحياء:"fa-dna","أحياء وجيولوجيا":"fa-dna",جيولوجيا:"fa-mountain",برمجه:"fa-laptop-code",برمجة:"fa-laptop-code","حاسب آلي":"fa-computer",تاريخ:"fa-landmark",جغرافيا:"fa-earth-africa",دراسات:"fa-book-atlas",فلسفة:"fa-brain",منطق:"fa-lightbulb","علم نفس":"fa-users-line","تربية دينية":"fa-mosque",دين:"fa-mosque",فرنساوي:"fa-comments",فرنسي:"fa-comments"};function getSubjectIconClass(e){if(!e)return"fa-book";const t=e.trim().toLowerCase();for(const[n,s]of Object.entries(SUBJECT_ICONS_MAP))if(t.includes(n.toLowerCase()))return s;return"fa-book"}function resolveCardImg(e,t){return e?e.startsWith("http")?e:e.startsWith("/uploads/")?t+e:e.startsWith("uploads/")?t+"/"+e:e:"imges/man.webp"}let loadedTeachersList=[],activeSubjectFilter="all",studentRegisteredGrade=null,studentEducationType=null,studentUniversity="";async function initSubjectsDirectoryPage(){const e=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");try{loadedTeachersList=await(await fetch(`${e}/api/teachers`)).json()}catch(r){console.error("Error loading teachers:",r),loadedTeachersList=JSON.parse(localStorage.getItem("teachers")||"[]")}Array.isArray(loadedTeachersList)||(loadedTeachersList=[]);let t=null;try{t=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}studentRegisteredGrade=t&&t.role==="student"&&t.grade?t.grade.trim():null,studentEducationType=t?.role==="student"?t.educationType||"school":null,studentUniversity=t?.university||"";const s=new URLSearchParams(window.location.search).get("subject");s&&s.trim()?activeSubjectFilter=s.trim():activeSubjectFilter="all";const a=document.getElementById("studentGradeIndicator");if(a&&studentRegisteredGrade){a.style.display="inline-flex",a.className="student-grade-badge";const r=studentEducationType==="university"?`التعليم الجامعي${studentUniversity?` · ${studentUniversity}`:""}`:`مرحلتك الدراسية المسجلة: ${studentRegisteredGrade}`;a.innerHTML=`<i class="fas fa-user-graduate"></i> <strong>${r}</strong> (المعروض مخصص لك)`}buildSubjectChips(),renderDirectory()}function getGradeFilteredTeachers(){return studentEducationType?loadedTeachersList.filter(e=>{const t=["teacher","professor","company"].includes(e.providerType)?e.providerType:"teacher";return studentEducationType==="university"?t==="professor"||t==="company":t!=="teacher"?!1:!studentRegisteredGrade||!e.grades||!Array.isArray(e.grades)||e.grades.length===0?!0:e.grades.some(n=>{if(!n)return!1;const s=n.trim();return s===studentRegisteredGrade||studentRegisteredGrade.includes(s)||s.includes(studentRegisteredGrade)})}):loadedTeachersList}function buildSubjectChips(){const e=document.getElementById("dynamicSubjectChips");if(!e)return;const t=getGradeFilteredTeachers(),n={};t.forEach(a=>{const r=String(a.subjectAr||"").split("|").map(c=>c.trim()).filter(Boolean);(r.length?r:["أخرى"]).forEach(c=>{n[c]=(n[c]||0)+1})});const s=Object.keys(n);e.innerHTML=s.map(a=>{const r=getSubjectIconClass(a),c=n[a];return`
            <button class="grade-chip ${activeSubjectFilter.toLowerCase()===a.toLowerCase()?"active":""}" data-subject="${a}" onclick="selectSubjectFilter('${a}')">
                <i class="fas ${r}"></i> ${a} (${c})
            </button>
        `}).join(""),syncSubjectChips()}function syncSubjectChips(){document.querySelectorAll("#subjectsChipsBar .grade-chip").forEach(e=>{const t=e.dataset.subject;t&&t.toLowerCase()===activeSubjectFilter.toLowerCase()?e.classList.add("active"):e.classList.remove("active")})}function selectSubjectFilter(e){activeSubjectFilter=e,syncSubjectChips(),renderDirectory();const t=document.getElementById("subjectsContainer")||document.querySelector(".subjects-main-container");t&&t.scrollIntoView({behavior:"smooth",block:"start"})}function renderDirectory(){const e=document.getElementById("directoryLoading"),t=document.getElementById("directoryContent"),n=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),s=getGradeFilteredTeachers();if(!s||s.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-chalkboard-teacher"></i>
                <h3>لا يوجد معلمون متاحون حالياً لمرحلتك الدراسية</h3>
                <p>يمكنك مراجعة إدارة المنصة أو استعراض المواد لاحقاً.</p>
            </div>
        `;return}let a=s;if(activeSubjectFilter!=="all"&&(a=s.filter(i=>String(i.subjectAr||"").split("|").map(l=>l.trim().toLowerCase()).includes(activeSubjectFilter.toLowerCase()))),a.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-search"></i>
                <h3>لا يوجد معلمون مسجلون في مادة (${activeSubjectFilter}) حالياً</h3>
                <p>يمكنك الضغط على "جميع المواد" لرؤية باقي المواد والمعلمين المتاحين.</p>
                <button class="grade-chip active" style="margin-top:15px;" onclick="selectSubjectFilter('all')">
                    <i class="fas fa-th-large"></i> عرض جميع المواد
                </button>
            </div>
        `;return}const r={};a.forEach(i=>{const l=String(i.subjectAr||"").split("|").map(d=>d.trim()).filter(Boolean);(l.length?l:["مواد أخرى"]).forEach(d=>{r[d]||(r[d]=[]),r[d].push(i)})});const c=Object.entries(r);if(c.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-book"></i>
                <h3>لا توجد مواد مضافة حتى الآن</h3>
            </div>
        `;return}t.innerHTML=c.map(([i,l])=>{const d=encodeURIComponent(i),u=getSubjectIconClass(i),f=l.length===1?"معلم واحد":l.length===2?"معلمان":`${l.length} معلمين`;return`
            <div class="subject-row-block" id="subj-block-${d}">
                <!-- Header -->
                <div class="subject-row-header">
                    <div class="subject-row-title-wrap">
                        <div class="subject-icon-box">
                            <i class="fas ${u}"></i>
                        </div>
                        <div>
                            <h2 class="subject-row-title">${i}</h2>
                            <span class="subject-row-count">${f} متخصصين في هذا المجال</span>
                        </div>
                    </div>
                </div>

                <!-- Teacher cards flow into additional rows automatically. -->
                <div class="subject-teachers-row">
                    ${l.map(o=>{const p=resolveCardImg(o.imagePath,n),m=o.grades&&Array.isArray(o.grades)&&o.grades.length>0?o.grades.map(g=>`<span class="grade-pill-tag">${g}</span>`).join(""):'<span class="grade-pill-tag">جميع المراحل</span>';return`
                            <div class="teacher-side-card" onclick="window.location.href='teacher-profile?id=${o._id}'">
                                <div class="teacher-side-avatar-wrap">
                                    <img src="${p}" alt="${o.name}" class="teacher-side-avatar" onerror="this.src='imges/man.webp'">
                                </div>
                                <h3 class="teacher-side-name" title="${o.name}">${o.name}</h3>
                                <span class="teacher-side-subject-badge">${i}</span>
                                <div class="teacher-side-grades">
                                    ${m}
                                </div>
                                <a href="teacher-profile?id=${o._id}" class="teacher-side-btn" onclick="event.stopPropagation();">
                                    <i class="fas fa-play-circle"></i> الكورسات والمحاضرات
                                </a>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `}).join(""),e.style.display="none",t.style.display="grid"}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initSubjectsDirectoryPage):initSubjectsDirectoryPage();
