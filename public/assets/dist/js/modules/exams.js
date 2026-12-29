let _studentExamResults=[];async function loadStudentResults(){const r=JSON.parse(localStorage.getItem("currentUser"));if(!r)return;const i=document.getElementById("resSub"),l=document.getElementById("resTeach"),n=document.getElementById("student-results-tbody"),o=document.getElementById("student-results-table-wrapper"),a=document.getElementById("student-results-empty");if(n){n.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>',o&&(o.style.display="block"),a&&(a.style.display="none");try{const c=await(await fetch(`${API_URL}/api/exams/student/${r._id}/results`)).json();c.success&&c.results.length>0?(_studentExamResults=c.results,i&&i.options.length<=1&&(i.innerHTML='<option value="">كل المواد الدراسية</option>',[...new Set(c.results.map(p=>p.subject).filter(Boolean))].forEach(p=>{const u=document.createElement("option");u.value=p,u.textContent=p,i.appendChild(u)})),l&&l.options.length<=1&&(l.innerHTML='<option value="">كل المعلمين</option>',[...new Set(c.results.map(p=>p.teacherName).filter(Boolean))].forEach(p=>{const u=document.createElement("option");u.value=p,u.textContent=p,l.appendChild(u)})),filterStudentResults()):(o&&(o.style.display="none"),a&&(a.style.display="block",a.querySelector("p").textContent="لم تقم بإجراء أي امتحانات حتى الآن على المنصة"))}catch{n.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>'}}}window.renderRecentExamsPreview=function(r){const i=document.getElementById("recent-exams-preview-container");if(!i)return;if(!r||r.length===0){i.innerHTML=`
            <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:16px; padding:28px 20px; text-align:center;">
                <i class="fas fa-clipboard-list" style="font-size:2.2rem; color:var(--accent-gold); opacity:0.8; margin-bottom:12px; display:inline-block;"></i>
                <h4 style="margin:0 0 6px 0; font-weight:800; color:var(--text-dark);">لم تقم بإجراء أي امتحانات بعد</h4>
                <p style="margin:0 0 16px 0; font-size:0.88rem; opacity:0.75; color:var(--text-dark);">يمكنك البدء في خوض الامتحانات التفاعلية لقياس فهمك للدروس فوراً.</p>
                <a href="exams" style="display:inline-flex; align-items:center; gap:8px; padding:8px 20px; border-radius:999px; background:var(--accent-gold); color:#000; font-weight:800; text-decoration:none; font-size:0.88rem; margin:auto;">
                    <i class="fas fa-pen-to-square"></i> تصفح الامتحانات المتاحة
                </a>
            </div>
        `;return}const l=[...r].reverse().slice(0,3);i.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
            ${l.map(n=>{const o=Number(n.percentage||0);let a="rgba(34, 197, 94, 0.15)",t="#22c55e",c="ممتاز 🌟";o<50?(a="rgba(239, 68, 68, 0.15)",t="#ef4444",c="بحاجة لمراجعة ⚠️"):o<65?(a="rgba(249, 115, 22, 0.15)",t="#f97316",c="مقبول"):o<85&&(a="rgba(234, 179, 8, 0.15)",t="#eab308",c="جيد جداً 👍");const m=n.submittedAt?new Date(n.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",year:"numeric"}):"مؤخراً";return`
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${n.subject||"مادة دراسية"}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${m}
                                </span>
                            </div>
                            <h4 style="margin:0 0 6px 0; font-size:1rem; font-weight:800; color:var(--text-dark); line-height:1.4;">
                                ${n.examTitle||"امتحان إلكتروني"}
                            </h4>
                            <p style="margin:0; font-size:0.82rem; opacity:0.75; color:var(--text-dark);">
                                المعلم: ${n.teacherName||"معلم المادة"}
                            </p>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:12px; margin-top:2px;">
                            <div>
                                <span style="font-size:0.78rem; opacity:0.7; color:var(--text-dark); display:block;">الدرجة المستحقة:</span>
                                <b style="font-size:1.1rem; color:var(--text-dark); font-family:inherit;">${n.score} <span style="font-size:0.82rem; opacity:0.6;">من ${n.totalMarks}</span></b>
                            </div>
                            <div style="text-align:left;">
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${a}; color:${t};">
                                    ${o}% · ${c}
                                </span>
                            </div>
                        </div>
                    </div>
                `}).join("")}
        </div>
    `},window.filterStudentResults=function(){const r=document.getElementById("resSub").value,i=document.getElementById("resTeach").value,l=document.getElementById("student-results-tbody"),n=document.getElementById("student-results-table-wrapper"),o=document.getElementById("student-results-empty");if(!l)return;let a=[..._studentExamResults];if(r&&(a=a.filter(t=>t.subject===r)),i&&(a=a.filter(t=>t.teacherName===i)),a.length===0){n&&(n.style.display="none"),o&&(o.style.display="block",o.querySelector("p").textContent="لا توجد نتائج مطابقة للمادة أو المدرس المختارين");return}n&&(n.style.display="block"),o&&(o.style.display="none"),l.innerHTML=a.map(t=>{const c=t.isGraded?"تم التصحيح ✓":"⏳ قيد مراجعة المقالي",m=t.isGraded?"var(--primary-green)":"#dda852";return`

            <tr>

                <td style="font-weight:700; color:var(--text-dark);">${t.examTitle}</td>

                <td>${t.subject||"â€”"}</td>

                <td>${t.teacherName||"â€”"}</td>

                <td style="font-weight:700;">${t.score} / ${t.totalMarks}</td>

                <td>

                    <span style="color:${t.percentage>=50?"var(--primary-green)":"#ff6b6b"}; font-weight:800;">

                        ${t.percentage}%

                    </span>

                </td>

                <td style="color:${m}; font-weight:700;">${c}</td>

                <td>${new Date(t.submittedAt).toLocaleDateString("ar-EG")}</td>

            </tr>

        `}).join("")};async function renderFollowedTeachers(){const r=document.getElementById("tab-teachers");if(!r)return;const i=JSON.parse(localStorage.getItem("currentUser"));if(!i||!i.followedTeachers||i.followedTeachers.length===0){r.innerHTML=`

            <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}try{const o=(await(await fetch(`${API_URL}/api/teachers`)).json()).filter(t=>i.followedTeachers.includes(t._id));if(o.length===0){r.innerHTML=`

                <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}let a='<div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>';a+='<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">',o.forEach(t=>{a+=`

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${t.imagePath||"imges/1.webp"}" alt="${t.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${t.name}</h3>

                    <p class="teacher-subject">${t.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${t._id}')" style="margin-top: 10px; width: 100%;">تصفح البروفايل</button>

                </div>`}),a+="</div>",r.innerHTML=a}catch(l){console.error(l)}}function renderActiveStudentSubscriptions(r,i,l){const n=document.getElementById("student-active-subscriptions");if(!n)return;const o=Array.isArray(r.contentAccessBlocks)?r.contentAccessBlocks:[],a=s=>o.some(g=>g.contentType==="course"&&String(g.contentId)===String(s)),t=(s,g)=>o.some(d=>d.contentType==="video"&&String(d.contentId)===String(s)||d.contentType==="course"&&g&&String(d.contentId)===String(g)),c=(r.subscribedCourses||[]).map(s=>typeof s=="string"?{courseId:s}:s).filter(s=>s&&(s.courseId||s._id)),m=new Set(c.map(s=>String(s.courseId||s._id))),p=new Map(i.map(s=>[String(s._id),s])),u=c.map(s=>{const g=String(s.courseId||s._id),d=p.get(g),y=d?.title||"كورس مشترك به (غير متاح حالياً)",b=new Date(s.purchasedAt),h=Number.isFinite(b.getTime())?b.toLocaleDateString("ar-EG"):"—",v=s.codeUsed==="WALLET_BALANCE"?"مدفوع من المحفظة":s.codeUsed==="FREE_OPEN"?"اشتراك مجاني":"اشتراك نشط",x=a(g),w=d?x?'<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>':`<a class="subscription-action-btn" href="course-view?id=${encodeURIComponent(String(d._id))}"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> عرض الكورس</a>`:"—";return`<tr>
            <td>كورس</td>
            <td>${walletEscapeHtml(y)}</td>
            <td>${walletEscapeHtml(h)}</td>
            <td>${x?"موقوف من الإدارة":walletEscapeHtml(v)}</td>
            <td>${w}</td>
        </tr>`});(r.subscribedVideos||[]).map(s=>typeof s=="string"?{videoId:s}:s).filter(s=>s&&(s.videoId||s._id)).forEach(s=>{const g=String(s.videoId?._id||s.videoId||s._id),d=l.find(w=>String(w._id)===g);if(d?.courseId&&m.has(String(d.courseId)))return;const y=s.purchasedAt||s.activatedAt||s.createdAt,b=y?new Date(y):null,h=b&&Number.isFinite(b.getTime())?b.toLocaleDateString("ar-EG"):"—",v=d&&t(g,d.courseId),x=d?v?'<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>':`<button type="button" class="subscription-action-btn" onclick="watchVideo('${String(d._id)}')"><i class="fas fa-play" aria-hidden="true"></i> مشاهدة المحاضرة</button>`:"—";u.push(`<tr>
            <td>محاضرة</td>
            <td>${walletEscapeHtml(d?.title||"محاضرة مفعّلة (غير متاحة حالياً)")}</td>
            <td>${walletEscapeHtml(h)}</td>
            <td>${v?"موقوف من الإدارة":"اشتراك نشط"}</td>
            <td>${x}</td>
        </tr>`)}),n.innerHTML=u.length?`
        <div class="table-responsive">
            <table class="royal-table">
                <thead><tr><th>النوع</th><th>المحتوى</th><th>تاريخ التفعيل</th><th>الحالة</th><th>الإجراء</th></tr></thead>
                <tbody>${u.join("")}</tbody>
            </table>
        </div>`:'<div class="empty-state-royal"><i class="fas fa-calendar-alt"></i><p>لا توجد اشتراكات نشطة حالياً.</p></div>'}async function renderSubscribedVideos(){const r=document.getElementById("tab-my-courses"),i=document.getElementById("student-learning-library")||r;if(!i)return;const l=document.getElementById("student-active-subscriptions"),n=t=>{i.innerHTML=`<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(t)}</p></div>`},o=t=>{l&&(l.innerHTML=`<div class="empty-state-royal"><i class="fas fa-circle-info"></i><p>${escapeCardHtml(t)}</p></div>`)};let a;try{a=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{a=null}if(!a?._id){n("سجّل الدخول لعرض مكتبتك التعليمية."),o("سجّل الدخول لعرض اشتراكاتك.");return}n("جاري تحميل الكورسات والمحاضرات..."),o("جاري تحميل الاشتراكات...");try{const[t,c,m]=await Promise.all([fetch(`${API_URL}/api/users/${encodeURIComponent(a._id)}`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/videos`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/courses`,walletRequestOptions({cache:"no-store"}))]);if(!t.ok||!c.ok||!m.ok)throw new Error("تعذر جلب بيانات الاشتراكات من الخادم.");const[p,u,I]=await Promise.all([t.json(),c.json(),m.json()]);if(!p?.success||!p.user)throw new Error(p?.message||"تعذر تحميل بيانات حسابك.");a=Object.assign({},a,p.user),localStorage.setItem("currentUser",JSON.stringify(a));const s=(a.subscribedCourses||[]).map(e=>typeof e=="string"?{courseId:e}:e).filter(e=>e&&(e.courseId||e._id)),g=new Set(s.map(e=>String(e.courseId||e._id))),d=new Set((a.subscribedVideos||[]).map(e=>String(typeof e=="string"?e:e.videoId?._id||e.videoId||e._id||"")).filter(Boolean)),y=new Set((a.watchedVideos||[]).map(e=>String(typeof e=="string"?e:e.videoId?._id||e.videoId||"")).filter(Boolean)),b=Array.isArray(I)?I:[],h=Array.isArray(u)?u:[];window._allVideos=h;const v=b.filter(e=>g.has(String(e._id))),x=h.filter(e=>d.has(String(e._id))||y.has(String(e._id)));renderActiveStudentSubscriptions(a,b,h);const w=Array.isArray(a.contentAccessBlocks)?a.contentAccessBlocks:[],_=v.map(e=>{const E=resolveImg(e.imagePath)||"imges/st.jpg",$=w.some(f=>f.contentType==="course"&&String(f.contentId)===String(e._id));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(E)}" class="course-thumb" alt="${escapeCardHtml(e.title||"كورس")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${$?"#dc2626":"var(--primary-blue,#2563eb)"};font-weight:800">${$?"موقوف من الإدارة":"كورس مشترك فيه"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(e.title||"كورس")}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(e.teacherName||(e.providerType==="company"?"محتوى شركة":"كورس تعليمي"))}</p>
                    ${$?'<button class="edge-button edge-button--primary btn-join" type="button" disabled style="width:100%;margin-top:12px;opacity:.6;cursor:not-allowed">موقوف مؤقتًا</button>':`<a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(e._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>`}
                </div>
            </article>`}).join(""),k=x.map(e=>{const E=resolveImg(e.imagePath)||"imges/st.jpg",$=y.has(String(e._id)),f=w.some(S=>S.contentType==="video"&&String(S.contentId)===String(e._id)||S.contentType==="course"&&e.courseId&&String(S.contentId)===String(e.courseId));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(E)}" class="course-thumb" alt="${escapeCardHtml(e.title||"محاضرة")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${f?"#dc2626":"var(--primary-blue,#2563eb)"};font-weight:800">${f?"موقوف من الإدارة":$?"تمت مشاهدتها":"مفعّلة في حسابك"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(e.title||"محاضرة")}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(e._id)}')" ${f?"disabled":""} style="width:100%;margin-top:12px;${f?"opacity:.6;cursor:not-allowed;":""}">${f?"موقوف مؤقتًا":"مشاهدة المحاضرة"}</button>
                </div>
            </article>`}).join(""),T=_+k;i.innerHTML=`${T?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${T}</div>`:'<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`}catch(t){console.error("Failed to load student course library:",t),n("تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى."),o("تعذر تحميل الاشتراكات. حدّث الصفحة وحاول مرة أخرى.")}}
