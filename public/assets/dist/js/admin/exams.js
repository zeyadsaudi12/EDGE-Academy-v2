let _examQuestions=[],_examQIndex=0,_allExams=[],_currentResults=[],_activeExamId=null;function onExamTeacherChange(){const s=document.getElementById("exam-teacher-select").value,r=_teachers.find(a=>a._id===s),t=["professor","company"].includes(r?.providerType),e=!r||!t,n=document.getElementById("exam-grades-label");n&&(n.textContent=e?"الصفوف الدراسية *":"الفئة المستهدفة *"),document.querySelectorAll('input[name="exam-grades-check"]').forEach(a=>{const i=a.value==="طالب جامعي",l=a.closest(".grade-pill");l&&(l.style.display=(t?i:!i)?"":"none"),a.checked=t?i:!!(r?.grades&&r.grades.includes(a.value)),l&&l.classList.toggle("checked",a.checked)})}function addQuestion(o){const s=document.getElementById("exam-questions-container"),r=s.querySelector("p");r&&r.remove();const t=_examQIndex++,e=document.createElement("div");e.id=`exam-q-${t}`,e.style.cssText="background:var(--bg3); border:1px solid var(--border2); border-radius:10px; padding:14px;",o==="mcq"?e.innerHTML=`
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--teal);">📝 اختيار متعدد</span>
                            <button type="button" onclick="removeQuestion(${t})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال *" style="font-size:13px;">
                        </div>
                        <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px; margin-bottom:8px;">
                            <input type="text" class="q-opt" placeholder="الخيار أ" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار ب" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار ج" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                            <input type="text" class="q-opt" placeholder="الخيار د" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                        </div>
                        <div class="form-field">
                            <select class="q-correct" style="font-size:12px; padding:7px 10px;">
                                <option value="0">الإجابة الصحيحة: الخيار أ</option>
                                <option value="1">الإجابة الصحيحة: الخيار ب</option>
                                <option value="2">الإجابة الصحيحة: الخيار ج</option>
                                <option value="3">الإجابة الصحيحة: الخيار د</option>
                            </select>
                        </div>
                        <input type="hidden" class="q-type" value="mcq">
                    `:o==="truefalse"?e.innerHTML=`
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ</span>
                            <button type="button" onclick="removeQuestion(${t})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال *" style="font-size:13px;">
                        </div>
                        <div class="form-field">
                            <select class="q-correct" style="font-size:12px; padding:7px 10px;">
                                <option value="true">الإجابة الصحيحة: صح ✓</option>
                                <option value="false">الإجابة الصحيحة: خطأ ✗</option>
                            </select>
                        </div>
                        <input type="hidden" class="q-type" value="truefalse">
                    `:o==="essay"&&(e.innerHTML=`
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                            <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي</span>
                            <button type="button" onclick="removeQuestion(${t})" style="background:none; border:none; color:var(--txt3); cursor:pointer;">✕</button>
                        </div>
                        <div class="form-field" style="margin-bottom:8px;">
                            <input type="text" class="q-text" placeholder="نص السؤال المقالي *" style="font-size:13px;">
                        </div>
                        <div class="form-field">
                            <input type="text" class="q-correct" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:7px 10px; background:var(--bg2); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                        </div>
                        <input type="hidden" class="q-type" value="essay">
                    `),s.appendChild(e),updateExamCount()}function removeQuestion(o){const s=document.getElementById(`exam-q-${o}`);s&&s.remove(),updateExamCount()}function updateExamCount(){const s=document.getElementById("exam-questions-container").querySelectorAll('[id^="exam-q-"]').length;document.getElementById("exam-q-count").textContent=s,document.getElementById("exam-total-marks").textContent=s}function collectExamQuestions(){const s=document.getElementById("exam-questions-container").querySelectorAll('[id^="exam-q-"]'),r=[];let t=null;for(let e=0;e<s.length;e++){const n=s[e],a=e+1,i=n.querySelector(".q-text").value.trim(),l=n.querySelector(".q-type").value,d=n.querySelector(".q-correct").value;if(!i){t=`السؤال رقم ${a} لا يحتوي على نص. يرجى إدخال نص السؤال.`;break}if(l==="mcq"){const p=[...n.querySelectorAll(".q-opt")].map(u=>u.value.trim()),m=p.indexOf("");if(m!==-1){t=`السؤال رقم ${a} يحتوي على خيار فارغ (الخيار ${["أ","ب","ج","د"][m]}). يرجى ملء جميع الخيارات الأربعة.`;break}r.push({text:i,type:l,options:p,correctAnswer:d})}else l==="truefalse"?r.push({text:i,type:l,options:["صح","خطأ"],correctAnswer:d}):r.push({text:i,type:l,options:[],correctAnswer:d||""})}return t?(toast(t,"error"),null):r}let _smartExamFile=null,_smartAnswersFile=null;function onExamFileSelected(o){const s=o.target.files[0];s&&(_smartExamFile=s,document.getElementById("exam-file-label").textContent=s.name,toast("تم اختيار ملف الأسئلة: "+s.name,"success"))}function onAnswersFileSelected(o){const s=o.target.files[0];s&&(_smartAnswersFile=s,document.getElementById("exam-answers-label").textContent=s.name,toast("تم اختيار ملف الإجابات: "+s.name,"success"))}function toggleExamImportMode(o){o==="text"?(document.getElementById("exam-import-text-mode").style.display="block",document.getElementById("exam-import-file-mode").style.display="none"):(document.getElementById("exam-import-text-mode").style.display="none",document.getElementById("exam-import-file-mode").style.display="block")}async function triggerSmartImportFromText(){const o=document.getElementById("exam-text-input").value.trim(),s=document.getElementById("exam-answers-text-input").value.trim();if(!o){toast("يرجى لصق نص الأسئلة أولاً","error");return}toast("جاري استخراج الأسئلة والإجابات بالذكاء الاصطناعي...","info");try{const t=await(await fetch(`${API}/api/exams/parse-text`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questionsText:o,answersText:s})})).json();t.success?(toast(`تم استخراج ${t.questions.length} سؤال بنجاح!`,"success"),document.getElementById("exam-text-input").value="",document.getElementById("exam-answers-text-input").value="",renderExtractedQuestions(t.questions)):toast(t.message,"error")}catch{toast("حدث خطأ في الاتصال بالخادم","error")}}function renderExtractedQuestions(o){const s=document.getElementById("exam-questions-container"),r=s.querySelector("p");r&&r.remove(),o.forEach(t=>{const e=_examQIndex++,n=document.createElement("div");n.id=`exam-q-${e}`,n.style.cssText="background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:18px; margin-bottom:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1);",t.type==="mcq"?n.innerHTML=`
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--teal);"><i class="ti ti-checklist"></i> اختيار متعدد (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${e})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${t.text.replace(/"/g,"&quot;")}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;">
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(t.options[0]||"").replace(/"/g,"&quot;")}" placeholder="الخيار أ *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(t.options[1]||"").replace(/"/g,"&quot;")}" placeholder="الخيار ب *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(t.options[2]||"").replace(/"/g,"&quot;")}" placeholder="الخيار ج *" style="font-size:12px; padding:8px 12px;">
                                </div>
                                <div class="form-field">
                                    <input type="text" class="q-opt" value="${(t.options[3]||"").replace(/"/g,"&quot;")}" placeholder="الخيار د *" style="font-size:12px; padding:8px 12px;">
                                </div>
                            </div>
                            <div class="form-field">
                                <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                    <option value="" disabled ${t.correctAnswer?"":"selected"}>-- لم يتم التعرف على الإجابة (اختر) --</option>
                                    <option value="0" ${String(t.correctAnswer).trim()==="0"||String(t.correctAnswer).trim().toLowerCase()==="أ"||String(t.correctAnswer).trim().toLowerCase()==="a"?"selected":""}>الإجابة الصحيحة: الخيار أ</option>
                                    <option value="1" ${String(t.correctAnswer).trim()==="1"||String(t.correctAnswer).trim().toLowerCase()==="ب"||String(t.correctAnswer).trim().toLowerCase()==="b"?"selected":""}>الإجابة الصحيحة: الخيار ب</option>
                                    <option value="2" ${String(t.correctAnswer).trim()==="2"||String(t.correctAnswer).trim().toLowerCase()==="ج"||String(t.correctAnswer).trim().toLowerCase()==="c"?"selected":""}>الإجابة الصحيحة: الخيار ج</option>
                                    <option value="3" ${String(t.correctAnswer).trim()==="3"||String(t.correctAnswer).trim().toLowerCase()==="د"||String(t.correctAnswer).trim().toLowerCase()==="d"?"selected":""}>الإجابة الصحيحة: الخيار د</option>
                                </select>
                            </div>
                            <input type="hidden" class="q-type" value="mcq">
                        `:t.type==="truefalse"?n.innerHTML=`
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${e})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${t.text.replace(/"/g,"&quot;")}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div class="form-field">
                                <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                    <option value="true" ${t.correctAnswer.includes("صح")||t.correctAnswer.toLowerCase()==="true"?"selected":""}>الإجابة الصحيحة: صح ✓</option>
                                    <option value="false" ${t.correctAnswer.includes("خطأ")||t.correctAnswer.toLowerCase()==="false"?"selected":""}>الإجابة الصحيحة: خطأ ✗</option>
                                </select>
                            </div>
                            <input type="hidden" class="q-type" value="truefalse">
                        `:n.innerHTML=`
                            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي (مستخرج)</span>
                                <button type="button" onclick="removeQuestion(${e})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                            </div>
                            <div class="form-field" style="margin-bottom:8px;">
                                <input type="text" class="q-text" value="${t.text.replace(/"/g,"&quot;")}" placeholder="نص السؤال المقالي *" style="font-size:13px; font-weight:600;">
                            </div>
                            <div class="form-field">
                                <input type="text" class="q-correct" value="${t.correctAnswer||""}" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:8px 12px;">
                            </div>
                            <input type="hidden" class="q-type" value="essay">
                        `,s.appendChild(n)}),updateExamCount()}async function triggerSmartImport(){if(!_smartExamFile){toast("يرجى اختيار ملف الأسئلة أولاً","error");return}const o=new FormData;o.append("examFile",_smartExamFile),_smartAnswersFile&&o.append("answerFile",_smartAnswersFile),toast("جاري استخراج الأسئلة والإجابات وتفريغها...","info");try{const r=await(await fetch(`${API}/api/exams/upload-file`,{method:"POST",body:o})).json();if(r.success){toast(`تم استخراج ${r.questions.length} سؤال بنجاح!`,"success");const t=document.getElementById("exam-questions-container"),e=t.querySelector("p");e&&e.remove(),r.questions.forEach(n=>{const a=_examQIndex++,i=document.createElement("div");i.id=`exam-q-${a}`,i.style.cssText="background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:18px; margin-bottom:12px; box-shadow:0 4px 12px rgba(0,0,0,0.1);",n.type==="mcq"?i.innerHTML=`
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--teal);"><i class="ti ti-checklist"></i> اختيار متعدد (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${a})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${n.text}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:8px;">
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${n.options[0]||""}" placeholder="الخيار أ *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${n.options[1]||""}" placeholder="الخيار ب *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${n.options[2]||""}" placeholder="الخيار ج *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                        <div class="form-field">
                                            <input type="text" class="q-opt" value="${n.options[3]||""}" placeholder="الخيار د *" style="font-size:12px; padding:8px 12px;">
                                        </div>
                                    </div>
                                    <div class="form-field">
                                        <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                            <option value="" disabled ${n.correctAnswer?"":"selected"}>-- لم يتم التعرف على الإجابة (اختر) --</option>
                                            <option value="0" ${String(n.correctAnswer).trim()==="0"||String(n.correctAnswer).trim().toLowerCase()==="أ"||String(n.correctAnswer).trim().toLowerCase()==="a"?"selected":""}>الإجابة الصحيحة: الخيار أ</option>
                                            <option value="1" ${String(n.correctAnswer).trim()==="1"||String(n.correctAnswer).trim().toLowerCase()==="ب"||String(n.correctAnswer).trim().toLowerCase()==="b"?"selected":""}>الإجابة الصحيحة: الخيار ب</option>
                                            <option value="2" ${String(n.correctAnswer).trim()==="2"||String(n.correctAnswer).trim().toLowerCase()==="ج"||String(n.correctAnswer).trim().toLowerCase()==="c"?"selected":""}>الإجابة الصحيحة: الخيار ج</option>
                                            <option value="3" ${String(n.correctAnswer).trim()==="3"||String(n.correctAnswer).trim().toLowerCase()==="د"||String(n.correctAnswer).trim().toLowerCase()==="d"?"selected":""}>الإجابة الصحيحة: الخيار د</option>
                                        </select>
                                    </div>
                                    <input type="hidden" class="q-type" value="mcq">
                                `:n.type==="truefalse"?i.innerHTML=`
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--gold);">✅ صح / خطأ (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${a})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${n.text}" placeholder="نص السؤال *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div class="form-field">
                                        <select class="q-correct" style="font-size:12px; padding:8px 12px;">
                                            <option value="true" ${n.correctAnswer.includes("صح")||n.correctAnswer.toLowerCase()==="true"?"selected":""}>الإجابة الصحيحة: صح ✓</option>
                                            <option value="false" ${n.correctAnswer.includes("خطأ")||n.correctAnswer.toLowerCase()==="false"?"selected":""}>الإجابة الصحيحة: خطأ ✗</option>
                                        </select>
                                    </div>
                                    <input type="hidden" class="q-type" value="truefalse">
                                `:i.innerHTML=`
                                    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                        <span style="font-size:12px; font-weight:700; color:var(--purple);">📝 سؤال مقالي (مستخرج)</span>
                                        <button type="button" onclick="removeQuestion(${a})" style="background:none; border:none; color:var(--txt3); cursor:pointer;"><i class="ti ti-trash"></i></button>
                                    </div>
                                    <div class="form-field" style="margin-bottom:8px;">
                                        <input type="text" class="q-text" value="${n.text}" placeholder="نص السؤال المقالي *" style="font-size:13px; font-weight:600;">
                                    </div>
                                    <div class="form-field">
                                        <input type="text" class="q-correct" value="${n.correctAnswer}" placeholder="الإجابة النموذجية (اختياري)" style="font-size:12px; padding:8px 12px;">
                                    </div>
                                    <input type="hidden" class="q-type" value="essay">
                                `,t.appendChild(i)}),updateExamCount(),_smartExamFile=null,_smartAnswersFile=null,document.getElementById("exam-file-label").textContent="ملف الأسئلة *",document.getElementById("exam-answers-label").textContent="ملف الإجابات (اختياري)"}else toast(r.message,"error")}catch{toast("حدث خطأ في الاتصال بالخادم","error")}}async function handleCreateExam(){const o=document.getElementById("exam-title").value.trim(),s=document.getElementById("exam-desc").value.trim(),r=document.getElementById("exam-teacher-select"),t=r.value,e=r.options[r.selectedIndex].text,n=parseInt(document.getElementById("exam-duration").value)||30,i=document.getElementById("exam-random-enable").value==="true"&&parseInt(document.getElementById("exam-random-count").value)||0,l=[...document.querySelectorAll('input[name="exam-grades-check"]:checked')].map(u=>u.value),d=collectExamQuestions();if(!o){toast("يرجى إدخال عنوان الامتحان","error");return}if(!t){toast("يرجى اختيار المعلم","error");return}if(l.length===0){toast("يرجى اختيار صف دراسي واحد على الأقل","error");return}if(!d){toast("يرجى ملء جميع حقول الأسئلة بشكل كامل","error");return}if(d.length===0){toast("يرجى إضافة سؤال واحد على الأقل","error");return}const c=_teachers.find(u=>u._id===t),p=c?c.subjectAr:"",m=d.length;toast("جاري حفظ الامتحان...","info");try{const x=await(await fetch(`${API}/api/exams`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:o,description:s,teacherId:t,teacherName:e,subject:p,grades:l,duration:n,totalMarks:m,questions:d,randomCount:i})})).json();x.success?(toast("تم إنشاء الامتحان بنجاح!","success"),clearExamForm(),loadExamsAdmin(),showExamSubSection("manage-exams",document.getElementById("nav-sub-manage-exams"))):toast("خطأ: "+x.message,"error")}catch{toast("خطأ في الاتصال بالسيرفر","error")}}function clearExamForm(){document.getElementById("exam-title").value="",document.getElementById("exam-desc").value="",document.getElementById("exam-teacher-select").value="",onExamTeacherChange(),document.getElementById("exam-duration").value="30",document.getElementById("exam-random-enable").value="false",document.getElementById("exam-random-count").value="10",document.getElementById("exam-random-count-field").style.display="none",document.querySelectorAll('input[name="exam-grades-check"]').forEach(o=>{o.checked=!1,o.closest(".grade-pill").classList.remove("checked")}),document.getElementById("exam-questions-container").innerHTML=`
                    <p style="color:var(--txt3); font-size:13px; text-align:center; padding:20px;">
                        اضغط "اختيار متعدد" أو "صح / خطأ" أو "سؤال مقالي" أو "استخراج من ملف" للبدء
                    </p>`,_examQIndex=0,updateExamCount()}async function loadExamsAdmin(){const o=document.getElementById("admin-exams-list");if(o){o.innerHTML='<p style="color:var(--txt3); text-align:center; padding:30px;"><i class="ti ti-loader ti-spin" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>جاري التحميل...</p>';try{const s=typeof API<"u"&&API?API:window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),t=await(await fetch(`${s}/api/exams/admin`)).json();if(!t.success&&!Array.isArray(t)){o.innerHTML='<p style="color:red;text-align:center;padding:20px;">خطأ في تحميل الامتحانات</p>';return}const e=Array.isArray(t.exams)?t.exams:Array.isArray(t)?t:[];_allExams=e,window._allExams=e;try{populateResultsFilters()}catch(d){console.warn("Failed to populate results filters:",d)}const n=document.getElementById("add-video-required-exam");if(n){const d=n.value;n.innerHTML='<option value="">-- بدون امتحان قبلي (المحاضرة تفتح مباشرة) --</option>',e.forEach(c=>{const p=c.questions&&Array.isArray(c.questions)?c.questions.length:0,m=c._id===d?"selected":"";n.innerHTML+=`<option value="${escapeAdminHtml(c._id)}" ${m}>${escapeAdminHtml(c.title)} (${escapeAdminHtml(c.subject||"")} - ${p} سؤال)</option>`})}const a=document.getElementById("nav-exams-count");a&&(a.textContent=e.length);const i=document.getElementById("exams-tab-badge");i&&(i.textContent=e.length);const l=document.getElementById("exams-count-label");l&&(l.textContent=`${e.length} امتحان مضاف`),renderAdminExamsList()}catch(s){console.error("loadExamsAdmin error:",s),o.innerHTML='<p style="color:red; text-align:center; padding:20px;"><i class="ti ti-alert-triangle" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>خطأ في الاتصال بالخادم، يرجى المحاولة لاحقاً</p>'}}}window.loadExamsAdmin=loadExamsAdmin;function renderAdminExamsList(){const o=document.getElementById("admin-exams-list");if(!o)return;const s=(document.getElementById("admin-exams-search")?.value||"").toLowerCase().trim(),r=document.getElementById("admin-exams-grade-filter")?.value||"";let t=_allExams&&Array.isArray(_allExams)?[..._allExams]:[];if(s&&(t=t.filter(e=>e.title&&e.title.toLowerCase().includes(s)||e.subject&&e.subject.toLowerCase().includes(s)||e.teacherName&&e.teacherName.toLowerCase().includes(s))),r&&(t=t.filter(e=>e.grades&&Array.isArray(e.grades)&&e.grades.includes(r))),t.length===0){const e=s||r?"لا توجد امتحانات تطابق معايير البحث والفلترة":"لا توجد امتحانات مضافة بعد";o.innerHTML=`<p style="color:var(--txt3); text-align:center; padding:30px;"><i class="ti ti-clipboard-x" style="font-size:2rem;display:block;margin-bottom:8px;"></i>${e}</p>`;return}o.innerHTML=t.map(e=>{const n=e.questions&&Array.isArray(e.questions)?e.questions.length:0,a=e.results&&Array.isArray(e.results)?e.results.length:0,i=(e.title||"امتحان").replace(/'/g,"\\'").replace(/"/g,"&quot;"),l=e.grades&&Array.isArray(e.grades)&&e.grades.length>0?e.grades.join(" | "):"لكل الصفوف";return`
                    <div style="background:var(--bg3); border:1px solid var(--border2); border-radius:12px; padding:16px; transition:all 0.2s ease;">
                        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                            <div style="flex:1; min-width:260px;">
                                <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                                    <span class="badge" style="background:rgba(221,168,82,0.15); color:var(--accent); font-weight:700; font-size:11px; padding:3px 8px; border-radius:6px;">
                                        <i class="ti ti-clipboard-check"></i> امتحان
                                    </span>
                                    <div style="font-weight:700; font-size:15px; color:var(--txt);">${e.title||"امتحان بدون عنوان"}</div>
                                </div>
                                <div style="font-size:12px; color:var(--txt3); display:flex; gap:12px; flex-wrap:wrap; margin-bottom:6px;">
                                    <span>👨‍🏫 ${e.teacherName||"—"}</span>
                                    <span>📚 ${e.subject||"—"}</span>
                                    <span>⏱ ${e.duration||30} دقيقة</span>
                                    <span>❓ ${n} سؤال</span>
                                </div>
                                <div style="font-size:11px; color:var(--txt3); margin-bottom:4px;">
                                    🎓 ${l}
                                </div>
                                <div style="font-size:12px; color:var(--green); font-weight:600;">
                                    📊 ${a} طالب أجرى الامتحان
                                </div>
                            </div>
                            <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                                <a href="exams?examId=${e._id}" target="_blank" class="topbar-btn" style="text-decoration:none; display:inline-flex; align-items:center; gap:4px; font-size:12px; background:rgba(46,196,182,0.12); color:var(--teal); border:1px solid rgba(46,196,182,0.25);">
                                    <i class="ti ti-external-link"></i> معاينة
                                </a>
                                <button class="topbar-btn" onclick="viewExamResults('${e._id}', '${i}')" style="display:inline-flex; align-items:center; gap:4px; font-size:12px; background:rgba(67,97,238,0.12); color:var(--blue); border:1px solid rgba(67,97,238,0.25);">
                                    <i class="ti ti-chart-bar"></i> النتائج (${a})
                                </button>
                                <button class="topbar-btn" onclick="deleteExamAdmin('${e._id}')" style="color:var(--accent2); background:rgba(255,107,107,0.1); border:1px solid rgba(255,107,107,0.25); font-size:12px;">
                                    <i class="ti ti-trash"></i> حذف
                                </button>
                            </div>
                        </div>
                    </div>`}).join("")}window.renderAdminExamsList=renderAdminExamsList;function switchExamManageTab(o){const s=document.getElementById("tab-btn-exams-list"),r=document.getElementById("tab-btn-exams-results"),t=document.getElementById("card-exams-list"),e=document.getElementById("exam-results-panel");if(o==="results"){s&&(s.classList.remove("active"),s.classList.remove("edge-button--selected")),r&&(r.classList.add("active"),r.classList.add("edge-button--selected")),t&&(t.style.display="none"),e&&(e.style.display="block"),populateResultsFilters();const n=document.getElementById("results-filter-exam");n&&!n.value&&n.options.length>1&&(n.selectedIndex=1,loadExamResultsFromFilter())}else s&&(s.classList.add("active"),s.classList.add("edge-button--selected")),r&&(r.classList.remove("active"),r.classList.remove("edge-button--selected")),t&&(t.style.display="block"),e&&(e.style.display="none")}window.switchExamManageTab=switchExamManageTab;function populateResultsFilters(){const o=document.getElementById("results-filter-teacher");if(!o)return;const s=o.value;o.innerHTML='<option value="">-- كل المعلمين --</option>',_teachers&&Array.isArray(_teachers)&&_teachers.forEach(r=>{o.innerHTML+=`<option value="${r._id}">${r.name}</option>`}),s&&(o.value=s),onResultsFilterChange(!1)}window.populateResultsFilters=populateResultsFilters;function onResultsFilterChange(o=!1){const s=document.getElementById("results-filter-teacher")?.value||"",r=document.getElementById("results-filter-grade")?.value||"",t=document.getElementById("results-filter-exam");if(!t)return;const e=t.value;t.innerHTML='<option value="">-- اختر الامتحان --</option>';let n=_allExams&&Array.isArray(_allExams)?[..._allExams]:[];s&&(n=n.filter(a=>a.teacherId===s)),r&&(n=n.filter(a=>a.grades&&Array.isArray(a.grades)&&a.grades.includes(r))),n.forEach(a=>{t.innerHTML+=`<option value="${a._id}">${a.title} (${a.teacherName||"—"})</option>`}),e&&n.some(a=>a._id===e)?t.value=e:o&&n.length>0?(t.value=n[0]._id,loadExamResultsFromFilter()):n.length===0&&loadExamResultsFromFilter()}window.onResultsFilterChange=onResultsFilterChange;function loadExamResultsFromFilter(){const s=document.getElementById("results-filter-exam")?.value;if(!s){const e=document.getElementById("exam-results-table");e&&(e.innerHTML='<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--txt3);">يرجى اختيار الامتحان من القائمة بالأعلى لعرض نتائجه</td></tr>');const n=document.getElementById("exam-results-title");n&&(n.textContent="حدد المعلم والمرحلة والامتحان لعرض الكشف"),_currentResults=[],filterResultsTable();return}const r=_allExams&&Array.isArray(_allExams)?_allExams.find(e=>e._id===s):null,t=r?r.title:"نتائج الامتحان";viewExamResults(s,t)}window.loadExamResultsFromFilter=loadExamResultsFromFilter;async function deleteExamAdmin(o){showModal("حذف الامتحان","هل أنت متأكد من حذف هذا الامتحان؟ لا يمكن التراجع عن هذا الإجراء.",async()=>{const s=typeof API<"u"&&API?API:window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");(await(await fetch(`${s}/api/exams/${o}`,{method:"DELETE"})).json()).success?(toast("تم حذف الامتحان","success"),loadExamsAdmin()):toast("خطأ في الحذف","error")})}async function viewExamResults(o,s){_activeExamId=o,switchExamManageTab("results");const r=document.getElementById("exam-results-panel"),t=document.getElementById("exam-results-table"),e=document.getElementById("exam-results-title");if(e&&(e.textContent=s||"نتائج الامتحان"),_allExams&&Array.isArray(_allExams)){const n=_allExams.find(a=>a._id===o);if(n){const a=document.getElementById("results-filter-teacher"),i=document.getElementById("results-filter-grade"),l=document.getElementById("results-filter-exam");a&&n.teacherId&&(a.value=n.teacherId),i&&n.grades&&n.grades.length>0&&(i.value=n.grades[0]),onResultsFilterChange(!1),l&&(l.value=o)}}r&&(r.style.display="block"),t&&(t.innerHTML='<tr><td colspan="7" style="text-align:center; padding:30px; color:var(--txt3);"><i class="ti ti-loader ti-spin" style="font-size:1.5rem;display:block;margin-bottom:8px;"></i>جاري تحميل النتائج...</td></tr>');try{const n=typeof API<"u"&&API?API:window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");_currentResults=(await(await fetch(`${n}/api/exams/${o}/results`)).json()).results||[],filterResultsTable()}catch{t&&(t.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في تحميل النتائج</td></tr>')}}window.viewExamResults=viewExamResults;function filterResultsTable(){const o=(document.getElementById("result-search-input")?.value||"").toLowerCase().trim(),s=document.getElementById("exam-results-table");if(!s||!_currentResults)return;let r=[..._currentResults];o&&(r=r.filter(e=>(e.studentName||"").toLowerCase().includes(o)||(e.studentPhone||"").includes(o)));const t=document.getElementById("results-count-badge");if(t&&(t.textContent=`${r.length} طالب`),r.length===0){s.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--txt3);">لا توجد نتائج مطابقة</td></tr>';return}s.innerHTML=r.map(e=>{const n=e.isGraded?"تم التصحيح ✓":"⏳ معلق للتصحيح",a=e.isGraded?"var(--green)":"var(--gold)",i=_activeExamId;return`
                        <tr>
                            <td style="font-weight:700; color:var(--accent);">${e.studentName||"—"}</td>
                            <td style="direction:ltr;">${e.studentPhone||"—"}</td>
                            <td style="font-weight:700;">${e.score}</td>
                            <td>
                                <span style="color:${e.percentage>=50?"var(--green)":"var(--accent2)"}; font-weight:700;">
                                    ${e.percentage}%
                                </span>
                            </td>
                            <td style="color:${a}; font-weight:600;">${n}</td>
                            <td>${new Date(e.submittedAt).toLocaleDateString("ar-EG")}</td>
                            <td>
                                <div style="display:flex; gap:6px;">
                                    <button class="topbar-btn" style="padding:4px 8px; font-size:11px;" onclick="openGradeEssayModal('${i}', '${e.studentId}', '${e.studentName}')">
                                        <i class="ti ti-checklist"></i> تصحيح المقالي
                                    </button>
                                    <button class="topbar-btn" style="padding:4px 8px; font-size:11px; color:var(--accent2); border-color:rgba(230,57,70,0.3);" onclick="resetStudentAttempt('${i}', '${e.studentId}', '${e.studentName}')">
                                        <i class="ti ti-refresh"></i> إعادة الامتحان
                                    </button>
                                </div>
                            </td>
                        </tr>
                    `}).join("")}function resetStudentAttempt(o,s,r){showModal("إعادة تعيين الامتحان",`هل أنت متأكد من حذف محاولة الطالب "${r}" والسماح له بإعادة هذا الامتحان مرة أخرى؟`,async()=>{try{const t=await fetch(`${API}/api/exams/${o}/results/${s}`,{method:"DELETE"});if(!t.ok){const n=await t.text();console.error("تفاصيل خطأ السيرفر:",n),toast(`حدث خطأ في السيرفر بكود: ${t.status} (تأكد من إعادة تشغيل السيرفر)`,"error");return}const e=await t.json();e.success?(toast("تم حذف المحاولة والسماح للطالب بإعادة الامتحان بنجاح","success"),viewExamResults(o,document.getElementById("exam-results-title").textContent),loadExamsAdmin()):toast("فشل التعديل: "+e.message,"error")}catch(t){console.error("خطأ الاتصال:",t),toast("خطأ في الاتصال بالخادم، تأكد من تشغيل السيرفر ومزامنة الكود","error")}})}function exportResultsCSV(){if(!_currentResults||_currentResults.length===0){toast("لا توجد نتائج لتصديرها لهذا الامتحان","error");return}const o=document.getElementById("exam-results-title").textContent||"results";let s=`\uFEFFاسم الطالب,رقم الهاتف,الدرجة,النسبة,الحالة,تاريخ التسليم
`;_currentResults.forEach(e=>{const n=e.isGraded?"تم التصحيح":"قيد المراجعة",a=new Date(e.submittedAt).toLocaleDateString("ar-EG");s+=`"${e.studentName||""}",${e.studentPhone||""},${e.score},${e.percentage}%,${n},${a}
`});const r=new Blob([s],{type:"text/csv;charset=utf-8;"}),t=document.createElement("a");t.href=URL.createObjectURL(r),t.download=`نتائج_${o}_${Date.now()}.csv`,t.click(),toast("تم تصدير ملف النتائج بنجاح!","success")}function closeGradeEssayModal(){document.getElementById("gradeEssayModal").classList.remove("open")}async function openGradeEssayModal(o,s,r){document.getElementById("grade-student-name").textContent=r,document.getElementById("grade-exam-id").value=o,document.getElementById("grade-student-id").value=s;const t=document.getElementById("essay-grading-fields");t.innerHTML='<p style="text-align:center;">جاري التحميل...</p>',document.getElementById("gradeEssayModal").classList.add("open");try{const n=await(await fetch(`${API}/api/exams/${o}`)).json();if(!n.success){toast("خطأ في تحميل بيانات الامتحان","error");return}const a=n.exam,i=a.results.find(c=>c.studentId===s);let l="",d=!1;a.questions.forEach((c,p)=>{if(c.type==="essay"){d=!0;const m=i.answers[p]||"لم يتم تقديم إجابة",u=i.essayScores&&i.essayScores.find(x=>x.questionIndex===p)?.score||0;l+=`
                                <div style="background:var(--bg2); border:1px solid var(--border2); border-radius:10px; padding:12px; margin-bottom:10px; text-align:right;">
                                    <div style="font-weight:700; margin-bottom:8px; color:var(--txt);">س${p+1}: ${c.text}</div>
                                    <div style="font-size:12px; color:var(--txt2); background:var(--bg3); padding:8px; border-radius:6px; margin-bottom:8px; white-space:pre-wrap;">
                                        <strong>إجابة الطالب:</strong><br>${m}
                                    </div>
                                    ${c.correctAnswer?`
                                    <div style="font-size:11px; color:var(--teal); margin-bottom:8px;">
                                        💡 <strong>الإجابة النموذجية:</strong> ${c.correctAnswer}
                                    </div>
                                    `:""}
                                    <div style="display:flex; align-items:center; gap:10px;">
                                        <label style="font-size:12px; font-weight:700;">درجة السؤال:</label>
                                        <input type="number" class="essay-score-input" data-index="${p}" value="${u}" min="0" step="0.5" style="width:80px; padding:5px; background:var(--bg3); border:1px solid var(--border2); border-radius:6px; color:var(--txt);">
                                    </div>
                                </div>
                            `}}),t.innerHTML=l||'<p style="text-align:center; padding:20px; color:var(--txt3);">لا توجد أسئلة مقالية في هذا الامتحان لتصحيحها</p>'}catch{t.innerHTML='<p style="color:red; text-align:center;">خطأ في الاتصال بالخادم</p>'}}async function handleSaveEssayGrades(o){o.preventDefault();const s=document.getElementById("grade-exam-id").value,r=document.getElementById("grade-student-id").value,t=document.querySelectorAll(".essay-score-input"),e={};t.forEach(n=>{const a=n.getAttribute("data-index");e[a]=parseFloat(n.value)||0}),toast("جاري حفظ الدرجات وتحديث النتيجة...","info");try{const a=await(await fetch(`${API}/api/exams/${s}/grade-essay`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentId:r,grades:e})})).json();a.success?(toast("تم حفظ الدرجات وتحديث نتيجة الطالب بنجاح","success"),closeGradeEssayModal(),viewExamResults(s,document.getElementById("exam-results-title").textContent)):toast("خطأ: "+a.message,"error")}catch{toast("حدث خطأ في الاتصال","error")}}function populateExamTeacherSelect(){const o=document.getElementById("exam-teacher-select");o&&(o.innerHTML='<option value="">-- اختر المعلم --</option>',_teachers.forEach(s=>{o.innerHTML+=`<option value="${s._id}">${s.name} - ${s.subjectAr}</option>`}))}
