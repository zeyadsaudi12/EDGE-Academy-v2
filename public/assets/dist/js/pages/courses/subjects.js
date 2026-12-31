const SUBJECT_ICONS_MAP={الرياضيات:"fa-calculator",رياضيات:"fa-calculator","رياضيات وتفاضل":"fa-square-root-variable","تفاضل وتكامل":"fa-infinity",العلوم:"fa-flask",علوم:"fa-flask","اللغة العربية":"fa-book-open",عربي:"fa-book-open","لغة عربية":"fa-book-open",الفيزياء:"fa-atom",فيزياء:"fa-atom",الكيمياء:"fa-vials",كيمياء:"fa-vials","اللغة الإنجليزية":"fa-language",انجليزي:"fa-language","لغة إنجليزية":"fa-language",الأحياء:"fa-dna",أحياء:"fa-dna","أحياء وجيولوجيا":"fa-dna",جيولوجيا:"fa-mountain",برمجه:"fa-laptop-code",برمجة:"fa-code","حاسب آلي":"fa-computer",تاريخ:"fa-landmark",جغرافيا:"fa-earth-africa",دراسات:"fa-book-atlas",فلسفة:"fa-brain",منطق:"fa-lightbulb","علم نفس":"fa-users-line","تربية دينية":"fa-mosque",دين:"fa-mosque",فرنساوي:"fa-comments",فرنسي:"fa-comments"};function getSubjectIconClass(e){if(!e)return"fa-book";const t=e.trim().toLowerCase();for(const[c,a]of Object.entries(SUBJECT_ICONS_MAP))if(t.includes(c.toLowerCase()))return a;return"fa-book"}function resolveCardImg(e,t){return e?e.startsWith("http")?e:e.startsWith("/uploads/")?t+e:e.startsWith("uploads/")?t+"/"+e:e:"imges/man.webp"}let loadedTeachersList=[],loadedSubjectCourses=null,activeSubjectFilter="all",studentRegisteredGrade=null,studentEducationType=null,studentUniversity="";async function initSubjectsDirectoryPage(){const e=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),t=fetch(`${e}/api/courses`).then(l=>{if(!l.ok)throw new Error;return l.json()}).catch(()=>null);try{loadedTeachersList=await(await fetch(`${e}/api/teachers`)).json()}catch(l){console.error("Error loading teachers:",l),loadedTeachersList=JSON.parse(localStorage.getItem("teachers")||"[]")}const c=await t;loadedSubjectCourses=Array.isArray(c)?c:null,Array.isArray(loadedTeachersList)||(loadedTeachersList=[]);let a=null;try{a=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}studentRegisteredGrade=a&&a.role==="student"&&a.grade?a.grade.trim():null,studentEducationType=a?.role==="student"?a.educationType||"school":null,studentUniversity=a?.university||"";const d=new URLSearchParams(window.location.search).get("subject");d&&d.trim()?activeSubjectFilter=d.trim():activeSubjectFilter="all";const r=document.getElementById("studentGradeIndicator");if(r&&studentRegisteredGrade){r.style.display="inline-flex",r.className="student-grade-badge";const l=studentEducationType==="university"?`التعليم الجامعي${studentUniversity?` · ${studentUniversity}`:""}`:`مرحلتك الدراسية المسجلة: ${studentRegisteredGrade}`;r.innerHTML=`<i class="fas fa-user-graduate"></i> <strong>${l}</strong> (المعروض مخصص لك)`}buildSubjectChips(),renderDirectory()}function getGradeFilteredTeachers(){return studentEducationType?loadedTeachersList.filter(e=>{const t=["teacher","professor","company"].includes(e.providerType)?e.providerType:"teacher";return studentEducationType==="university"?t==="professor"||t==="company":t!=="teacher"?!1:!studentRegisteredGrade||!e.grades||!Array.isArray(e.grades)||e.grades.length===0?!0:e.grades.some(c=>{if(!c)return!1;const a=c.trim();return a===studentRegisteredGrade||studentRegisteredGrade.includes(a)||a.includes(studentRegisteredGrade)})}):loadedTeachersList}function buildSubjectChips(){const e=document.getElementById("dynamicSubjectChips");if(!e)return;const t=getGradeFilteredTeachers(),c={};t.forEach(n=>{const d=String(n.subjectAr||"").split("|").map(r=>r.trim()).filter(Boolean);(d.length?d:["أخرى"]).forEach(r=>{c[r]=(c[r]||0)+1})});const a=Object.keys(c);e.innerHTML=a.map(n=>{const d=getSubjectIconClass(n),r=c[n];return`
            <button class="grade-chip ${activeSubjectFilter.toLowerCase()===n.toLowerCase()?"active":""}" data-subject="${n}" onclick="selectSubjectFilter('${n}')">
                <i class="fas ${d}"></i> ${n} (${r})
            </button>
        `}).join(""),syncSubjectChips()}function syncSubjectChips(){document.querySelectorAll("#subjectsChipsBar .grade-chip").forEach(e=>{const t=e.dataset.subject;t&&t.toLowerCase()===activeSubjectFilter.toLowerCase()?e.classList.add("active"):e.classList.remove("active")})}function selectSubjectFilter(e){activeSubjectFilter=e,syncSubjectChips(),renderDirectory();const t=document.getElementById("subjectsContainer")||document.querySelector(".subjects-main-container");t&&t.scrollIntoView({behavior:"smooth",block:"start"})}function renderDirectory(){const e=document.getElementById("directoryLoading"),t=document.getElementById("directoryContent"),c=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),a=getGradeFilteredTeachers();if(!a||a.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-chalkboard-teacher"></i>
                <h3>لا يوجد معلمون متاحون حالياً لمرحلتك الدراسية</h3>
                <p>يمكنك مراجعة إدارة المنصة أو استعراض المواد لاحقاً.</p>
            </div>
        `;return}let n=a;activeSubjectFilter!=="all"&&(n=a.filter(i=>String(i.subjectAr||"").split("|").map(s=>s.trim().toLowerCase()).includes(activeSubjectFilter.toLowerCase())));const d=(document.getElementById("subjectDirectorySearch")?.value||"").trim().toLocaleLowerCase("ar");if(d&&(n=n.filter(i=>[i.name,i.subjectAr].some(s=>String(s||"").toLocaleLowerCase("ar").includes(d)))),d&&!n.length){e.style.display="none",t.style.display="block",t.innerHTML='<div class="subjects-empty-state"><h3>لا توجد نتائج مطابقة</h3><p>جرّب كلمة بحث أخرى.</p></div>';return}if(n.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-search"></i>
                <h3>لا يوجد معلمون مسجلون في مادة (${activeSubjectFilter}) حالياً</h3>
                <p>يمكنك الضغط على "جميع المواد" لرؤية باقي المواد والمعلمين المتاحين.</p>
                <button class="grade-chip active" style="margin-top:15px;" onclick="selectSubjectFilter('all')">
                    <i class="fas fa-th-large"></i> عرض جميع المواد
                </button>
            </div>
        `;return}const r={};n.forEach(i=>{const s=String(i.subjectAr||"").split("|").map(u=>u.trim()).filter(Boolean);(s.length?s:["مواد أخرى"]).forEach(u=>{r[u]||(r[u]=[]),r[u].push(i)})});const l=Object.entries(r);if(l.length===0){e.style.display="none",t.style.display="block",t.innerHTML=`
            <div class="subjects-empty-state">
                <i class="fas fa-book"></i>
                <h3>لا توجد مواد مضافة حتى الآن</h3>
            </div>
        `;return}if(activeSubjectFilter==="all"){const i=document.createElement("div");i.className="catalogue-subject-grid",l.forEach(([s,u])=>{const p=document.createElement("article");p.className="catalogue-subject-card";const m=document.createElement("span");m.className="catalogue-subject-icon";const o=document.createElement("i");o.className="fas "+getSubjectIconClass(s),o.setAttribute("aria-hidden","true"),window.EdgeSubjectIcons?m.innerHTML=window.EdgeSubjectIcons.svg(getSubjectIconClass(s)):m.append(o);const h=document.createElement("h2");h.textContent=s;const y=document.createElement("p"),v=u.length===1?"معلم واحد":u.length===2?"معلمان":u.length+" معلمين";let b=null;loadedSubjectCourses&&(b=loadedSubjectCourses.filter(f=>{const S=loadedTeachersList.find(j=>String(j._id)===String(f.teacherId)),E=String(f.teacherSubject||S?.subjectAr||"").split("|").map(j=>j.trim()),L=["university","professional"].includes(f.audienceType)||!studentRegisteredGrade||!Array.isArray(f.grades)||!f.grades.length||f.grades.includes(studentRegisteredGrade);return!f.hidden&&L&&E.includes(s)}).length),y.textContent=v+(b===null?"":" • "+b+" كورس");const g=document.createElement("button");g.type="button",g.append(document.createTextNode("عرض الكل"));const w=document.createElement("span");w.setAttribute("aria-hidden","true"),w.textContent="←",g.append(w),g.addEventListener("click",()=>selectSubjectFilter(s)),p.append(m,h,y,g),i.append(p)}),t.replaceChildren(i),e.style.display="none",t.style.display="block";return}t.innerHTML=l.map(([i,s])=>{const u=encodeURIComponent(i),p=getSubjectIconClass(i),m=s.length===1?"معلم واحد":s.length===2?"معلمان":`${s.length} معلمين`;return`
            <div class="subject-row-block" id="subj-block-${u}">
                <!-- Header -->
                <div class="subject-row-header">
                    <div class="subject-row-title-wrap">
                        <div class="subject-icon-box">
                            <i class="fas ${p}"></i>
                        </div>
                        <div>
                            <h2 class="subject-row-title">${i}</h2>
                            <span class="subject-row-count">${m} متخصصين في هذا المجال</span>
                        </div>
                    </div>
                </div>

                <!-- Teacher cards flow into additional rows automatically. -->
                <div class="subject-teachers-row">
                    ${s.map(o=>{const h=resolveCardImg(o.imagePath,c),y=o.grades&&Array.isArray(o.grades)&&o.grades.length>0?o.grades.map(v=>`<span class="grade-pill-tag">${v}</span>`).join(""):'<span class="grade-pill-tag">جميع المراحل</span>';return`
                            <div class="teacher-side-card" onclick="window.location.href='teacher-profile?id=${o._id}'">
                                <div class="teacher-side-avatar-wrap">
                                    <img src="${h}" alt="${o.name}" class="teacher-side-avatar" onerror="this.src='imges/man.webp'">
                                </div>
                                <h3 class="teacher-side-name" title="${o.name}">${o.name}</h3>
                                <span class="teacher-side-subject-badge">${i}</span>
                                <div class="teacher-side-grades">
                                    ${y}
                                </div>
                                <a href="teacher-profile?id=${o._id}" class="teacher-side-btn" onclick="event.stopPropagation();">
                                    <i class="fas fa-play-circle"></i> الكورسات والمحاضرات
                                </a>
                            </div>
                        `}).join("")}
                </div>
            </div>
        `}).join(""),e.style.display="none",t.style.display="grid"}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",initSubjectsDirectoryPage):initSubjectsDirectoryPage(),document.getElementById("subjectDirectorySearch")?.addEventListener("input",renderDirectory);
