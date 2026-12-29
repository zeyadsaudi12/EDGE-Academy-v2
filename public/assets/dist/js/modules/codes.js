function handleGenerateCodes(t){t.preventDefault();const e=t.target,o=e.querySelector("select").value,n=parseInt(e.querySelector('input[name="count"]').value),l=parseInt(e.querySelector('input[name="price"]').value);if(!o){alert("❌ يرجى اختيار فيديو");return}const i=videos.find(d=>d._id===o),c=i?i.title:"فيديو";fetch(`${API_URL}/api/codes/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:o,videoTitle:c,count:n,value:l})}).then(d=>d.json()).then(d=>{d.success?(alert("✅ تم توليد "+d.codes.length+" أكواد بنجاح!"),e.reset(),loadDataFromDB().then(()=>{displayCodes(),exportCodes(o)})):alert("✅ تم توليد "+d.codes.length+" أكواد بنجاح!")}).catch(d=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(d)})}function toggleCode(t){const e=codes.find(o=>o._id===t);e&&fetch(`${API_URL}/api/codes/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({used:!e.used})}).then(o=>o.json()).then(o=>{o.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+o.message)}).catch(o=>console.error(o))}function deleteCode(t){confirm("هل أنت متأكد من حذف هذا الكود؟")&&fetch(`${API_URL}/api/codes/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+e.message)}).catch(e=>console.error(e))}function clearAllCodes(){confirm("هل أنت متأكد من مسح جميع الأكواد؟")&&fetch(`${API_URL}/api/codes`,{method:"DELETE"}).then(t=>t.json()).then(t=>{t.success&&loadDataFromDB().then(()=>{displayCodes(),alert("✅ تم مسح جميع الأكواد")})}).catch(t=>console.error(t))}function displayCodes(){const t=document.getElementById("codes-list");if(!t)return;t.innerHTML='<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';const e=codes.filter(n=>n.used||n.views>0),o=codes.filter(n=>!(n.used||n.views>0));e.length>0&&(t.innerHTML+="<h4>الأكواد المفعلة</h4>",e.forEach(n=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${n.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${n.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>المشاهدات:</label>

                    <input type="text" value="${n.views}/1" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${n.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${n._id}')">إلغاء التفعيل</button>

                    <button onclick="deleteCode('${n._id}')">حذف</button>

                </div>

            </div>`})),o.length>0&&(t.innerHTML+="<h4>الأكواد غير المفعلة</h4>",o.forEach(n=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${n.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${n.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${n.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${n._id}')">تفعيل</button>

                    <button onclick="deleteCode('${n._id}')">حذف</button>

                </div>

            </div>`})),e.length===0&&o.length===0&&(t.innerHTML+="<p>لا توجد أكواد.</p>")}function exportCodes(t){const e=codes.filter(i=>i.videoId===t);if(!e||e.length===0){alert("لا توجد أكواد لهذا الفيديو لتصديرها.");return}let o="data:text/csv;charset=utf-8,\uFEFF";o+=`الكود,القيمة,الفيديو,الحالة,المشاهدات
`,e.forEach(i=>{const c=i.used?"مستعمل":"غير مستعمل";o+=`${i.code},${i.value},"${i.videoTitle}",${c},${i.views}/1
`});const n=encodeURI(o),l=document.createElement("a");l.setAttribute("href",n),l.setAttribute("download",`codes_${Date.now()}.csv`),document.body.appendChild(l),l.click(),document.body.removeChild(l)}function setPrice(t){const e=videos.find(o=>o._id===t);if(e){const o=document.getElementById("code-price");o&&(o.value=e.price)}}function populateVideoSelect(){const t=document.querySelector("#generate-codes select");t&&(t.innerHTML='<option value="">-- اختر فيديو --</option>',videos.forEach(e=>{t.innerHTML+=`<option value="${e._id}">${e.title}</option>`}))}function checkCenterCode(){const t=document.getElementById("centerCode"),e=document.getElementById("codePreview");if(!t||!e)return;const o=t.value.trim().toUpperCase();if(!o){alert("❌ يرجى إدخال الكود");return}const n=JSON.parse(localStorage.getItem("currentUser"));if(!n){alert("❌ يجب تسجيل الدخول أولاً"),window.location.href="login",window.location.href="login";return}fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:o,videoId:null,studentId:n._id})}).then(l=>l.json()).then(l=>{if(l.success){const i=l.code;e.style.display="block",e.innerHTML=`

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">✅ كود صحيح!</h4>

                    <p><strong>الفيديو:</strong> ${i.videoTitle||"â€”"}</p>

                    <p><strong>المشاهدات المتبقية:</strong> ${1-(i.views||0)} / 1</p>

                    <p><strong>القيمة:</strong> ${i.value||0} ج.م</p>

                    <button onclick="window.location.href = 'watch?videoId=${i.videoId}&code=${i.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        مشاهدة الفيديو الآن

                    </button>

                </div>`}else e.style.display="block",e.innerHTML=`<p style="color:red; padding:16px;">âŒ ${l.message||"كود غير صحيح"}</p>`}).catch(()=>{e.style.display="block",e.innerHTML='<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>'})}
