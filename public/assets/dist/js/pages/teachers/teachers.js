document.addEventListener("DOMContentLoaded",async()=>{const i=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),w=new URLSearchParams(window.location.search),l=w.get("teacherId"),b=w.get("id")||l;if(b){window.location.replace("teacher-profile?id="+encodeURIComponent(b));return}const r=JSON.parse(localStorage.getItem("currentUser")),m=r?.role==="student"&&r.educationType!=="university"?r.grade:null;let p=!1;if(!l){const t=document.querySelector(".royal-sidebar");t&&(t.style.display="none");const a=document.querySelector(".royal-wrapper");a&&(a.style.display="block");const s=document.querySelector(".royal-content");s&&(s.classList.add("teachers-directory-shell"),s.style.width="100%",s.innerHTML=`
                        <div class="glass-section-title">
                            <h3><i class="fas fa-users"></i> جميع معلمي منصة EDGE Academy</h3>
                        </div>
                        <div class="teachers-grid" id="allTeachersGrid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 24px; margin-top: 20px;">
                            <p style="color: var(--gray); text-align: center; width: 100%;">جاري تحميل المعلمين...</p>
                        </div>
                    `);try{let h=function(e){return!e||/(?:^|\/)man\.webp(?:\?|$)/i.test(e)?"/imges/teacher-placeholder.svg":e.startsWith("http")?e:e.startsWith("/uploads/")?i+e:e.startsWith("uploads/")?i+"/"+e:e},o=function(e){return String(e??"").replace(/[&<>"']/g,d=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[d])};var S=h,$=o;const n=await(await fetch(`${i}/api/teachers`)).json(),u=document.getElementById("allTeachersGrid");if(!n||n.length===0){u.innerHTML='<p style="color: var(--gray); text-align: center; width: 100%;">لا يوجد معلمون مضافون حالياً.</p>';return}u.innerHTML=n.map((e,d)=>{const g=`teacher-profile?id=${encodeURIComponent(e._id)}`,c=o(h(e.imagePath)),y=o(e.name||"مدرس EDGE"),I=o(e.subjectAr||"معلم");return`
                            <a href="${o(g)}" class="teacher-card teacher-directory-card" aria-label="عرض صفحة ${y}">
                                <div class="teacher-avatar-container">
                                    <span class="teacher-card-number" aria-hidden="true">${String(d+1).padStart(2,"0")}</span>
                                    <div class="teacher-avatar">
                                        <img src="${c}" alt="${y}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/imges/teacher-placeholder.svg'">
                                    </div>
                                </div>
                                <div class="teacher-card-meta">
                                    <div class="teacher-card-info">
                                        <h3 class="teacher-name">${y}</h3>
                                        <span class="teacher-subject">${I}</span>
                                    </div>
                                    <span class="teacher-directory-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg></span>
                                </div>
                            </a>
                        `}).join("")}catch(f){console.error(f);const n=document.getElementById("allTeachersGrid");n&&(n.innerHTML='<p style="color: red; text-align: center; width: 100%;">حدث خطأ في الاتصال بالخادم.</p>')}return}r&&(p=(r.followedTeachers||[]).includes(l),v());function v(){const t=document.getElementById("followBtn");t&&(p?(t.textContent="إلغاء المتابعة",t.style.background="#e63946",t.style.color="#fff"):(t.textContent="متابعة المعلم",t.style.background="var(--primary-red)",t.style.color="#13201c"))}window.toggleFollow=async function(){if(!r){alert("يجب تسجيل الدخول أولاً لمتابعة المعلم"),window.location.href="login";return}try{const a=await(await fetch(`${i}/api/users/${r._id}/follow`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({teacherId:l})})).json();a.success&&(p=a.isFollowing,r.followedTeachers=a.followedTeachers,localStorage.setItem("currentUser",JSON.stringify(r)),v())}catch(t){console.error(t)}};try{const s=(await(await fetch(`${i}/api/teachers`)).json()).find(e=>e._id===l);if(!s){alert("المعلم غير موجود"),window.location.href="/";return}document.getElementById("teacherAvatar").src=s.imagePath||"imges/man.webp",document.getElementById("teacherName").textContent=s.name,document.getElementById("teacherSubject").textContent=s.subjectAr,document.getElementById("teacherBio").textContent=s.bio;const u=(await(await fetch(`${i}/api/videos`)).json()).filter(e=>{const d=e.teacherId===l,g=!m||!e.grades||e.grades.length===0||e.grades.includes(m);return d&&g}),h=document.getElementById("teacherVideos");if(u.length===0){h.innerHTML=`<p style="color: var(--gray); text-align: center; width: 100%; padding: 40px 0;">لا توجد محاضرات متاحة لمرحلتك الدراسية (${m||"عام"}) مع هذا المعلم حالياً.</p>`;return}const o=new Set((r?.subscribedCourses||[]).map(e=>String(typeof e=="string"?e:e.courseId||e._id||"")));h.innerHTML=u.map(e=>{const g=r&&((r.subscribedVideos||[]).some(c=>String(typeof c=="object"?c.videoId?._id||c.videoId||c._id||"":c)===String(e._id))||e.courseId&&o.has(String(e.courseId)))?`<button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${e._id}')" style="width:100%;">مشاهدة المحاضرة !</button>`:`<button class="edge-button edge-button--secondary btn-enter" onclick="subscribeVideo('${e._id}')" style="width:100%;">اشترك الآن 💰</button>`;return`
                        <div class="course-card" style="flex: 0 0 320px; box-sizing: border-box;">
                            <img src="${e.imagePath||"imges/st.jpg"}" class="course-thumb" alt="${e.title}">
                            <div class="course-body">
                                <h3 class="course-title">${e.title}</h3>
                                <div class="course-price">${e.price||0} ج.م</div>
                                <div class="course-btns">
                                    ${g}
                                </div>
                            </div>
                        </div>
                    `}).join("")}catch(t){console.error(t)}});
