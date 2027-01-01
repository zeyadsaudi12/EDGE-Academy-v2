function previewBannerImage(t){const n=document.getElementById("banner-preview-box"),a=document.getElementById("banner-preview-img");if(t.files&&t.files[0]){const r=new FileReader;r.onload=e=>{a.src=e.target.result,n.style.display="block"},r.readAsDataURL(t.files[0])}}async function uploadBanner(){const t=document.getElementById("banner-image-file"),n=(document.getElementById("banner-title")?.value||"").trim(),a=(document.getElementById("banner-subtitle")?.value||"").trim(),r=(document.getElementById("banner-badge")?.value||"").trim(),e=(document.getElementById("banner-teacher")?.value||"").trim(),s=(document.getElementById("banner-grade")?.value||"").trim(),d=(document.getElementById("banner-cta-text")?.value||"").trim(),o=(document.getElementById("banner-link")?.value||"").trim(),l=document.getElementById("banner-order")?.value||"0";if(!t.files||!t.files[0]){toast("يرجى اختيار صورة","error");return}const i=new FormData;i.append("image",t.files[0]),i.append("title",n),i.append("subtitle",a),i.append("badge",r),i.append("teacherName",e),i.append("grade",s),i.append("ctaText",d),i.append("link",o),i.append("order",l);try{toast("جاري رفع الإعلان...","info");const c=await(await fetch(`${API}/api/banners`,{method:"POST",credentials:"include",body:i})).json();if(c.success){toast("تم رفع الإعلان بنجاح ✅","success"),t.value="",["banner-title","banner-subtitle","banner-badge","banner-teacher","banner-grade","banner-cta-text","banner-link"].forEach(f=>{const u=document.getElementById(f);u&&(u.value="")});const p=document.getElementById("banner-order");p&&(p.value="0");const g=document.getElementById("banner-preview-box");g&&(g.style.display="none"),loadAdminBanners()}else toast("خطأ: "+c.message,"error")}catch{toast("خطأ في الاتصال بالخادم","error")}}let currentQuestionVideoId=null;async function fetchVideoQuestions(t=null){const n=document.getElementById("video-questions-modal-table");if(n){n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px;">جاري تحميل الأسئلة...</td></tr>';try{const a=JSON.parse(localStorage.getItem("currentUser")||"{}"),e=await(await fetch(`${API}/api/video-questions`)).json();if(e.success){let s=e.data||[];if(t&&(s=s.filter(o=>String(o.videoId)===String(t))),s.length===0){n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--txt3);">لا توجد أسئلة لهذه المحاضرة حالياً.</td></tr>';return}let d="";s.forEach(o=>{const l=`https://wa.me/2${o.studentPhone}?text=${encodeURIComponent(`أهلاً ${o.studentName}، بخصوص سؤالك عن فيديو (${o.videoTitle}):
"${o.question}"

الرد:
`)}`;d+=`
                                <tr>
                                    <td>
                                        <strong style="color: var(--txt);">${o.studentName}</strong>
                                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${o.studentPhone}</div>
                                    </td>
                                    <td>
                                        <div style="white-space: pre-wrap; font-size: 0.95rem; color: var(--txt);">${o.question}</div>
                                    </td>
                                    <td style="font-size: 12px; color: var(--txt3);">${o.createdAt||"—"}</td>
                                    <td>
                                        <div style="display:flex; gap:8px;">
                                            <a href="${l}" target="_blank" class="topbar-btn" style="background: rgba(44,167,114,0.1); color: var(--green); border-color: rgba(44,167,114,0.2); font-size: 12px; padding: 6px 10px; text-decoration: none;">
                                                <i class="fab fa-whatsapp" style="font-size: 14px;"></i> رد
                                            </a>
                                            <button class="action-btn" onclick="deleteVideoQuestion('${o._id}')" style="background: rgba(231,76,60,0.1); color: var(--red);">
                                                <i class="ti ti-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `}),n.innerHTML=d}else n.innerHTML=`<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">${e.message}</td></tr>`}catch{n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">خطأ في الاتصال بالسيرفر.</td></tr>'}}}async function deleteVideoQuestion(t){if(confirm("هل أنت متأكد من حذف هذا السؤال؟"))try{const n=JSON.parse(localStorage.getItem("currentUser")||"{}"),r=await(await fetch(`${API}/api/video-questions/${t}`,{method:"DELETE"})).json();r.success?(toast("تم الحذف بنجاح","success"),fetchVideoQuestions(currentQuestionVideoId)):toast(r.message,"error")}catch{toast("خطأ في الاتصال","error")}}async function loadAdminBanners(){const t=document.getElementById("banners-list");if(t)try{const a=await(await fetch(`${API}/api/banners`)).json();if(!a.success||a.banners.length===0){t.innerHTML='<p style="color:var(--txt3); text-align:center; padding: 30px 0;">لا توجد إعلانات حالياً</p>';return}const r=e=>String(e??"").replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]);t.innerHTML=a.banners.map(e=>{const s=e.imagePath&&(e.imagePath.startsWith("http")||e.imagePath.startsWith("data:"))?e.imagePath:e.imagePath?API+(e.imagePath.startsWith("/")?"":"/")+e.imagePath:"imges/man.webp",d=[e.badge,e.teacherName,e.grade].filter(Boolean).map(r).join(" · ");return`
                        <div style="display:flex; align-items:center; gap:12px; background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:10px; overflow:hidden;">
                            <img src="${r(s)}" alt="" style="width:96px; height:64px; object-fit:cover; border-radius:7px; flex-shrink:0; background:#222;" onerror="this.src='imges/man.webp'">
                            <div style="flex:1; min-width:0;">
                                <div style="font-weight:700; font-size:13px; color:var(--txt); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${r(e.title||"(بدون عنوان)")}</div>
                                ${d?`<div style="font-size:11px; color:var(--blue, #3d8ef0); margin-top:2px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${d}</div>`:""}
                                ${e.subtitle?`<div style="font-size:11px; color:var(--txt2); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${r(e.subtitle)}</div>`:""}
                                ${e.link?`<div style="font-size:11px; color:var(--teal); margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${r(e.ctaText?`${e.ctaText}: `:"")}${r(e.link)}</div>`:""}
                                <div style="font-size:11px; color:var(--txt3); margin-top:2px;">الترتيب: ${Number(e.order)||0}</div>
                            </div>
                            <button onclick="deleteBanner('${r(e._id)}')" style="background:rgba(230,57,70,0.12); border:1px solid rgba(230,57,70,0.3); color:#ff6b6b; border-radius:7px; padding:6px 10px; cursor:pointer; font-size:13px; flex-shrink:0;">
                                <i class="ti ti-trash"></i>
                            </button>
                        </div>
                        `}).join("")}catch{t.innerHTML='<p style="color:red; text-align:center;">خطأ في تحميل الإعلانات</p>'}}async function deleteBanner(t){showModal("حذف الإعلان","هل تريد حذف هذا الإعلان نهائياً؟",async()=>{try{const a=await(await fetch(`${API}/api/banners/${t}`,{method:"DELETE"})).json();a.success?(toast("تم حذف الإعلان بنجاح","success"),loadAdminBanners()):toast("خطأ: "+a.message,"error")}catch{toast("خطأ في الاتصال","error")}})}
