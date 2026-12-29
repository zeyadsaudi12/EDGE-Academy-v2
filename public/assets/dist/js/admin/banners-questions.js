function previewBannerImage(t){const n=document.getElementById("banner-preview-box"),r=document.getElementById("banner-preview-img");if(t.files&&t.files[0]){const e=new FileReader;e.onload=a=>{r.src=a.target.result,n.style.display="block"},e.readAsDataURL(t.files[0])}}async function uploadBanner(){const t=document.getElementById("banner-image-file"),n=document.getElementById("banner-title").value.trim(),r=document.getElementById("banner-link").value.trim(),e=document.getElementById("banner-order").value;if(!t.files||!t.files[0]){toast("يرجى اختيار صورة","error");return}const a=new FormData;a.append("image",t.files[0]),a.append("title",n),a.append("link",r),a.append("order",e);try{toast("جاري رفع الإعلان...","info");const i=await(await fetch(`${API}/api/banners`,{method:"POST",body:a})).json();i.success?(toast("تم رفع الإعلان بنجاح ✅","success"),t.value="",document.getElementById("banner-title").value="",document.getElementById("banner-link").value="",document.getElementById("banner-order").value="0",document.getElementById("banner-preview-box").style.display="none",loadAdminBanners()):toast("خطأ: "+i.message,"error")}catch{toast("خطأ في الاتصال بالخادم","error")}}let currentQuestionVideoId=null;async function fetchVideoQuestions(t=null){const n=document.getElementById("video-questions-modal-table");if(n){n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px;">جاري تحميل الأسئلة...</td></tr>';try{const r=JSON.parse(localStorage.getItem("currentUser")||"{}"),a=await(await fetch(`${API}/api/video-questions`)).json();if(a.success){let o=a.data||[];if(t&&(o=o.filter(s=>String(s.videoId)===String(t))),o.length===0){n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--txt3);">لا توجد أسئلة لهذه المحاضرة حالياً.</td></tr>';return}let i="";o.forEach(s=>{const d=`https://wa.me/2${s.studentPhone}?text=${encodeURIComponent(`أهلاً ${s.studentName}، بخصوص سؤالك عن فيديو (${s.videoTitle}):
"${s.question}"

الرد:
`)}`;i+=`
                                <tr>
                                    <td>
                                        <strong style="color: var(--txt);">${s.studentName}</strong>
                                        <div style="font-size: 11px; color: var(--txt3); margin-top: 2px;">${s.studentPhone}</div>
                                    </td>
                                    <td>
                                        <div style="white-space: pre-wrap; font-size: 0.95rem; color: var(--txt);">${s.question}</div>
                                    </td>
                                    <td style="font-size: 12px; color: var(--txt3);">${s.createdAt||"—"}</td>
                                    <td>
                                        <div style="display:flex; gap:8px;">
                                            <a href="${d}" target="_blank" class="topbar-btn" style="background: rgba(44,167,114,0.1); color: var(--green); border-color: rgba(44,167,114,0.2); font-size: 12px; padding: 6px 10px; text-decoration: none;">
                                                <i class="fab fa-whatsapp" style="font-size: 14px;"></i> رد
                                            </a>
                                            <button class="action-btn" onclick="deleteVideoQuestion('${s._id}')" style="background: rgba(231,76,60,0.1); color: var(--red);">
                                                <i class="ti ti-trash"></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `}),n.innerHTML=i}else n.innerHTML=`<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">${a.message}</td></tr>`}catch{n.innerHTML='<tr><td colspan="4" style="text-align:center; padding: 20px; color: var(--red);">خطأ في الاتصال بالسيرفر.</td></tr>'}}}async function deleteVideoQuestion(t){if(confirm("هل أنت متأكد من حذف هذا السؤال؟"))try{const n=JSON.parse(localStorage.getItem("currentUser")||"{}"),e=await(await fetch(`${API}/api/video-questions/${t}`,{method:"DELETE"})).json();e.success?(toast("تم الحذف بنجاح","success"),fetchVideoQuestions(currentQuestionVideoId)):toast(e.message,"error")}catch{toast("خطأ في الاتصال","error")}}async function loadAdminBanners(){const t=document.getElementById("banners-list");if(t)try{const r=await(await fetch(`${API}/api/banners`)).json();if(!r.success||r.banners.length===0){t.innerHTML='<p style="color:var(--txt3); text-align:center; padding: 30px 0;">لا توجد إعلانات حالياً</p>';return}t.innerHTML=r.banners.map(e=>`
                        <div style="display:flex; align-items:center; gap:12px; background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:10px; overflow:hidden;">
                            <img src="${e.imagePath&&(e.imagePath.startsWith("http")||e.imagePath.startsWith("data:"))?e.imagePath:e.imagePath?API+(e.imagePath.startsWith("/")?"":"/")+e.imagePath:"imges/man.webp"}" alt="" style="width:90px; height:60px; object-fit:cover; border-radius:7px; flex-shrink:0; background:#222;" onerror="this.src='imges/man.webp'">
                            <div style="flex:1; min-width:0;">
                                <div style="font-weight:700; font-size:13px; color:var(--txt); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${e.title||"(بدون عنوان)"}</div>
                                ${e.link?`<div style="font-size:11px; color:var(--teal); margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${e.link}</div>`:""}
                                <div style="font-size:11px; color:var(--txt3); margin-top:2px;">الترتيب: ${e.order}</div>
                            </div>
                            <button onclick="deleteBanner('${e._id}')" style="background:rgba(230,57,70,0.12); border:1px solid rgba(230,57,70,0.3); color:#ff6b6b; border-radius:7px; padding:6px 10px; cursor:pointer; font-size:13px; flex-shrink:0;">
                                <i class="ti ti-trash"></i>
                            </button>
                        </div>
                        `).join("")}catch{t.innerHTML='<p style="color:red; text-align:center;">خطأ في تحميل الإعلانات</p>'}}async function deleteBanner(t){showModal("حذف الإعلان","هل تريد حذف هذا الإعلان نهائياً؟",async()=>{try{const r=await(await fetch(`${API}/api/banners/${t}`,{method:"DELETE"})).json();r.success?(toast("تم حذف الإعلان بنجاح","success"),loadAdminBanners()):toast("خطأ: "+r.message,"error")}catch{toast("خطأ في الاتصال","error")}})}
