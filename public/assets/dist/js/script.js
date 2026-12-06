(function(){if(document.querySelector("script[data-edge-site-appearance]"))return;const e=document.createElement("script"),n=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;e.src=`${n}/site-appearance.js?v=20261205-v5`,e.async=!0,e.dataset.edgeSiteAppearance="true",(document.head||document.documentElement).appendChild(e)})(),(function(){const e=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;let n=null,o=0,a=Date.now(),r=null;const s=120*1e3,l=()=>/\/(watch|exams|admin|teacher-dashboard|assistant-dashboard)(?:\.html)?$/i.test(window.location.pathname),c=()=>{const i=document.activeElement;return!!(i&&/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName))};async function d(){const i=Date.now();r||i-o<s||(o=i,r=(async()=>{try{i-a>=s&&window.EdgeSiteAppearance?.refresh&&(a=i,window.EdgeSiteAppearance.refresh().catch(()=>{}));const u=await fetch(`${e}/api/app-version`,{cache:"no-store"});if(!u.ok)return;const f=await u.json();if(!f?.version)return;if(!n){n=f.version;return}f.version!==n&&!l()&&!c()&&window.location.reload()}catch{}finally{r=null}})(),await r)}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&d()}),window.addEventListener("focus",d),window.addEventListener("load",()=>{setTimeout(d,1200)}),setInterval(()=>{document.visibilityState==="visible"&&d()},s)})(),localStorage.removeItem("apiUrl");const API_URL=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");function resolveImg(t){return t?t.startsWith("http")?t.includes("res.cloudinary.com/")&&t.includes("/image/upload/")&&!t.includes("f_auto")?t.replace("/image/upload/","/image/upload/f_auto,q_auto/"):t:t.startsWith("/uploads/")?API_URL+t:t:""}function escapeCardHtml(t){return String(t??"").replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e])}function formatGradeLabel(t){const e=String(t||"").trim(),n=e.replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").toLowerCase(),o={الاول:"1",الثاني:"2",الثالث:"3",first:"1",second:"2",third:"3"},a=n.match(/[١1]/)?.[0]?"1":n.match(/[٢2]/)?.[0]?"2":n.match(/[٣3]/)?.[0]?"3":Object.entries(o).find(([r])=>n.includes(r))?.[1];return a&&(n.includes("اعداد")||n.includes("prep"))?`${a}ع`:a&&(n.includes("ثانو")||n.includes("secondary"))?`${a}ث`:e}function formatCardDate(t){if(!t)return"";const e=new Date(t);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}function cardGradesMarkup(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?e.slice(0,3).map(n=>`<span class="course-grade-pill"><i class="fas fa-graduation-cap"></i> ${escapeCardHtml(formatGradeLabel(n))}</span>`).join(""):'<span class="course-grade-pill is-all"><i class="fas fa-graduation-cap"></i> كل المراحل</span>'}function cardAudienceMarkup(t){if(t?.audienceType==="university")return`<span class="course-grade-pill"><i class="fas fa-university"></i> ${escapeCardHtml(t.university||"محتوى جامعي")}</span>`;if(t?.audienceType==="professional"){const e=[t.organization,t.specialty,t.university].filter(Boolean);return`<span class="course-grade-pill"><i class="fas fa-briefcase"></i> ${escapeCardHtml(e.join(" · ")||"تدريب مهني")}</span>`}return cardGradesMarkup(t?.grades)}function getStudentGrade(t){return t?.role!=="student"||t.educationType==="university"||!t.grade?null:String(t.grade).trim()}function getStoredCurrentUser(){try{const t=localStorage.getItem("currentUser");if(!t)return null;const e=JSON.parse(t);return e&&typeof e=="object"?e:null}catch{return localStorage.removeItem("currentUser"),null}}function getCatalogueGrade(t){const e=getStudentGrade(t);return e||(t?null:String(localStorage.getItem("edge_guest_grade_filter")||"").trim()||null)}function isAudienceVisibleToUser(t,e){if(!e)return!0;const n=t?.providerType==="professor"?"university":t?.providerType==="company"?"professional":t?.audienceType||"school";return e?.role==="student"&&e.educationType==="university"&&n==="school"?!1:!["university","professional"].includes(n)||["admin","teacher","assistant"].includes(e.role)?!0:e.role!=="student"||e.educationType!=="university"?!1:t.university?String(t.university).trim().toLocaleLowerCase()===String(e.university||"").trim().toLocaleLowerCase():!0}function initGuestGradeFilters(t){const e=Array.from(document.querySelectorAll("[data-guest-grade-filter]"));if(!e.length)return;const n=!t,o=n&&localStorage.getItem("edge_guest_grade_filter")||"";e.forEach(a=>{a.hidden=!n;const r=a.querySelector("select");r&&(r.value=o)})}window.setGuestGradeFilter=function(t){JSON.parse(localStorage.getItem("currentUser")||"null")||(t?localStorage.setItem("edge_guest_grade_filter",t):localStorage.removeItem("edge_guest_grade_filter"),initGuestGradeFilters(null),renderTeachers(),renderSubjects(),renderVideos(),renderCoursesLibrary())};let videos=[];window._allVideos=videos;let courses=[];window._allCourses=courses;let codes=[],teachers=[],users=[],violations=[],currentHeroSlideIdx=0,heroSliderTimer=null;document.addEventListener("DOMContentLoaded",()=>{const t=getStoredCurrentUser();if(updateNavbarAuth(t),initGuestGradeFilters(t),loadDataFromDB(),loadHomeBanners(),t&&!localStorage.getItem("masar_device_id")){const n="dev_"+Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,15);localStorage.setItem("masar_device_id",n)}if(initTheme(),initLanguageSwitcher(),initArabicNameInputs(),initAuthCanvas(),t&&t._id&&(initHeartbeat(),initRealtimeSync(t)),t){const n="welcomeShown_"+(t._id||t.phone||"guest");sessionStorage.getItem(n)||(showWelcomeNotification(t.firstName||t.name||"طالب"),sessionStorage.setItem(n,"true"))}if(initMasarChatbot(t),document.getElementById("registrationForm")){showStep(1);const n=document.getElementById("gradeSelect");n&&(n.addEventListener("change",updateSectionVisibility),updateSectionVisibility())}document.getElementById("violations-list")&&loadViolationsFromDB(),document.querySelectorAll('.site-footer a[href="#"], .site-footer button.lang-btn, header button.lang-btn, .footer-nav a[href="#"]').forEach(n=>{n.addEventListener("click",o=>{o.preventDefault(),Swal.fire({title:"ميزة تجريبية",text:"هذه الميزة غير مفعلة حالياً في النسخة التجريبية لمنصة EDGE Academy وسيتم تفعيلها قريباً!",icon:"info",confirmButtonText:"حسناً",confirmButtonColor:"#65fc5f"})})}),showMobileDeviceSuggestion(),initSmartNavbar()});function initAuthCanvas(){const t=document.getElementById("authCanvas");if(!t)return;const e=t.getContext("2d");function n(){t.width=t.offsetWidth,t.height=t.offsetHeight}n(),window.addEventListener("resize",n);const o=[],a=80,r="rgba(217, 154, 38,",s="rgba(99, 179, 237,";class l{constructor(){this.reset(!0)}reset(h=!1){this.x=Math.random()*t.width,this.y=h?Math.random()*t.height:t.height+10,this.z=Math.random()*2+.5,this.size=(Math.random()*2.5+.5)*this.z,this.speedY=(Math.random()*.4+.15)*this.z,this.speedX=(Math.random()-.5)*.3*this.z,this.opacity=(Math.random()*.5+.2)*this.z,this.color=Math.random()>.5?r:s,this.twinkle=Math.random()*Math.PI*2,this.twinkleSpeed=Math.random()*.04+.01}update(){this.y-=this.speedY,this.x+=this.speedX,this.twinkle+=this.twinkleSpeed,this.currentOpacity=this.opacity*(.6+.4*Math.sin(this.twinkle)),(this.y<-10||this.x<-10||this.x>t.width+10)&&this.reset()}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2),e.fillStyle=`${this.color}${this.currentOpacity})`,e.fill()}}class c{constructor(h){this.isH=h,this.progress=Math.random(),this.speed=Math.random()*.003+.001,this.pos=Math.random()}update(){this.progress+=this.speed,this.progress>1&&(this.progress=0)}draw(){const h=t.width,y=t.height,b=h/2,w=y*.45,x=this.isH?y:h,v=this.pos;if(e.beginPath(),this.isH){const m=v*y,S=Math.abs(m-w)/y;e.moveTo(0,m),e.lineTo(h,m),e.strokeStyle=`rgba(217, 154, 38, ${.03+S*.05})`,e.lineWidth=.4+S*.4}else{const m=v*h,S=Math.abs(m-b)/h;e.moveTo(m,0),e.lineTo(b+(m-b)*.2,w),e.strokeStyle=`rgba(99, 179, 237, ${.03+S*.04})`,e.lineWidth=.3+S*.3}e.stroke()}}class d{constructor(){this.x=Math.random()*t.width,this.y=Math.random()*t.height,this.r=Math.random()*60+30,this.phase=Math.random()*Math.PI*2,this.speed=Math.random()*.005+.002,this.ax=(Math.random()-.5)*40,this.ay=(Math.random()-.5)*40}update(){this.phase+=this.speed}draw(){const h=this.x+Math.sin(this.phase)*this.ax,y=this.y+Math.cos(this.phase*.7)*this.ay,b=e.createRadialGradient(h-this.r*.3,y-this.r*.3,0,h,y,this.r);b.addColorStop(0,"rgba(217, 154, 38, 0.12)"),b.addColorStop(.5,"rgba(99, 179, 237, 0.05)"),b.addColorStop(1,"rgba(217, 154, 38, 0)"),e.beginPath(),e.arc(h,y,this.r,0,Math.PI*2),e.fillStyle=b,e.fill(),e.beginPath(),e.arc(h,y,this.r,0,Math.PI*2),e.strokeStyle="rgba(217, 154, 38, 0.12)",e.lineWidth=1,e.stroke()}}for(let g=0;g<a;g++)o.push(new l);const i=Array.from({length:12},()=>new c(!0)),u=Array.from({length:10},()=>new c(!1)),f=Array.from({length:4},()=>new d);function p(){e.clearRect(0,0,t.width,t.height),i.forEach(g=>{g.update(),g.draw()}),u.forEach(g=>{g.update(),g.draw()}),f.forEach(g=>{g.update(),g.draw()}),o.forEach(g=>{g.update(),g.draw()}),requestAnimationFrame(p)}p()}async function loadDataFromDB(){const t=i=>{try{const u=JSON.parse(localStorage.getItem(i)||"[]");return Array.isArray(u)?u:[]}catch{return[]}},e=(i,u,f)=>{if(i.status!=="fulfilled")return f;const p=i.value;return Array.isArray(p)?p:Array.isArray(p?.[u])?p[u]:Array.isArray(p?.data)?p.data:f},n=window.location.pathname.replace(/\/$/,"").toLowerCase(),o=/(?:^|\/)admin(?:\.html)?$/.test(n),a=!!(document.getElementById("latest-videos")||document.getElementById("codes-list")||document.querySelector("#generate-codes select")||o),r=!!(document.getElementById("teachersGrid")||document.getElementById("subjectsWrapper")||o),s=!!(document.getElementById("latest-videos")||document.getElementById("coursesGrid")),l=!!document.getElementById("codes-list"),c={};a&&(c.videos=fetchJsonWithTimeout(`${API_URL}/api/videos`)),r&&(c.teachers=fetchJsonWithTimeout(`${API_URL}/api/teachers`)),s&&(c.courses=fetchJsonWithTimeout(`${API_URL}/api/courses`)),l&&(c.codes=fetchJsonWithTimeout(`${API_URL}/api/codes`)),(await Promise.allSettled(Object.entries(c).map(async([i,u])=>{const f=await u;i==="videos"?(videos=e({status:"fulfilled",value:f},"videos",t("videos")),window._allVideos=videos,renderVideos(),document.getElementById("codes-list")&&populateVideoSelect()):i==="teachers"?(teachers=e({status:"fulfilled",value:f},"teachers",teachers),renderTeachers(),renderSubjects()):i==="courses"?(courses=e({status:"fulfilled",value:f},"courses",courses),window._allCourses=courses,renderVideos(),renderCoursesLibrary()):i==="codes"&&(codes=e({status:"fulfilled",value:f},"codes",t("codes")),displayCodes())}))).some(i=>i.status==="rejected")&&(console.warn("Some catalogue data could not be loaded; rendering available data."),document.getElementById("latest-videos")&&!courses.length&&!videos.length&&renderVideos(),document.getElementById("coursesGrid")&&!courses.length&&renderCoursesLibrary())}async function fetchJsonWithTimeout(t,e=15e3){const n=new AbortController,o=setTimeout(()=>n.abort(),e);try{const a=await fetch(t,{signal:n.signal,credentials:"same-origin"});if(!a.ok)throw new Error(`Request failed (${a.status}): ${t}`);return await a.json()}finally{clearTimeout(o)}}function initTheme(){const t=document.querySelectorAll(".theme-switcher");t.length>0&&(t.forEach(e=>{e.addEventListener("click",()=>{applyTheme(e.dataset.theme)})}),applyTheme(getInitialTheme()))}function applyTheme(t){document.body.classList.toggle("dark-mode",t==="dark"),localStorage.setItem("theme",t),document.querySelectorAll(".theme-switcher").forEach(n=>{n.classList.toggle("active",n.dataset.theme===t)})}function getInitialTheme(){const t=localStorage.getItem("theme");return t==="dark"||t==="light"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function updateNavbarAuth(t){const e=document.querySelector(".home-intro-cta");e&&(e.hidden=!!t);const n=document.getElementById("authActions"),o=document.getElementById("userDropdownArea"),a=document.getElementById("navUserName"),r=document.getElementById("userPoints"),s=document.getElementById("mobileAuthGuest"),l=document.getElementById("mobileAuthUser"),c=document.getElementById("mobileUserPoints"),d=document.getElementById("adminPortalNavBtn"),i=document.getElementById("adminMenuLink"),u=document.getElementById("mobileAdminLink"),f=document.getElementById("adminHeroBadge"),p=t&&(t.role==="admin"||t.phone==="01556448880"||t.phone==="01234567890"||t.isAdmin===!0);d&&(d.style.display=p?"inline-flex":"none"),i&&(i.style.display=p?"flex":"none"),u&&(u.style.display=p?"block":"none"),f&&(f.style.display=p?"block":"none"),t?(n&&(n.style.display="none"),s&&(s.style.display="none"),l&&(l.style.display="flex"),o&&(o.style.display="block",a&&(a.textContent=t.firstName||t.name||(p?"مدير المنصة":"طالب")),r&&(r.textContent=t.balance!==void 0?t.balance:0)),c&&(c.textContent=t.balance!==void 0?t.balance:0),(t.role==="teacher"||t.isTeacherAccount||t.teacherId)&&(document.querySelectorAll('a[href="profile"], a[href="/profile"], #userMenu a[href="profile"], #mobileAuthUser a[href="profile"], #mobileNavMenu a[href="profile"]').forEach(function(g){g.href="teacher-dashboard",g.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll('#mobileAuthUser a[href="profile"]').forEach(function(g){g.href="teacher-dashboard",g.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll("#userMenu .balance-item").forEach(function(g){g.style.display="none"}))):(n&&(n.style.display="flex"),s&&(s.style.display="flex"),l&&(l.style.display="none"),o&&(o.style.display="none"))}function initSmartNavbar(){const t=window.location.pathname.endsWith("index.html")||window.location.pathname==="/"||window.location.pathname.endsWith("/"),e=[{id:"teachersGrid",selector:'[href*="teachersGrid"]'},{id:"subjectsWrapper",selector:'[href*="subjectsWrapper"]'},{id:"latest-videos-section",selector:'[href*="latest-videos-section"]'}];if(document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach(n=>{n.addEventListener("click",function(o){const r=this.getAttribute("href").match(/#(.+)$/);if(!r)return;const s=r[1];if(t){o.preventDefault();const l=document.getElementById(s);if(l){const c=document.querySelector("header")?.offsetHeight||70,d=l.getBoundingClientRect().top+window.scrollY-c-20;window.scrollTo({top:d,behavior:"smooth"}),setNavActive(this)}}else o.preventDefault(),window.location.href="/"})}),t){const n=document.querySelectorAll(".nav-link-item, .mobile-nav-link"),o=new IntersectionObserver(a=>{a.forEach(r=>{if(r.isIntersecting){const s=r.target.id;n.forEach(l=>{(l.getAttribute("href")||"").includes(s)&&setNavActive(l)})}})},{rootMargin:"-30% 0px -60% 0px",threshold:0});e.forEach(a=>{const r=document.getElementById(a.id);r&&o.observe(r)}),window.addEventListener("scroll",()=>{window.scrollY<100&&n.forEach(a=>{const r=a.getAttribute("href")||"";(r==="index.html"||r==="/"||r==="./")&&setNavActive(a)})},{passive:!0})}}function setNavActive(t){const e=t.getAttribute("href")||"",n=t.classList.contains("nav-link-item"),o=t.classList.contains("mobile-nav-link");n&&document.querySelectorAll(".nav-link-item").forEach(r=>r.classList.remove("active")),o&&document.querySelectorAll(".mobile-nav-link").forEach(r=>r.classList.remove("active")),t.classList.add("active");const a=e.split("#")[1]||"";a&&document.querySelectorAll(`.nav-link-item[href*="${a}"], .mobile-nav-link[href*="${a}"]`).forEach(r=>{r.classList.add("active")})}function initHeartbeat(){const t=()=>{if(document.visibilityState!=="visible")return;const e=localStorage.getItem("masar_device_id")||"";fetch(`${API_URL}/api/users/ping`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deviceId:e})}).then(async n=>{n.status===403&&(alert("❌ تم إلغاء ربط هذا الجهاز أو تم تسجيل الدخول من جهاز آخر. سيتم تسجيل خروجك الآن."),localStorage.removeItem("currentUser"),window.location.href="login")}).catch(()=>{})};t(),setInterval(t,60*1e3)}function initRealtimeSync(t){if(t.role==="admin"||t.role==="teacher")return;let e=!1;const n=async()=>{if(!(document.visibilityState!=="visible"||e)){e=!0;try{const o=await fetch(`${API_URL}/api/users/${t._id}`);if(!o.ok)return;const a=await o.json();if(!a.success||!a.user)return;const r=a.user,s=JSON.parse(localStorage.getItem("currentUser"));if(!s)return;let l=!1;const c=y=>(y||[]).map(b=>String(typeof b=="string"?b:b.videoId?._id||b.videoId||b.courseId||b._id||"")).filter(Boolean).sort(),d=JSON.stringify(c(r.subscribedVideos)),i=JSON.stringify(c(s.subscribedVideos)),u=JSON.stringify(c(r.watchedVideos)),f=JSON.stringify(c(s.watchedVideos)),p=JSON.stringify(c(r.subscribedCourses)),g=JSON.stringify(c(s.subscribedCourses)),h=d!==i||u!==f||p!==g;if((h||Number(r.contentPoints||0)!==Number(s.contentPoints||0))&&(l=!0),r.balance!==s.balance&&(l=!0),r.isBlocked!==s.isBlocked){if(r.isBlocked){localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="login";return}l=!0}if(l){const y=Object.assign({},s,r);localStorage.setItem("currentUser",JSON.stringify(y));const b=document.getElementById("userPoints"),w=document.getElementById("mobileUserPoints"),x=document.getElementById("u-content-points");if(x&&(x.textContent=`${Math.max(0,Number(r.contentPoints)||0)} نقطة`),b&&(b.textContent=r.balance!==void 0?r.balance:0),w&&(w.textContent=r.balance!==void 0?r.balance:0),h){const v=await fetch(`${API_URL}/api/videos`);v.ok&&(videos=await v.json()),renderVideos();const m=document.getElementById("student-learning-library"),S=document.getElementById("tab-my-courses");m&&S?.classList.contains("active")&&renderSubscribedVideos()}}}catch{}finally{e=!1}}};setTimeout(n,2e3),setInterval(n,60*1e3)}function showLoginFeedback(t,e="error"){const n=document.getElementById("loginFeedback");n&&(n.textContent=t,n.className=`login-feedback is-${e}`,n.hidden=!1)}function handleLogin(t){t.preventDefault();const e=document.getElementById("loginPhone").value.trim(),n=document.getElementById("loginPassword").value.trim();if(!e||!n)return showLoginFeedback("من فضلك اكتب رقم الهاتف وكلمة المرور أولاً."),!1;function o(){const s=navigator.userAgent;let l="جهاز غير معروف";s.match(/Android/i)?l="أندرويد":s.match(/iPhone|iPad|iPod/i)?l="آيفون/آيباد":s.match(/Windows/i)?l="ويندوز":s.match(/Macintosh/i)?l="ماك":s.match(/Linux/i)&&(l="لينكس");let c="متصفح غير معروف";return s.match(/Chrome|CriOS/i)?c="كروم":s.match(/Safari/i)&&!s.match(/Chrome/i)?c="سفاري":s.match(/Firefox/i)?c="فايرفوكس":s.match(/Edge/i)&&(c="إيدج"),`${l} (${c})`}const a=localStorage.getItem("masar_device_id")||"",r=o();return fetch(`${API_URL}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({phone:e,password:n,deviceId:a,deviceName:r})}).then(async s=>{const l=await s.json();if(!s.ok)throw new Error(l.message||"بيانات الدخول غير صحيحة");return l}).then(s=>{s.success?(s.deviceId&&localStorage.setItem("masar_device_id",s.deviceId),localStorage.setItem("currentUser",JSON.stringify(s.user)),s.user.role==="admin"?(showLoginFeedback("أهلاً بك يا مدير المنصة، جاري فتح لوحة التحكم...","success"),window.location.href="admin"):s.user.role==="teacher"||s.user.isTeacherAccount?window.location.href="teacher-dashboard":s.user.role==="assistant"||s.user.role==="teacher"?window.location.href="assistant-hub":(showLoginFeedback("تم تسجيل الدخول بنجاح، أهلاً بك!","success"),window.location.href="/")):showLoginFeedback(s.message||"بيانات الدخول غير صحيحة")}).catch(s=>{console.error("Login error:",s),showLoginFeedback(s.message||"تعذر الاتصال بالخادم، حاول مرة أخرى.")}),!1}function handleLogout(){fetch(`${API_URL}/api/logout`,{method:"POST",credentials:"same-origin"}).catch(()=>{}),localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="/"}function togglePasswordVisibility(t){const e=t.previousElementSibling,n=e.getAttribute("type")==="password";e.setAttribute("type",n?"text":"password"),t.textContent=n?"🙈":"👁️"}let currentStep=1;function showStep(t){const e=document.getElementById("registrationForm");if(!e)return;document.querySelectorAll(".form-step").forEach(u=>{u.classList.remove("active")}),e.querySelector(`.form-step[data-step="${t}"]`).classList.add("active"),document.querySelectorAll(".step").forEach(u=>{u.classList.toggle("active",parseInt(u.dataset.step)===t)});const n=localStorage.getItem("platformLanguage")==="en",o=Math.round(t/3*100),a=document.getElementById("register-progress-bar"),r=document.getElementById("register-progress-value"),s=document.getElementById("register-step-title"),l=n?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];a&&(a.style.width=`${o}%`),r&&(r.textContent=`${o}%`),s&&(s.textContent=l[t-1]||(n?"Create Account":"إنشاء الحساب"));const c=document.getElementById("prevBtn"),d=document.getElementById("nextBtn"),i=document.getElementById("submitBtn");c&&(c.style.display=t>1?"block":"none"),d&&(d.style.display=t<3?"block":"none"),i&&(i.style.display=t===3?"block":"none")}function nextStep(){validateStep(currentStep)&&(currentStep++,currentStep>3&&(currentStep=3),showStep(currentStep),window.scrollTo(0,0))}function previousStep(){currentStep--,currentStep<1&&(currentStep=1),showStep(currentStep),window.scrollTo(0,0)}function validateStep(t){const e=document.getElementById("registrationForm"),o=e.querySelector(`.form-step[data-step="${t}"]`).querySelectorAll("input[required], select[required]"),a=e.querySelector('input[name="educationType"]:checked'),r=a&&a.value==="university";if(t===1){if(!validateArabicNameFields(e))return!1;const s=e.querySelector('input[name="phone"]').value.trim(),l=(e.querySelector('input[name="parentPhone"]')?.value||"").trim(),c=/^01[0125]\d{8}$/;if(!c.test(s))return alert("❌ رقم الهاتف غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(r){if(l&&!c.test(l))return alert("❌ رقم هاتف ولي الأمر غير صحيح (أو اتركه فارغاً للطلاب الجامعيين)"),!1}else{if(!c.test(l))return alert("❌ رقم هاتف ولي الأمر غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(s===l)return alert("❌ رقم هاتف الطالب لا يمكن أن يكون متطابقاً مع رقم هاتف ولي الأمر"),!1}}if(t===2)if(r){const s=e.querySelector('select[name="university"]')?.value,l=e.querySelector('input[name="otherUniversity"]')?.value.trim();if(!s)return alert("❌ الرجاء اختيار الجامعة"),!1;if(s==="أخرى"&&!l)return alert("❌ الرجاء كتابة اسم الجامعة"),e.querySelector('input[name="otherUniversity"]')?.focus(),!1}else{const s=e.querySelector('select[name="grade"]');if(!s||!s.value)return alert("❌ الرجاء اختيار الصف الدراسي"),!1}for(let s of o)if(!(r&&s.name==="parentPhone")&&!(r&&s.closest("#schoolFieldsContainer"))&&!(!r&&s.closest("#universityFieldsContainer"))&&!(s.disabled||s.getClientRects().length===0)&&!s.value)return alert("❌ الرجاء ملء جميع الحقول المطلوبة"),!1;if(t===3){const s=e.querySelector('input[name="password"]').value,l=e.querySelector('input[name="confirmPassword"]').value;if(s!==l)return alert("❌ كلمة المرور وتأكيدها غير متطابقين"),!1;if(s.length<6)return alert("❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل"),!1}return!0}function validateArabicNameFields(t){const e=[...t.querySelectorAll("[data-arabic-name]")],n=/^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;for(const o of e){const a=o.value.trim().replace(/\s+/g," ");o.value=a;const r=!!a&&n.test(a);if(o.classList.toggle("input-language-error",!r&&!!a),o.setAttribute("aria-invalid",String(!r&&!!a)),!r)return alert("❌ الاسم يُكتب باللغة العربية فقط، ولا يمكن استخدام الحروف الإنجليزية أو الأرقام."),o.focus(),!1}return!0}function initArabicNameInputs(){document.querySelectorAll("[data-arabic-name]").forEach(t=>{t.addEventListener("input",()=>{const e=/[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(t.value);t.classList.toggle("input-language-error",e),t.setAttribute("aria-invalid",String(e)),t.title=e?"الاسم يُكتب باللغة العربية فقط":""})})}function onEducationTypeChange(t){const e=t==="university",n=document.getElementById("eduCardSchool"),o=document.getElementById("eduCardUniversity"),a=document.getElementById("schoolFieldsContainer"),r=document.getElementById("universityFieldsContainer"),s=document.getElementById("gradeSelect"),l=document.querySelector('#sectionGroup select[name="section"]'),c=document.querySelector('select[name="secondLanguage"]'),d=document.getElementById("parentPhoneInput"),i=document.getElementById("parentPhoneLabel"),u=document.getElementById("parentPhoneHelp");n&&o&&(n.classList.toggle("active",!e),o.classList.toggle("active",e)),a&&r&&(a.style.display=e?"none":"block",r.style.display=e?"block":"none"),s&&(s.required=!e),l&&(l.required=!e),c&&(c.required=!e);const f=document.getElementById("universitySelect");if(f&&(f.required=e),e)updateOtherUniversityRow();else{const p=document.getElementById("otherUniversityInput");p&&(p.required=!1)}updateSectionVisibility(),d&&i&&(d.required=!e,i.textContent=e?"رقم هاتف ولي الأمر (اختياري للجامعيين)":"رقم هاتف ولي الأمر*",u&&(u.style.display=e?"block":"none"))}function updateOtherUniversityRow(){const t=document.getElementById("universitySelect")?.value,e=document.getElementById("otherUniversityRow"),n=document.getElementById("otherUniversityGroup"),o=document.getElementById("otherUniversityInput"),a=t==="أخرى";n&&(n.style.display=a?"block":"none"),o&&(o.required=a),e&&(e.style.display=a?"":"none")}function onUniversityChange(t){updateOtherUniversityRow(),t==="أخرى"&&document.getElementById("otherUniversityInput")?.focus()}function onApplicantTypeChange(t){const e=t==="teacher",n=t==="professor",o=t==="company";["chipProviderTeacher","chipProviderProfessor","chipProviderCompany"].forEach(b=>{const w=document.getElementById(b);w&&w.classList.remove("active")}),e&&document.getElementById("chipProviderTeacher")?.classList.add("active"),n&&document.getElementById("chipProviderProfessor")?.classList.add("active"),o&&document.getElementById("chipProviderCompany")?.classList.add("active");const a=document.getElementById("professorFieldsGroup"),r=document.getElementById("companyFieldsGroup"),s=document.getElementById("teacherSubjectGroup"),l=document.getElementById("customSpecialtyGroup"),c=document.getElementById("teacherGradeFieldset"),d=document.getElementById("higherGradeFieldset"),i=document.getElementById("applicantNameLabel"),u=document.getElementById("applicantNameHelp"),f=document.getElementById("applicantPhotoLabel"),p=document.getElementById("applicantPhotoHelp"),g=document.getElementById("customSpecialtyLabel"),h=document.getElementById("customSpecialtyInput"),y=document.getElementById("higherGradeLegend");a&&(a.style.display=n?"block":"none"),r&&(r.style.display=o?"block":"none"),s&&(s.style.display=e?"block":"none"),l&&(l.style.display=e?"none":"block"),c&&(c.style.display=e?"block":"none"),d&&(d.style.display=e?"none":"block"),e?(i&&(i.textContent="الاسم الرباعي *"),u&&(u.textContent="يمكن كتابة الاسم بالعربية أو الإنجليزية."),f&&(f.textContent="صورة شخصية واضحة *"),p&&(p.textContent="صورة حديثة وواضحة للوجه. تُرسل للإدارة فقط ولن تظهر تلقائياً.")):n?(i&&(i.textContent="الاسم الأكاديمي (ثلاثي أو رباعي) *"),u&&(u.textContent="الاسم الأكاديمي كما يظهر لطلاب الجامعة."),f&&(f.textContent="صورة شخصية أكاديمية *"),p&&(p.textContent="صورة رسمية لائقة لعضو هيئة التدريس."),g&&(g.textContent="المقرر الجامعي أو التخصص الأكاديمي *"),h&&(h.placeholder="مثال: هياكل بيانات وخوارزميات، تشريح وباثولوجي، فيزياء جوامد..."),y&&(y.textContent="الفرق الدراسية المستهدفة *")):o&&(i&&(i.textContent="اسم المسؤول / المفوض للشركة *"),u&&(u.textContent="اسم الشخص الممثل للشركة أو المركز التدريبي."),f&&(f.textContent="شعار الشركة أو المركز (Logo) *"),p&&(p.textContent="ارفع لوجو الشركة بجودة واضحة (PNG/JPG)."),g&&(g.textContent="مجال وتخصص الكورسات والتدريب *"),h&&(h.placeholder="مثال: تطوير البرمجيات والذكاء الاصطناعي، لغات وترجمة، إدارة أعمال..."),y&&(y.textContent="المستويات المستهدفة للكورسات *"))}function setRegistrationType(t,e){const n=t==="teacher",o=document.getElementById("registrationForm"),a=document.getElementById("teacherApplicationForm"),r=document.querySelector(".register-progress"),s=document.querySelector(".steps-indicator"),l=document.querySelector(".form-subtitle");!o||!a||(o.hidden=n,a.hidden=!n,r&&(r.hidden=n),s&&(s.hidden=n),l&&(l.textContent=n?"انضم كشريك تعليمي في المنصة":"إنشاء حساب جديد"),document.querySelectorAll(".registration-type").forEach(c=>{const d=c===e;c.classList.toggle("active",d),c.setAttribute("aria-selected",String(d))}))}function showRegistrationMessage(t,e="success"){return window.Swal?window.Swal.fire({icon:e,title:e==="success"?"تم بنجاح":"تعذر الإرسال",text:t,confirmButtonText:"حسنًا"}):(alert(t),Promise.resolve())}async function handleTeacherApplication(t){t.preventDefault();const e=t.currentTarget,n=e.querySelector('input[name="applicantType"]:checked'),o=n?n.value:"teacher",a=o==="teacher",r=o==="professor",s=o==="company",l=e.elements.fullName.value.trim().replace(/\s+/g," ");let c="",d="",i="",u="",f=[];a?(c=e.elements.subject?.value||"",f=Array.from(e.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(m=>m.value)):r?(i=e.elements.profTitle?.value||"دكتور",d=e.elements.profOrganization?.value.trim()||"",c=e.elements.customSpecialty?.value.trim()||"",f=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(m=>m.value),f.length||(f=["جميع الفرق الدراسية"])):s&&(i="شركة / أكاديمية",d=e.elements.companyName?.value.trim()||l,u=e.elements.companyWebsite?.value.trim()||"",c=e.elements.customSpecialty?.value.trim()||"",f=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(m=>m.value),f.length||(f=["مسارات مهنية","جميع المستويات"]));const p=e.elements.phone.value.trim(),g=e.elements.whatsapp.value.trim(),h=e.elements.email.value.trim().toLowerCase(),y=e.elements.photo.files[0],b=/^01[0125]\d{8}$/,w=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/,x=/^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u,v=e.querySelector('button[type="submit"]');if(!x.test(l))return showRegistrationMessage("اكتب الاسم بحروف عربية أو إنجليزية صحيحة.","error"),e.elements.fullName.focus(),!1;if(a&&l.split(" ").filter(Boolean).length<4)return showRegistrationMessage("اكتب الاسم الرباعي بحروف عربية أو إنجليزية فقط.","error"),e.elements.fullName.focus(),!1;if(r&&(!d||!c))return showRegistrationMessage("الرجاء كتابة اسم الجامعة والكلية والمقرر الجامعي.","error"),!1;if(s&&(!d||!c))return showRegistrationMessage("الرجاء كتابة اسم الشركة أو الأكاديمية ومجال الكورسات.","error"),!1;if(a&&(!c||!f.length))return showRegistrationMessage("اختر المادة الدراسية ومرحلة واحدة على الأقل.","error"),!1;if(!b.test(p)||!b.test(g))return showRegistrationMessage("أدخل رقم هاتف ورقم واتساب مصريين صحيحين.","error"),!1;if(!w.test(h))return showRegistrationMessage("اكتب بريداً إلكترونياً صحيحاً لاستلام بيانات الدخول.","error"),e.elements.email.focus(),!1;if(!y||!["image/jpeg","image/png","image/webp"].includes(y.type))return showRegistrationMessage("ارفع صورة أو شعار واضح بصيغة JPG أو PNG أو WEBP.","error"),!1;if(y.size>8*1024*1024)return showRegistrationMessage("حجم الصورة يجب ألا يتجاوز 8 ميجابايت.","error"),!1;try{v&&(v.disabled=!0,v.dataset.originalText=v.innerHTML,v.innerHTML='<i class="ti ti-loader-2"></i> جارٍ إرسال الطلب...');const m=new FormData;m.append("applicantType",o),m.append("fullName",l),m.append("subject",c),m.append("organization",d),m.append("title",i),m.append("website",u),f.forEach(T=>m.append("grades",T)),m.append("phone",p),m.append("whatsapp",g),m.append("email",h),m.append("photo",y);const S=await fetch(`${API_URL}/api/teacher-applications`,{method:"POST",body:m}),I=await S.json().catch(()=>({}));if(!S.ok||!I.success)throw new Error(I.message||"تعذر إرسال طلب الانضمام.");e.reset(),await showRegistrationMessage(I.message,"success"),setRegistrationType("student",document.querySelector(".registration-type"))}catch(m){showRegistrationMessage(m.message||"تعذر الاتصال بالخادم. حاول مرة أخرى.","error")}finally{v&&(v.disabled=!1,v.innerHTML=v.dataset.originalText||'<i class="ti ti-send"></i> إرسال طلب الانضمام')}return!1}function handleRegister(t){if(t.preventDefault(),!validateStep(1)||!validateStep(2)||!validateStep(3))return!1;const e=t.target,n=e.querySelector('input[name="educationType"]:checked'),o=n?n.value:"school",a=o==="university",r=e.querySelector('input[name="username"]').value,s=e.querySelector('input[name="password"]').value,l=e.querySelector('input[name="firstName"]').value,c=e.querySelector('input[name="secondName"]').value,d=e.querySelector('input[name="thirdName"]').value,i=e.querySelector('input[name="lastName"]').value,u=e.querySelector('input[name="birthDate"]').value,f=e.querySelector('input[name="phone"]').value,p=e.querySelector('input[name="parentPhone"]')?.value||"",g=e.querySelector('input[name="nationalId"]').value,h=e.querySelector('select[name="governorate"]').value;let y="",b="",w="",x="";a?(x=e.querySelector('select[name="university"]')?.value||"",x==="أخرى"&&(x=e.querySelector('input[name="otherUniversity"]')?.value.trim()||"أخرى"),y="طالب جامعي"):(y=e.querySelector('select[name="grade"]')?.value||"",b=e.querySelector('select[name="section"]')?.value||"",w=e.querySelector('select[name="secondLanguage"]')?.value||"");const v={username:r,firstName:l,secondName:c,thirdName:d,lastName:i,birthDate:u,phone:f,parentPhone:p,nationalId:g,governorate:h,grade:y,section:b,secondLanguage:w,password:s,educationType:o,university:x};return fetch(`${API_URL}/api/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)}).then(m=>m.json()).then(m=>{m.success?(alert("✅ تم إنشاء الحساب بنجاح!"),localStorage.setItem("currentUser",JSON.stringify(m.user)),window.location.href="/"):alert("❌ خطأ: "+m.message)}).catch(m=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(m)}),!1}function updateSectionVisibility(){const t=document.getElementById("gradeSelect"),e=document.getElementById("sectionGroup"),n=e?e.querySelector('select[name="section"]'):null;if(!t||!e||!n)return;if(document.querySelector('input[name="educationType"]:checked')?.value==="university"){n.required=!1;return}["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي","الصف الأول الثانوي"].includes(t.value)?(e.style.display="none",n.required=!1,n.value=""):(e.style.display="block",n.required=!0)}document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("nationalId"),e=document.getElementById("birthDate");!t||!e||t.addEventListener("input",n=>{let o=n.target.value;if(o=o.replace(/[٠-٩]/g,a=>"٠١٢٣٤٥٦٧٨٩".indexOf(a)),o=o.replace(/\D/g,""),n.target.value=o,o.length===14){const a=o[0],r=o.substring(1,3),s=o.substring(3,5),l=o.substring(5,7);let c="";if(a==="2")c="19"+r;else if(a==="3")c="20"+r;else{alert("❌ رقم قومي غير صحيح (القرن يجب أن يبدأ بـ 2 أو 3)");return}e.value=`${c}-${s}-${l}`}else e.value=""})});function initMasarChatbot(t){if(document.getElementById("masarChatbotBtn"))return;const e=window.location.pathname.toLowerCase();if(e.includes("/admin")||e.includes("/watch"))return;if(!document.getElementById("masarChatbotStyles")){const u=document.createElement("style");u.id="masarChatbotStyles",u.textContent=`
            /* ═══════════════════════════════════════════════
               🤖 روبوت EDGE — المساعد الذكي العائم
            ═══════════════════════════════════════════════ */
            .masar-chatbot-btn {
                position: fixed;
                bottom: 22px;
                right: 24px;
                z-index: 10000;
                cursor: pointer;
                user-select: none;
                touch-action: manipulation;
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                filter: drop-shadow(0 10px 24px rgba(26, 107, 219, 0.45));
                animation: edgeRobotFloat 3.2s ease-in-out infinite;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            @keyframes edgeRobotFloat {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-8px) rotate(2deg); }
            }

            .masar-chatbot-btn:hover {
                transform: scale(1.1) translateY(-4px);
            }

            .masar-chatbot-btn:active {
                transform: scale(0.96);
            }

            /* Robot Body */
            .edge-robot-inner {
                position: relative;
                width: 76px;
                height: 92px;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            /* Antenna with Pulsing Glow */
            .edge-robot-antenna {
                width: 5px;
                height: 13px;
                background: linear-gradient(180deg, #94a3b8, #475569);
                border-radius: 3px;
                position: relative;
            }
            .edge-robot-antenna::before {
                content: '';
                position: absolute;
                top: -9px;
                left: 50%;
                transform: translateX(-50%);
                width: 13px;
                height: 13px;
                background: #f59e0b;
                border-radius: 50%;
                box-shadow: 0 0 12px #f59e0b, 0 0 20px #fbbf24;
                animation: edgeAntennaPulse 1.2s ease-in-out infinite alternate;
            }

            @keyframes edgeAntennaPulse {
                from { transform: translateX(-50%) scale(0.9); opacity: 0.85; box-shadow: 0 0 8px #f59e0b; }
                to { transform: translateX(-50%) scale(1.25); opacity: 1; box-shadow: 0 0 18px #f59e0b, 0 0 28px #fbbf24; }
            }

            /* Robot Head */
            .edge-robot-head {
                width: 68px;
                height: 44px;
                background: linear-gradient(145deg, #1e293b, #0f172a);
                border: 2px solid #38bdf8;
                border-radius: 17px;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: inset 0 2px 4px rgba(255,255,255,0.2), 0 4px 10px rgba(0,0,0,0.4);
                margin-top: 1px;
            }

            /* Robot Visor & Eyes */
            .edge-robot-screen {
                width: 52px;
                height: 26px;
                background: #020617;
                border-radius: 9px;
                border: 1px solid rgba(56, 189, 248, 0.45);
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                overflow: hidden;
                position: relative;
            }

            .edge-robot-eye {
                width: 9px;
                height: 11px;
                background: #00f2fe;
                border-radius: 4px;
                box-shadow: 0 0 8px #00f2fe, 0 0 14px #38bdf8;
                animation: edgeBlink 4s infinite;
            }

            @keyframes edgeBlink {
                0%, 94%, 98%, 100% { transform: scaleY(1); }
                96% { transform: scaleY(0.12); }
            }

            /* Robot Torso */
            .edge-robot-torso {
                width: 52px;
                height: 30px;
                background: linear-gradient(145deg, #1a6bdb, #0c4a9e);
                border: 2px solid #60a5fa;
                border-radius: 10px 10px 14px 14px;
                margin-top: 2px;
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.4);
            }

            /* EDGE Chest Emblem */
            .edge-robot-badge {
                background: rgba(0, 0, 0, 0.6);
                border: 1px solid #38bdf8;
                border-radius: 5px;
                padding: 1px 5px;
                font-size: 9.5px;
                font-weight: 900;
                color: #38bdf8;
                letter-spacing: 1px;
                font-family: monospace;
                text-shadow: 0 0 6px #38bdf8;
            }

            /* Tiny Hovering Jets */
            .edge-robot-thruster {
                width: 16px;
                height: 8px;
                background: linear-gradient(180deg, #f59e0b, #ef4444);
                border-radius: 0 0 50% 50%;
                margin-top: -1px;
                box-shadow: 0 4px 10px #f59e0b, 0 6px 16px #ef4444;
                animation: edgeThrust 0.4s ease-in-out infinite alternate;
            }

            @keyframes edgeThrust {
                from { height: 5px; opacity: 0.8; }
                to { height: 10px; opacity: 1; }
            }

            /* Speech Tooltip Bubble */
            .edge-robot-bubble {
                position: absolute;
                bottom: calc(100% + 10px);
                right: 50%;
                transform: translateX(50%);
                background: #ffffff;
                color: #0f172a;
                font-size: 11.5px;
                font-weight: 800;
                padding: 6px 12px;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.22);
                white-space: nowrap;
                pointer-events: none;
                opacity: 0.95;
                transition: all 0.25s ease;
                border: 1.5px solid #1a6bdb;
                animation: edgeBounceBubble 2.5s infinite ease-in-out;
                font-family: 'Cairo', sans-serif;
                direction: rtl;
            }

            .edge-robot-bubble::after {
                content: '';
                position: absolute;
                top: 100%;
                right: 50%;
                transform: translateX(50%);
                border-width: 5px;
                border-style: solid;
                border-color: #1a6bdb transparent transparent transparent;
            }

            @keyframes edgeBounceBubble {
                0%, 100% { transform: translateX(50%) translateY(0); }
                50% { transform: translateX(50%) translateY(-3px); }
            }

            .masar-chatbot-btn:hover .edge-robot-bubble {
                background: #fef08a;
                color: #854d0e;
                border-color: #f59e0b;
                opacity: 1;
            }

            /* ═══════════════════════════════════════════════
               💬 نافذة الشات بوت المساعد الذكي
            ═══════════════════════════════════════════════ */
            .masar-chatbot-window {
                position: fixed;
                bottom: 110px;
                right: 24px;
                width: 370px;
                max-width: calc(100vw - 32px);
                height: 520px;
                max-height: calc(100vh - 130px);
                background: rgba(255, 255, 255, 0.94);
                backdrop-filter: blur(24px) saturate(180%);
                -webkit-backdrop-filter: blur(24px) saturate(180%);
                border: 1px solid rgba(26, 107, 219, 0.20);
                border-radius: 24px;
                box-shadow: 0 20px 50px rgba(15, 23, 42, 0.22), 0 0 25px rgba(26, 107, 219, 0.15);
                z-index: 10001;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                font-family: 'Cairo', 'Tajawal', sans-serif;
                direction: rtl;
                opacity: 0;
                transform: translateY(20px) scale(0.95);
                pointer-events: none;
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.15);
            }

            .masar-chatbot-window.active {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: all;
            }

            .chatbot-header {
                padding: 14px 18px;
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            }

            .chatbot-header-info {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .chatbot-avatar-mini {
                width: 38px;
                height: 38px;
                background: #0f172a;
                border: 1.5px solid #38bdf8;
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 1.25rem;
                box-shadow: 0 0 10px rgba(56, 189, 248, 0.4);
            }

            .chatbot-status {
                display: inline-block;
                width: 8px;
                height: 8px;
                background: #22c55e;
                border-radius: 50%;
                margin-left: 6px;
                box-shadow: 0 0 8px #22c55e;
            }

            .chatbot-close-btn {
                background: rgba(255, 255, 255, 0.15);
                border: none;
                color: #ffffff;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.2s;
                font-size: 1.1rem;
            }

            .chatbot-close-btn:hover {
                background: rgba(255, 255, 255, 0.3);
                transform: rotate(90deg);
            }

            .chatbot-messages {
                flex: 1;
                padding: 16px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
                gap: 12px;
                background: rgba(241, 245, 249, 0.6);
            }

            .chat-msg {
                max-width: 86%;
                padding: 12px 16px;
                border-radius: 16px;
                font-size: 0.88rem;
                line-height: 1.55;
                font-weight: 500;
            }

            .chat-msg.bot {
                background: #ffffff;
                color: #1e293b;
                align-self: flex-start;
                border-top-right-radius: 4px;
                border: 1px solid rgba(26, 107, 219, 0.12);
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
            }

            .chat-msg.user {
                background: linear-gradient(135deg, #1a6bdb, #0c4a9e);
                color: #ffffff;
                align-self: flex-end;
                border-top-left-radius: 4px;
                box-shadow: 0 4px 12px rgba(26, 107, 219, 0.25);
            }

            .chat-msg.typing {
                font-style: italic;
                color: #1a6bdb;
                background: #eef2ff;
                border: 1px dashed rgba(26, 107, 219, 0.3);
            }

            .chatbot-faq-container {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
                margin-top: 10px;
            }

            .faq-pill {
                background: #eef2ff;
                color: #1a6bdb;
                border: 1px solid rgba(26, 107, 219, 0.25);
                padding: 5px 11px;
                border-radius: 12px;
                font-size: 0.76rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
                border-color: #1a6bdb;
                box-shadow: 0 4px 10px rgba(26, 107, 219, 0.25);
            }

            .chatbot-input-area {
                padding: 12px 16px;
                background: #ffffff;
                border-top: 1px solid rgba(15, 23, 42, 0.08);
                display: flex;
                gap: 8px;
            }

            .chatbot-input-area input {
                flex: 1;
                background: #f1f5f9;
                border: 1px solid #cbd5e1;
                border-radius: 12px;
                padding: 10px 14px;
                font-family: inherit;
                color: #1e293b;
                font-size: 0.88rem;
                outline: none;
                transition: all 0.2s;
            }

            .chatbot-input-area input:focus {
                border-color: #1a6bdb;
                background: #ffffff;
                box-shadow: 0 0 0 3px rgba(26, 107, 219, 0.15);
            }

            .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
                border: none;
                border-radius: 12px;
                padding: 0 18px;
                font-weight: 800;
                font-family: inherit;
                cursor: pointer;
                transition: all 0.2s;
            }

            .chatbot-input-area button:hover {
                background: #0c4a9e;
                transform: translateY(-1px);
            }

            /* Dark Mode Overrides */
            .dark-mode .masar-chatbot-window {
                background: rgba(17, 24, 39, 0.94);
                border-color: rgba(255, 255, 255, 0.1);
                box-shadow: 0 20px 50px rgba(0, 0, 0, 0.55), 0 0 25px rgba(26, 107, 219, 0.2);
            }

            .dark-mode .chatbot-messages {
                background: rgba(15, 23, 42, 0.5);
            }

            .dark-mode .chat-msg.bot {
                background: #1f2937;
                color: #f3f4f6;
                border-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .faq-pill {
                color: #93c5fd;
                background: rgba(26, 107, 219, 0.18);
                border-color: rgba(96, 165, 250, 0.35);
            }

            .dark-mode .faq-pill:hover {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area {
                background: #111827;
                border-top-color: rgba(255, 255, 255, 0.08);
            }

            .dark-mode .chatbot-input-area input {
                background: #1f2937;
                border-color: #374151;
                color: #f3f4f6;
            }

            .dark-mode .chatbot-input-area input:focus {
                background: #111827;
                border-color: #38bdf8;
            }

            .dark-mode .chatbot-input-area button {
                background: #1a6bdb;
                color: #ffffff;
            }

            .dark-mode .chatbot-input-area button:hover {
                background: #2563eb;
            }

            /* Mobile adjustment */
            @media (max-width: 600px) {
                .masar-chatbot-btn {
                    bottom: 16px;
                    right: 16px;
                }
                .edge-robot-inner {
                    width: 64px;
                    height: 78px;
                }
                .edge-robot-head {
                    width: 58px;
                    height: 38px;
                }
                .edge-robot-screen {
                    width: 44px;
                    height: 22px;
                }
                .edge-robot-torso {
                    width: 44px;
                    height: 26px;
                }
                .edge-robot-bubble {
                    display: none;
                }
                .masar-chatbot-window {
                    bottom: 95px;
                    right: 10px;
                    left: 10px;
                    width: auto;
                    height: 72vh;
                }
            }
        `,document.head.appendChild(u)}const n=document.createElement("div");n.className="masar-chatbot-btn",n.id="masarChatbotBtn",n.setAttribute("title","المساعد الذكي EDGE"),n.innerHTML=`
        <div class="edge-robot-bubble" id="edgeRobotBubble">مساعد EDGE الذكي 💬</div>
        <div class="edge-robot-inner">
            <div class="edge-robot-antenna"></div>
            <div class="edge-robot-head">
                <div class="edge-robot-screen">
                    <div class="edge-robot-eye"></div>
                    <div class="edge-robot-eye"></div>
                </div>
            </div>
            <div class="edge-robot-torso">
                <span class="edge-robot-badge">EDGE</span>
            </div>
            <div class="edge-robot-thruster"></div>
        </div>
    `;const o=document.createElement("div");o.className="masar-chatbot-window",o.id="masarChatbotWindow";const a=t?t.firstName:"طالبنا العزيز",r=String(a).replace(/[<>]/g,"");window.masarChatHistory=[],o.innerHTML=`
        <div class="chatbot-header">
            <div class="chatbot-header-info">
                <div class="chatbot-avatar-mini">🤖</div>
                <div>
                    <h4 style="margin:0; font-size:0.95rem; font-weight:800;">روبوت EDGE — المساعد الذكي</h4>
                    <span style="font-size:0.72rem; opacity:0.85;"><span class="chatbot-status"></span>جاهز لمساعدتك فوراً</span>
                </div>
            </div>
            <button class="chatbot-close-btn" id="chatbotCloseBtn" title="إغلاق">✕</button>
        </div>
        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chat-msg bot">
                أهلاً بك يا <b>${r}</b> في منصة EDGE Academy! 🤖✨<br>
                أنا <b>روبوت EDGE</b>، مساعدك الذكي في المنصة.. اسألني عن الكورسات، شحن الأكواد، الامتحانات، أو أي شيء تحتاجه!
                <div class="chatbot-faq-container">
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أشحن كود؟')">💳 كيف أشحن كود؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('كيف أدخل الامتحان؟')">📝 كيف أدخل الامتحان؟</span>
                    <span class="faq-pill" onclick="sendFaqRequest('المحاضرة لا تعمل')">🎬 المحاضرة لا تعمل</span>
                    <span class="faq-pill" onclick="sendFaqRequest('رقم الدعم الفني')">📞 رقم الدعم الفني</span>
                </div>
            </div>
        </div>
        <form class="chatbot-input-area" id="chatbotForm">
            <input type="text" id="chatbotInput" placeholder="اكتب سؤالك هنا لروبوت EDGE..." autocomplete="off">
            <button type="button" id="chatbotSendBtn">إرسال</button>
        </form>
    `,document.body.appendChild(n),document.body.appendChild(o),n.addEventListener("click",u=>{u.stopPropagation();const f=o.classList.toggle("active"),p=document.getElementById("edgeRobotBubble");p&&(p.textContent=f?"إغلاق المساعد ✕":"مساعد EDGE الذكي 💬"),f&&setTimeout(()=>{const g=document.getElementById("chatbotInput");g&&g.focus()},100)});const s=document.getElementById("chatbotCloseBtn");s&&s.addEventListener("click",u=>{u.stopPropagation(),o.classList.remove("active");const f=document.getElementById("edgeRobotBubble");f&&(f.textContent="مساعد EDGE الذكي 💬")});const l=o.querySelector("#chatbotForm"),c=o.querySelector("#chatbotInput"),d=o.querySelector("#chatbotSendBtn");function i(u){if(u&&(u.preventDefault&&u.preventDefault(),u.stopPropagation&&u.stopPropagation()),!c)return;const f=String(c.value||"").trim();f&&(c.value="",sendBotMessage(f))}l&&l.addEventListener("submit",i),d&&d.addEventListener("click",i),c&&c.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),i(u))}),document.addEventListener("click",u=>{if(o.classList.contains("active")&&!o.contains(u.target)&&!n.contains(u.target)){o.classList.remove("active");const f=document.getElementById("edgeRobotBubble");f&&(f.textContent="مساعد EDGE الذكي 💬")}})}window.sendFaqRequest=function(t){typeof sendBotMessage=="function"&&sendBotMessage(t)},window.handleBotSendMessage=function(t){t&&t.preventDefault&&t.preventDefault();const e=document.getElementById("chatbotInput");if(!e)return;const n=String(e.value||"").trim();n&&(e.value="",sendBotMessage(n))};async function sendBotMessage(t){const e=document.getElementById("chatbotInput"),n=document.getElementById("chatbotSendBtn")||document.querySelector("#chatbotForm button");if(!t)return;appendChatMessage(t,"user"),window.masarChatHistory=[...window.masarChatHistory||[],{role:"user",content:t}].slice(-10);const o=appendChatMessage("روبوت EDGE يفكر... 🤖","bot typing"),a=String(t).trim().toLowerCase();if(/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(a)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد!","bot")},200);return}if(/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(a)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("العفو يا بطل! 🚀✨ أنا في خدمتك دايماً وأتمنى لك درجات ممتازة والتفوق دائماً.","bot")},200);return}e&&(e.disabled=!0),n&&(n.disabled=!0);const r=new AbortController,s=setTimeout(()=>r.abort(),3e4);try{const l=await fetch(`${API_URL}/api/chat`,{method:"POST",signal:r.signal,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,history:window.masarChatHistory.slice(0,-1)})});clearTimeout(s);const c=await l.json().catch(()=>({}));o&&o.parentNode&&o.remove(),l.ok&&c&&c.success&&c.reply?(appendChatMessage(c.reply,"bot"),window.masarChatHistory=[...window.masarChatHistory,{role:"assistant",content:c.reply}].slice(-10)):appendChatMessage(getLocalChatFallback(t),"bot")}catch{clearTimeout(s),o&&o.parentNode&&o.remove(),appendChatMessage(getLocalChatFallback(t),"bot")}finally{e&&(e.disabled=!1,e.focus()),n&&(n.disabled=!1)}}function getLocalChatFallback(t){const e=String(t||"").toLowerCase();return/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(e)?"أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. اسألني عن أي حاجة تحتاجها!":/(نكت|نكتة|اضحك|ضحكني)/.test(e)?"مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄":/(كود|شحن|تفعيل)/.test(e)?"لتفعيل كود محاضرة، افتح صفحة الكورسات ثم اختَر المحاضرة وأدخل كود الشحن في الحقل المخصص.":/(امتحان|اختبار|درجات)/.test(e)?"هتلاقي كافة الامتحانات المتاحة في قسم «الامتحانات» في القائمة العلوية.":/(دعم|فني|تواصل|واتس)/.test(e)?"يمكنك التواصل مع الدعم الفني عبر زر الواتساب أو رقم الدعم الموجود أسفل الصفحة الرئيسية.":"أنا روبوت EDGE، مساعدك الذكي! جاهز لمساعدتك في الكورسات والامتحانات وأكواد المنصة، اسألني في أي وقت 🤖✨"}function appendChatMessage(t,e){const n=document.getElementById("chatbotMessages");if(!n)return;const o=document.createElement("div");return o.className=`chat-msg ${e}`,o.innerHTML=String(t||"").replace(/\n/g,"<br>"),n.appendChild(o),n.scrollTop=n.scrollHeight,o}function getBotRuleResponse(t){const e=t.toLowerCase().trim();return e.includes("كود")||e.includes("شحن")||e.includes("اشحن")||e.includes("تفعيل")?`لشحن أكواد السنتر وتفعيل الكورسات بحسابك، يرجى اتّباع الآتي [16]:

        <br>1. اذهب لصفحة <b>حسابي</b> الشخصي [16].

        <br>2. اختر خانة <b>شحن كود سنتر</b> من القائمة الجانبية [16].

        <br>3. قم بلصق الكود واضغط <b>تحقق</b> لتفعيل الكورس بحسابك للأبد [16]!`:e.includes("امتحان")||e.includes("اختبار")||e.includes("حل")||e.includes("درجات")?`لدخول الامتحانات المدرسية المتاحة لصفك [2]:

        <br>1. اضغط على قسم <b>الامتحانات</b> في القائمة العلوية للموقع [2].

        <br>2. اختر الامتحان المخصص لمادتك واضغط <b>ابدأ الامتحان</b> [2].

        <br>âš ï¸ تنبيه هام: نظام الامتحانات مأمن بالكامل، لذا يرجى عدم مغادرة صفحة الامتحان أو التبديل لتبويبات أخرى لتفادي غلق الامتحان وتقديمه تلقائياً بحسابك [2]!`:e.includes("لا تعمل")||e.includes("شغال")||e.includes("مشكلة")||e.includes("فيديو")||e.includes("صوت")||e.includes("يفتح")?`إذا واجهتك مشكلة في تشغيل المحاضرات، يرجى التحقق من الآتي [11]:

        <br>1. تأكد من تفعيل كود المحاضرة بحسابك أولاً [11].

        <br>2. تأكد من استقرار شبكة الإنترنت لديك وعمل تحديث (Refresh) للصفحة [11].

        <br>3. ننصح باستخدام متصفح <b>Google Chrome</b> لضمان عمل مشغل الحماية v3 بأعلى كفاءة [11].`:e.includes("دعم")||e.includes("تواصل")||e.includes("رقم")||e.includes("المشرف")||e.includes("واتس")?`يمكنك التواصل المباشر مع مشرفي الدعم الفني والتعليمي لمنصة EDGE Academy عبر الواتساب على هذا الرقم [11]:

        <br><b style="color:#06d6a0; font-size:1.05rem;">01556448880</b> (مسار ميديا) [11].

        نحن متواجدون لخدمتك ومساعدتك دائماً 💚!`:'عذراً يا بطل، لم أفهم سؤالك بدقة 🧠. يمكنك تجربة اختيار أحد الأسئلة الجاهزة المخصصة بالبطاقات العلوية، أو التواصل المباشر مع الدعم الفني للمنصة عبر واتساب على الرقم <b style="color:#dda852;">01556448880</b> وسنقوم بحل مشكلتك فوراً [11]!'}async function loadHomeBanners(){const t=document.getElementById("heroSlidesTrack"),e=document.getElementById("heroPrev"),n=document.getElementById("heroNext"),o=document.getElementById("heroPagination"),a=document.getElementById("main-hero-area"),r=document.querySelector(".home-intro-scroll");if(!(!t||!a)){a.hidden=!0,r&&(r.hidden=!0),e&&(e.style.display="none"),n&&(n.style.display="none"),o&&o.replaceChildren();try{const s=await fetchJsonWithTimeout(`${API_URL}/api/banners`,5e3),l=s.success&&Array.isArray(s.banners)?s.banners:[];if(!l.length){t.replaceChildren();return}let c="",d="";l.forEach((i,u)=>{const f=u===0?"active":"",p=i.link?`style="cursor: pointer;" onclick="window.open('${i.link}', '_blank')"`:"",g=resolveImg(i.imagePath);c+=`
                <div class="hero-slide hero-slide--img ${f}" ${p} style="background-image: url('${g}'); position: absolute; inset: 0; transition: opacity 0.7s ease; opacity: ${u===0?"1":"0"}; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; width: 100% !important; height: 100% !important;">
                    ${i.title?`<div class="hero-banner-caption">${i.title}</div>`:""}
                </div>
            `,d+=`<span class="hp-dot ${u===0?"active":""}" onclick="goToHeroSlide(${u})"></span>`}),t.innerHTML=c,o&&(o.innerHTML=d),a.hidden=!1,r&&(r.hidden=!1),l.length>1&&(e&&(e.style.display="flex"),n&&(n.style.display="flex"),startAutoHeroSlider())}catch(s){console.error("Error loading home banners:",s)}}}window.heroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=(currentHeroSlideIdx+t+e.length)%e.length,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())},window.goToHeroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=t,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())};function updateHeroDots(){document.querySelectorAll(".hp-dot").forEach((e,n)=>{e.classList.toggle("active",n===currentHeroSlideIdx)})}function startAutoHeroSlider(){heroSliderTimer&&clearInterval(heroSliderTimer),heroSliderTimer=setInterval(()=>{window.heroSlide(1)},5e3)}function resetHeroTimer(){heroSliderTimer&&(clearInterval(heroSliderTimer),startAutoHeroSlider())}async function loadViolationsFromDB(){if(document.getElementById("violations-list"))try{const n=await(await fetch(`${API_URL}/api/security/reports`)).json();n.success&&(violations=n.reports||[],displayViolations())}catch(e){console.error("Error fetching security reports:",e)}}function displayViolations(){const t=document.getElementById("violations-list");if(!t)return;if(t.innerHTML=`

        <h3 id="violations-section" style="margin-top: 35px; display: flex; justify-content: space-between; align-items: center; font-family: 'Cairo', sans-serif;">

            🚨 سجل محاولات التسجيل والاختراق المرصودة

            <button onclick="clearAllViolations()" class="btn-red" style="font-size: 0.8rem; padding: 7px 14px; background: #e74c3c; border: none; color: #fff; border-radius: 6px; cursor: pointer; font-family: inherit;">مسح السجل بالكامل</button>

        </h3>

    `,violations.length===0){t.innerHTML+=`

            <p style="color: var(--gray); padding: 20px; background: var(--surface-alt); border-radius: 12px; text-align: center; border: 1px dashed var(--border); font-family: 'Cairo', sans-serif;">

                لا توجد محاولات تسجيل شاشة أو اختراق مرصودة حالياً. المنصة مؤمّنة بالكامل ومستقرة.

            </p>`;return}let e=`

        <div class="table-responsive" style="overflow-x: auto; margin-top: 15px;">

            <table style="width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">

                <thead>

                    <tr style="background: var(--surface-alt); border-bottom: 2px solid var(--border);">

                        <th style="padding: 14px; font-weight: 800;">الطالب (الاسم والهاتف)</th>

                        <th style="padding: 14px; font-weight: 800;">المحاضرة المستهدفة</th>

                        <th style="padding: 14px; font-weight: 800;">نوع الاختراق المرصود</th>

                        <th style="padding: 14px; font-weight: 800;">التوقيت</th>

                        <th style="padding: 14px; font-weight: 800;">حجم الشاشة والجهاز</th>

                        <th style="padding: 14px; font-weight: 800; text-align: center;">الإجراءات السريعة</th>

                    </tr>

                </thead>

                <tbody>

    `;violations.forEach(n=>{const o=new Date(n.timestamp).toLocaleString("ar-EG");e+=`

            <tr style="border-bottom: 1px solid var(--border); transition: background 0.2s;">

                <td style="padding: 14px;">

                    <strong style="color: var(--text-dark);">${n.studentName||"طالب مجهول"}</strong>

                    <div style="font-size: 0.8rem; color: var(--gray); margin-top: 2px;">${n.studentPhone||"â€”"}</div>

                </td>

                <td style="padding: 14px; font-weight: 700; color: var(--text-dark);">${n.videoTitle||"â€”"}</td>

                <td style="padding: 14px;">

                    <span style="background: rgba(231,76,60,0.1); color: #e74c3c; padding: 4px 10px; border-radius: 30px; font-size: 0.78rem; font-weight: 800;">

                        ${n.reason||"محاولة تصوير"}

                    </span>

                </td>

                <td style="padding: 14px; font-size: 0.85rem; color: var(--gray);">${o}</td>

                <td style="padding: 14px; font-size: 0.82rem; font-family: monospace; color: var(--gray);">${n.screenSize||"â€”"}</td>

                <td style="padding: 14px; text-align: center;">

                    <button onclick="unlockStudentVideo('${n.studentPhone}', '${n.videoId}', this)" style="

                        background: #1A6BDB;

                        color: #fff;

                        border: none;

                        padding: 7px 14px;

                        border-radius: 6px;

                        font-size: 0.8rem;

                        font-weight: 700;

                        cursor: pointer;

                        font-family: inherit;

                        box-shadow: 0 4px 12px rgba(26,107,219,0.2);

                        transition: all 0.2s;

                    ">🔑 إلغاء الحظر وتفعيل الفيديو</button>

                </td>

            </tr>

        `}),e+="</tbody></table></div>",t.innerHTML+=e}async function unlockStudentVideo(t,e,n){if(confirm("تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟")){n&&(n.disabled=!0,n.textContent="جاري الفتح...");try{const a=await(await fetch(`${API_URL}/api/security/unlock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentPhone:t,videoId:e})})).json();a.success?(alert("✅ تم فتح حظر الفيديو بنجاح، بإمكان الطالب إعادة تحميل الصفحة والتشغيل الآن!"),loadViolationsFromDB()):(alert("❌ خطأ في إلغاء الحظر: "+(a.message||"فشلت العملية")),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو"))}catch{alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم"),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو")}}}async function clearAllViolations(){if(confirm("تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟"))try{(await(await fetch(`${API_URL}/api/security/reports`,{method:"DELETE"})).json()).success&&(alert("✅ تم مسح السجل الأمني بنجاح."),loadViolationsFromDB())}catch(t){console.error(t)}}function renderVideos(){const t=document.getElementById("latest-videos"),e=document.getElementById("latest-videos-section");if(!t)return;const n=JSON.parse(localStorage.getItem("currentUser")),o=getCatalogueGrade(n),a=(courses||[]).filter(i=>i.hidden||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),r=(videos||[]).filter(i=>i.courseId||i.hidden===!0||i.hidden==="true"||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),s=[...a.map(i=>({...i,_isStandaloneVideo:!1})),...r.map(i=>({...i,_isStandaloneVideo:!0}))];if(s.length===0){e&&(e.style.display="block"),t.innerHTML='<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">لا توجد كورسات متاحة لهذا الاختيار حالياً.</p>';return}e&&(e.style.display="block");const l=n?(n.subscribedCourses||[]).map(i=>typeof i=="string"?i:String(i.courseId||i._id||"")).filter(Boolean):[],c=n?(n.subscribedVideos||[]).map(i=>String(typeof i=="string"?i:i.videoId?._id||i.videoId||i._id||"")).filter(Boolean):[],d=n&&(n.role==="admin"||n.isAdmin===!0);t.innerHTML=s.map((i,u)=>{const f=String(i._id),p=i._isStandaloneVideo===!0,g=p?c.includes(f):l.includes(f),h=i.isFreeOpen===!0||i.isFreeOpen==null&&i.requiresCode!==!0&&(i.price==null||Number(i.price)===0),y=p?`watch?videoId=${f}&code=ALREADY_SUBSCRIBED`:`course-view?id=${f}`,b=p?`javascript:watchVideo('${f}')`:g?y:`course-view?id=${f}&activate=1`,w=h?"مجاني":i.price>0?`${i.price} جنية`:"مجاني بكود",x=h?"course-price-badge-overlay free":"course-price-badge-overlay",v=p?`<a href="javascript:watchVideo('${f}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${g||h||d?"مشاهدة المحاضرة":"الاشتراك في المحاضرة"}</a>`:`<a href="${y}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">الدخول للكورس</a>`;let m;h?m=`<a href="${p?`javascript:watchVideo('${f}')`:y}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${p?g?"مشاهدة المحاضرة":"الاشتراك مجاناً":"مشاهدة الكورس مجاناً !"}
            </a>`:g||!p&&d?m=`<a href="${p?`javascript:watchVideo('${f}')`:y}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${p?"مشاهدة المحاضرة":"الدخول للكورس"}
            </a>`:m=`<a href="${b}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${p?"الاشتراك في المحاضرة !":"الإشتراك في الكورس !"}
            </a>`;const S=i.teacherName||teachers.find(A=>A._id===i.teacherId)?.name||"",I=i.teacherSubject||teachers.find(A=>A._id===i.teacherId)?.subjectAr||"",T=S?`<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(S)}${I?` <span>· ${escapeCardHtml(I)}</span>`:""}</div>`:"",P=p?'<span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>':i.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${i.videoCount} محاضرة</span>`:"",k=formatCardDate(p&&i.startDate||i.createdAt),L=String(i.description||"").trim();return`
            <div class="course-card course-card-featured" data-course-index="${u}" onclick="${p?"":`location.href='${y}'`}">
                <div class="course-thumb-wrap">
                    <span class="${x}">${w}</span>
                    <img src="${resolveImg(i.imagePath||i.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(i.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(i.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(i.title)}</h3>
                    ${T}
                    ${L?`<p class="course-description">${escapeCardHtml(L)}</p>`:""}
                    <div class="course-info-row">
                        ${P}
                        ${k?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${k}</span>`:""}
                    </div>
                    <div class="course-price course-price-prominent">${w}</div>
                    <div class="course-btns">${h||g||d?v:m}</div>
                </div>
            </div>
        `}).join(""),setupLatestCourseCarousel(t)}window.scrollLatestCourses=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card"));if(!n.length)return;const o=Number(e.dataset.activeCourseIndex||0),a=Math.max(0,Math.min(n.length-1,o+Number(t||0)));scrollLatestCourseTo(a)};function setupLatestCourseCarousel(t){const e=document.getElementById("latestVideosDots"),n=Array.from(t.querySelectorAll(".course-card, .video-card"));if(!e)return;t.dataset.activeCourseIndex="0",e.innerHTML=n.map((a,r)=>`<button type="button" class="course-carousel-dot ${r===0?"active":""}" aria-label="الكورس ${r+1}" onclick="scrollLatestCourseTo(${r})"></button>`).join("");let o;t.onscroll=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(()=>{const a=t.getBoundingClientRect().left+t.clientWidth/2;let r=0,s=1/0;n.forEach((l,c)=>{const d=l.getBoundingClientRect(),i=Math.abs(d.left+d.width/2-a);i<s&&(s=i,r=c)}),setLatestCourseDot(r)})}}function setLatestCourseDot(t){const e=document.getElementById("latest-videos");e&&(e.dataset.activeCourseIndex=String(t)),document.querySelectorAll("#latestVideosDots .course-carousel-dot").forEach((n,o)=>{const a=o===t;n.classList.toggle("active",a),n.setAttribute("aria-current",a?"true":"false")})}window.scrollLatestCourseTo=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),a=n[o];if(!a)return;setLatestCourseDot(o);const r=a.offsetLeft+a.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:r-s,behavior:"smooth"})};let _coursesLibraryData=[],_coursesLibraryTeacherFilter="all";function renderCoursesLibrary(){if(!document.getElementById("coursesGrid"))return;const e=JSON.parse(localStorage.getItem("currentUser")),n=getCatalogueGrade(e);_coursesLibraryData=(courses||[]).filter(o=>o.hidden||!isAudienceVisibleToUser(o,e)?!1:!["university","professional"].includes(o.audienceType)&&n&&o.grades&&o.grades.length>0?o.grades.includes(n):!0),_buildTeacherChips(),applyCoursesFilter()}function _buildTeacherChips(){const t=document.getElementById("teacherChips");if(!t)return;const e=new Map;_coursesLibraryData.forEach(a=>{a.teacherId&&!e.has(a.teacherId)&&e.set(a.teacherId,{id:a.teacherId,name:a.teacherName||teachers.find(r=>r._id===a.teacherId)?.name||"معلم",image:a.teacherImage||teachers.find(r=>r._id===a.teacherId)?.imagePath||""})});const n=`<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> الكل</button>`,o=[...e.values()].map(a=>{const r=a.image?`<img src="${resolveImg(a.image)}" onerror="this.style.display='none'">`:"";return`<button class="filter-chip" data-teacher-id="${a.id}" onclick="filterByTeacher('${a.id}', this)">${r} ${a.name}</button>`}).join("");t.innerHTML=n+o}function filterByTeacher(t,e){_coursesLibraryTeacherFilter=t,document.querySelectorAll("#teacherChips .filter-chip").forEach(n=>n.classList.remove("active")),e&&e.classList.add("active"),applyCoursesFilter()}function applyCoursesFilter(){const t=document.getElementById("coursesGrid"),e=document.getElementById("coursesResultsInfo"),n=document.getElementById("coursesSearchInput");if(!t)return;const o=n?n.value.trim().toLowerCase():"",a=JSON.parse(localStorage.getItem("currentUser")),r=a?(a.subscribedCourses||[]).map(c=>String(c.courseId||c._id||"")).filter(Boolean):[],s=a&&(a.role==="admin"||a.isAdmin===!0);let l=_coursesLibraryData;if(_coursesLibraryTeacherFilter!=="all"&&(l=l.filter(c=>c.teacherId===_coursesLibraryTeacherFilter)),o&&(l=l.filter(c=>(c.title||"").toLowerCase().includes(o)||(c.teacherName||"").toLowerCase().includes(o)||(c.description||"").toLowerCase().includes(o))),e&&(e.innerHTML=l.length>0?`عدد الكورسات: <span>${l.length}</span>`:"&nbsp;"),l.length===0){t.innerHTML='<div class="courses-empty"><i class="fas fa-search"></i><h3>لا توجد نتائج</h3><p>جرب البحث بكلمة مختلفة أو غيّر الفلتر</p></div>';return}t.innerHTML=l.map(c=>{const d=String(c._id),i=r.includes(d),u=c.isFreeOpen===!0||c.isFreeOpen==null&&c.requiresCode!==!0&&(c.price==null||Number(c.price)===0),f=`course-view?id=${d}`,p=i?f:`course-view?id=${d}&activate=1`,g=u?"مجاني":c.price>0?`${c.price} جنية`:"مجاني بكود",h=u?"course-price-badge-overlay free":"course-price-badge-overlay",y=c.teacherName||teachers.find(I=>I._id===c.teacherId)?.name||"",b=c.teacherImage||teachers.find(I=>I._id===c.teacherId)?.imagePath||"",w=y?`<div class="course-card-teacher">${b?`<img src="${resolveImg(b)}" alt="" onerror="this.style.display='none'">`:'<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(y)}</span></div>`:"",x=c.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${c.videoCount} محاضرة</span>`:"",v=formatCardDate(c.createdAt),m=String(c.description||"").trim();let S;return u||i||s?S=`<a href="${f}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> الدخول للكورس</a>`:S=`<a href="${p}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">الاشتراك في الكورس</a>`,`
        <div class="course-card course-card-featured" onclick="location.href='${f}'">
            <div class="course-thumb-wrap">
                <span class="${h}">${g}</span>
                <img src="${resolveImg(c.imagePath||c.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(c.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(c)}</div>
                <h3 class="course-title">${escapeCardHtml(c.title)}</h3>
                ${w}
                ${m?`<p class="course-description">${escapeCardHtml(m)}</p>`:""}
                <div class="course-info-row">
                    ${x}
                    ${v?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${v}</span>`:""}
                </div>
                <div class="course-price course-price-prominent">${g}</div>
                <div class="course-btns">${S}</div>
            </div>
        </div>`}).join("")}async function watchVideo(t){const e=JSON.parse(localStorage.getItem("currentUser"));if(!e){alert("يرجى تسجيل الدخول أولاً"),window.location.href="login";return}let n=(window._allVideos||[]).find(i=>String(i._id)===String(t));if(!n)try{const i=await fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),u=i.ok?await i.json():[];Array.isArray(u)&&(window._allVideos=u,n=u.find(f=>String(f._id)===String(t)))}catch(i){console.warn("Could not load video details before activation:",i)}const o=(e.subscribedVideos||[]).some(i=>String(typeof i=="object"?i.videoId?._id||i.videoId||i._id||"":i)===String(t)),a=e.role==="admin"||e.phone==="01556448880"||e.phone==="01234567890",r=(e.subscribedCourses||[]).map(i=>String(typeof i=="string"?i:i.courseId||i._id||""));if(n?.courseId){if(!a&&!r.includes(String(n.courseId))){window.location.href=`course-view?id=${encodeURIComponent(n.courseId)}&activate=1`;return}if(!a){window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`;return}}if(o||a){window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(n&&(n.price===null||n.price===void 0||Number(n.price)===0))try{const i=await fetch(`${API_URL}/api/users/${e._id}/subscribe-free`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:t})}),u=await i.json();if(i.ok&&u.success){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({title:"تم الاشتراك بنجاح!",text:"تمت إضافة المحاضرة إلى حسابك ويمكنك مشاهدتها الآن.",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(!u.requiresCode){await Swal.fire({title:"تعذّر الاشتراك",text:u.message||"حدث خطأ أثناء الاشتراك المجاني.",icon:"error"});return}}catch(i){console.error("Free subscription error:",i),await Swal.fire({title:"تعذّر الاتصال",text:"تعذّر تسجيل الاشتراك المجاني الآن.",icon:"error"});return}try{const u=await(await fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:null,videoId:t,studentId:e._id})})).json();if(u.success&&u.alreadySubscribed){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}}catch{}const l=n&&!n.courseId&&Number(n.price)>0?Math.max(1,Math.ceil(Number(n.price)*2)):0,c=await Swal.fire({title:"تفعيل المحاضرة",text:l?`أدخل كود الشحن أو افتح المحاضرة مقابل ${l} نقطة من محفظة المحتوى. رصيدك الحالي ${Number(e.contentPoints)||0} نقطة.`:"أدخل كود الشحن للاشتراك في هذه المحاضرة وتفعيلها دائماً في بروفايلك:",input:"text",inputPlaceholder:"أدخل الكود هنا",icon:"info",showCancelButton:!0,showDenyButton:l>0,confirmButtonText:"تفعيل الآن",denyButtonText:l>0?`فتح بالنقاط (${l})`:void 0,cancelButtonText:"إلغاء",confirmButtonColor:"#2ca772",cancelButtonColor:"#e74c3c",inputValidator:i=>{if(!i)return"يرجى إدخال الكود!"}});if(c.isDenied&&l>0){if(!(await Swal.fire({title:"فتح المحاضرة بالنقاط؟",text:`سيتم خصم ${l} نقطة من محفظة المحتوى، ولن تتغير نقاط Play & Study.`,icon:"question",showCancelButton:!0,confirmButtonText:"تأكيد وفتح",cancelButtonText:"إلغاء"})).isConfirmed)return;try{const u=await fetch(`${API_URL}/api/videos/${encodeURIComponent(t)}/buy-points`,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({})}),f=await u.json();if(!u.ok||!f.success){await Swal.fire({icon:"error",title:"تعذّر فتح المحاضرة",text:f.message||"حاول مرة أخرى."});return}e.contentPoints=f.contentPoints,e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.map(String).includes(String(t))||e.subscribedVideos.push(String(t)),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({icon:"success",title:"تم فتح المحاضرة",text:`رصيد نقاط المحتوى المتبقي: ${f.contentPoints} نقطة.`}),window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`}catch(u){console.error("Video points purchase error:",u),await Swal.fire({icon:"error",title:"تعذر الاتصال",text:"لم نتمكن من إتمام العملية. حاول مرة أخرى."})}return}const d=c.value;!c.isConfirmed||!d||(Swal.fire({title:"جاري التحقق...",text:"يرجى الانتظار بينما نتحقق من الكود",allowOutsideClick:!1,didOpen:()=>{Swal.showLoading()}}),fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:d.trim().toUpperCase(),videoId:t,studentId:e._id})}).then(i=>i.json()).then(i=>{i.success?(e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),Swal.fire({title:"عملية ناجحة!",text:"🎉 تم الاشتراك في المحاضرة بنجاح وتم تفعيلها في بروفايلك!",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}).then(()=>{const u=i.code?i.code.code:"ALREADY_SUBSCRIBED";window.location.href=`watch?videoId=${t}&code=${u}`})):Swal.fire({title:"خطأ في الكود",text:i.message,icon:"error",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}).catch(i=>{console.error(i),Swal.fire({title:"خطأ في الاتصال",text:"حدث خطأ في الاتصال بالسيرفر. يرجى المحاولة لاحقاً",icon:"warning",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}))}window.subscribeVideo=function(t){return watchVideo(t)};function renderTeachers(){const t=document.getElementById("teachersGrid");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser")||"null"),n=getCatalogueGrade(e),o=e?.role==="student",a=o&&e.educationType==="university";let r=teachers.filter(l=>{const c=["teacher","professor","company"].includes(l.providerType)?l.providerType:"teacher";return o?a?c==="professor"||c==="company":c!=="teacher"?!1:!n||!Array.isArray(l.grades)||l.grades.length===0||l.grades.includes(n):!0});if(r.length===0){t.innerHTML=`
            <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); width: 100%;">
                <i class="fas fa-user-friends" style="font-size: 2.4rem; margin-bottom: 12px; color: var(--primary); opacity: 0.6;"></i>
                <p style="margin: 0; font-size: 1rem; font-weight: 700;">${a?"لا يوجد محاضرون جامعيون أو جهات تدريبية متاحة حالياً.":"لا يوجد معلمون مسجلون لمرحلتك الدراسية حالياً."}</p>
            </div>
        `;return}const s=r.map(l=>{const c=`teacher-profile?id=${encodeURIComponent(l._id)}`,d=escapeCardHtml(resolveImg(l.imagePath||l.image)||"imges/man.png"),i=escapeCardHtml(l.name||"مدرس EDGE"),u=escapeCardHtml(l.subjectAr||"مدرس المادة");return`
            <a href="${escapeCardHtml(c)}" class="teacher-card" aria-label="عرض صفحة ${i}">
                <div class="teacher-avatar-container">
                    <div class="teacher-avatar">
                        <img src="${d}" alt="${i}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/man.png';">
                    </div>
                </div>
                <div class="teacher-card-meta">
                    <div class="teacher-card-info">
                        <h3 class="teacher-name">${i}</h3>
                        <span class="teacher-subject">${u}</span>
                    </div>
                </div>
            </a>
        `}).join("");t.innerHTML=s,window.scrollTeachers=function(l){const c=t.querySelector(".teacher-card"),d=parseFloat(getComputedStyle(t).columnGap)||18,i=(c?.getBoundingClientRect().width||270)+d;t.scrollBy({left:l*i,behavior:"smooth"})}}function displayAdminTeachers(){const t=document.getElementById("teachers-list-admin");if(t){if(t.innerHTML="<h4>المعلمون المضافون</h4>",teachers.length===0){t.innerHTML+="<p>لا يوجد معلمون.</p>";return}teachers.forEach(e=>{t.innerHTML+=`

            <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px;">

                <strong>${e.name}</strong> - ${e.subjectAr}

                <button onclick="deleteTeacher('${e._id}')" class="btn-red" style="float:left; padding:5px 10px;">حذف</button>

            </div>`})}}function handleAddTeacher(t){t.preventDefault();const e=document.getElementById("teacher-name").value,n=document.getElementById("teacher-subject").value,o=document.getElementById("teacher-bio").value,a=document.querySelectorAll('input[name="teacher-grades-check"]:checked'),r=Array.from(a).map(d=>d.value);if(r.length===0){alert("❌ يرجى اختيار صف دراسي واحد على الأقل للمعلم");return}const s=r.join(","),l=document.getElementById("teacher-image").files[0],c=new FormData;c.append("name",e),c.append("subjectAr",n),c.append("bio",o),c.append("grades",s),l&&c.append("image",l),fetch(`${API_URL}/api/teachers`,{method:"POST",body:c}).then(d=>d.json()).then(d=>{d.success?(alert("تم إضافة المعلم بنجاح"),t.target.reset(),loadDataFromDB().then(()=>displayAdminTeachers())):alert("خطأ في إضافة المعلم: "+(d.message||""))}).catch(d=>{console.error(d),alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم")})}function deleteTeacher(t){confirm("سيُحذف المعلم نهائيًا فقط إذا لم يكن مرتبطًا بمحتوى أو سجلات طلاب. يمكنك إخفاؤه بدلًا من ذلك. هل تريد المتابعة؟")&&fetch(`${API_URL}/api/teachers/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayAdminTeachers()):alert(e.message||"تعذّر حذف المعلم.")})}window.goToTeacherPage=function(t){window.location.href=`teacher-profile?id=${t}`};function renderSubjects(){const t=document.getElementById("subjectsWrapper"),e=document.getElementById("paginationDots");if(!t)return;Array.isArray(teachers)||(teachers=[]);let n=null;try{n=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}const o=getCatalogueGrade(n);let a=teachers;o&&(a=teachers.filter(d=>!d.grades||!Array.isArray(d.grades)||d.grades.length===0?!0:d.grades.some(i=>{if(!i)return!1;const u=i.trim();return u===o||o.includes(u)||u.includes(o)})));const r={};a.forEach(d=>{String(d.subjectAr||"").split("|").map(i=>i.trim()).filter(Boolean).forEach(i=>{r[i]=(r[i]||0)+1})});const s=Object.keys(r);if(s.length===0){const d=o?`لا توجد مواد أو معلمون مضافون حالياً لمرحلة (${o}).<br><a href="subjects.html?grade=all" style="color:var(--primary-red); font-weight:700; text-decoration:underline; display:inline-block; margin-top:10px;">استعراض جميع المواد لجميع المراحل</a>`:"لا توجد مواد دراسية مضافة حالياً. يرجى إضافة معلم مادة أولاً.";t.innerHTML=`<p style="color: var(--gray); text-align: center; width: 100%; padding: 25px 15px; font-size: 1rem;">${d}</p>`,e&&(e.innerHTML="");return}const l={الرياضيات:"fa-calculator",رياضيات:"fa-calculator","رياضيات وتفاضل":"fa-square-root-variable","تفاضل وتكامل":"fa-infinity",العلوم:"fa-flask",علوم:"fa-flask","اللغة العربية":"fa-book-open",عربي:"fa-book-open",الفيزياء:"fa-atom",فيزياء:"fa-atom",الكيمياء:"fa-vials",كيمياء:"fa-vials","اللغة الإنجليزية":"fa-language",انجليزي:"fa-language","اللغة الفرنسية":"fa-comments","اللغة الألمانية":"fa-language","اللغة الإيطالية":"fa-language",الأحياء:"fa-dna",أحياء:"fa-dna","أحياء وجيولوجيا":"fa-dna",جيولوجيا:"fa-mountain",برمجه:"fa-laptop-code",برمجة:"fa-laptop-code","حاسب آلي":"fa-computer",معلوماتية:"fa-laptop-code",تاريخ:"fa-landmark",التاريخ:"fa-landmark",جغرافيا:"fa-earth-africa",الجغرافيا:"fa-earth-africa",فلسفة:"fa-brain","الفلسفة والمنطق":"fa-brain",منطق:"fa-lightbulb","علم نفس":"fa-users-line","علم النفس والاجتماع":"fa-users-line",فرنساوي:"fa-comments"};t.innerHTML=s.map(d=>{const i=r[d],u=i===1?"معلم واحد":i===2?"معلمان":`${i} معلمين`,f=(courses||[]).filter(h=>{const y=teachers.find(x=>String(x._id)===String(h.teacherId)),b=String(h.teacherSubject||y?.subjectAr||"").split("|").map(x=>x.trim());return(["university","professional"].includes(h.audienceType)||!o||!Array.isArray(h.grades)||!h.grades.length||h.grades.includes(o))&&isAudienceVisibleToUser(h,n)&&b.includes(d)}).length,p=l[d]||"fa-book",g=`subjects?subject=${encodeURIComponent(d)}${o?`&grade=${encodeURIComponent(o)}`:""}`;return`

            <div class="subject-card" onclick="window.location.href='${g}'" style="cursor: pointer;" title="استعراض معلمي ${d}">

                <div class="subject-icon-container"><i class="fas ${p}"></i></div>
                <div class="subject-card-content">
                    <h3>${escapeCardHtml(d)}</h3>
                    <div class="subject-stats" aria-label="إحصاءات المادة">
                        <span><strong>${i}</strong><small>${u}</small></span>
                        <span><strong>${f}</strong><small>${f===1?"كورس":"كورسات"}</small></span>
                    </div>
                    <a href="${g}" class="edge-button edge-button--primary subject-view-btn" onclick="event.stopPropagation();">
                        <span>عرض الكل</span>
                        <i class="fas fa-arrow-left" aria-hidden="true"></i>
                    </a>
                </div>

            </div>

        `}).join(""),e&&(e.innerHTML=s.map((d,i)=>`<span class="dot ${i===0?"active":""}" onclick="scrollToIndex(${i})"></span>`).join("")),t.dataset.activeSubjectIndex="0";let c;t.onscroll=()=>{cancelAnimationFrame(c),c=requestAnimationFrame(()=>{const d=t.getBoundingClientRect().left+t.clientWidth/2,i=Array.from(t.querySelectorAll(".subject-card"));let u=0,f=1/0;i.forEach((p,g)=>{const h=p.getBoundingClientRect(),y=Math.abs(h.left+h.width/2-d);y<f&&(f=y,u=g)}),t.dataset.activeSubjectIndex=String(u),document.querySelectorAll("#paginationDots .dot").forEach((p,g)=>p.classList.toggle("active",g===u))})}}window.scrollSubjects=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card"));if(!n.length)return;const o=Number(e.dataset.activeSubjectIndex||0),a=Math.max(0,Math.min(n.length-1,o+Number(t||0)));window.scrollToIndex(a)},window.scrollToIndex=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),a=n[o];if(!a)return;e.dataset.activeSubjectIndex=String(o),document.querySelectorAll("#paginationDots .dot").forEach((l,c)=>{l.classList.toggle("active",c===o),l.setAttribute("aria-current",c===o?"true":"false")});const r=a.offsetLeft+a.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:r-s,behavior:"smooth"})};async function loadFullProfile(){let t=JSON.parse(localStorage.getItem("currentUser"));if(!t){window.location.href="login";return}try{const E=await fetch(`${API_URL}/api/users/${encodeURIComponent(t._id)}`,{credentials:"same-origin",cache:"no-store"}),C=E.ok?await E.json():null;C?.success&&C.user&&(t=Object.assign({},t,C.user),localStorage.setItem("currentUser",JSON.stringify(t)))}catch(E){console.warn("Could not refresh student profile from server:",E)}const e=`${t.username||"student"}@edgeacademy.edu`,n=`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(e)}&color=111827&bgcolor=ffffff&margin=10`,o=document.getElementById("student-qr-img"),a=document.getElementById("student-qr-img-tab"),r=document.getElementById("modal-qr-img"),s=document.getElementById("student-qr-code-val"),l=document.getElementById("student-qr-code-val-tab"),c=document.getElementById("modal-qr-code-val");o&&(o.src=n),a&&(a.src=n),r&&(r.src=n),s&&(s.textContent=e),l&&(l.textContent=e),c&&(c.textContent=e);const d=`${t.firstName||""} ${t.secondName||""} ${t.thirdName||""} ${t.lastName||""}`.replace(/\s+/g," ").trim()||"طالب المنصة",i=t.educationType==="university"?`طالب جامعي${t.university?` · ${t.university}`:""}`:t.grade||"غير محدد",u=document.getElementById("id-card-student-name"),f=document.getElementById("id-card-student-grade"),p=document.getElementById("id-card-student-phone");u&&(u.textContent=d),f&&(f.textContent=t.educationType==="university"?t.university||"طالب جامعي":i),p&&(p.textContent=t.phone||"غير مسجل");const g=document.getElementById("sideUserName"),h=document.getElementById("sideUserGrade"),y=document.getElementById("u-name"),b=document.getElementById("u-phone"),w=document.getElementById("u-email"),x=document.getElementById("u-grade"),v=document.getElementById("u-content-points");if(g&&(g.textContent=t.firstName||""),h&&(h.textContent=i),y&&(y.textContent=d),b&&(b.textContent=t.phone||""),w&&(t.email&&!t.email.includes("@masar.edu")?w.textContent=t.email:w.textContent=e),x&&(x.textContent=i),v&&(v.textContent=`${Math.max(0,Number(t.contentPoints)||0)} نقطة`),t.profileImage){const E=document.getElementById("profileImg");E&&(E.src=t.profileImage)}const m=document.getElementById("avatarInput");m&&!m.dataset.listenerAdded&&(m.dataset.listenerAdded="true",m.addEventListener("change",async E=>{const C=E.target.files[0];if(!C)return;const q=new FormData;q.append("avatar",C);try{const B=document.getElementById("profileImg");B&&(B.style.opacity="0.5");const $=await(await fetch(`${API_URL}/api/users/${t._id}/avatar`,{method:"POST",body:q})).json();if($.success&&$.imagePath){t.profileImage=$.imagePath,localStorage.setItem("currentUser",JSON.stringify(t)),B&&(B.src=$.imagePath,B.style.opacity="1");const M=document.querySelector(".navbar-avatar");M&&(M.src=$.imagePath),alert("✅ تم تحديث الصورة الشخصية بنجاح!")}else alert("❌ خطأ: "+($.message||"فشل رفع الصورة")),B&&(B.style.opacity="1")}catch(B){console.error(B),alert("❌ خطأ في الاتصال بالخادم لرفع الصورة");const N=document.getElementById("profileImg");N&&(N.style.opacity="1")}}));let I=new Set((t.watchedVideos||[]).map(E=>String(typeof E=="object"?E.videoId?._id||E.videoId||"":E)).filter(Boolean)).size,T=0,P=0;try{const C=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();if(C.success&&C.results&&C.results.length>0){T=C.results.length;const q=C.results.reduce((B,N)=>B+(N.percentage||0),0);P=Math.round(q/T),typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview(C.results)}else typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([])}catch(E){typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([]),console.error("Error loading stats:",E)}const k=document.getElementById("v-count"),L=document.getElementById("e-count"),A=document.getElementById("g-count");k&&k.setAttribute("data-target",I),L&&L.setAttribute("data-target",T),A&&A.setAttribute("data-target",P),runCircularProgress()}window.downloadStudentQR=async function(){const t=document.getElementById("student-qr-img")||document.getElementById("student-qr-img-tab");if(!t||!t.src){typeof Swal<"u"?Swal.fire("تنبيه","رمز QR غير متوفر حالياً، يرجى إعادة تحميل الصفحة.","warning"):alert("رمز QR غير متوفر حالياً");return}let e=null;try{e=JSON.parse(localStorage.getItem("currentUser")||"{}")}catch{}const n=e.username||e.firstName||"student";try{const a=await(await fetch(t.src)).blob(),r=window.URL.createObjectURL(a),s=document.createElement("a");s.href=r,s.download=`EDGE-QR-${n}.png`,document.body.appendChild(s),s.click(),document.body.removeChild(s),window.URL.revokeObjectURL(r),typeof Swal<"u"&&Swal.fire({icon:"success",title:"تم تنزيل كارت الحضور! ✅",text:"تم حفظ رمز QR بنجاح على جهازك لتسجيل حضورك في الحصص والسنتر.",timer:2500,showConfirmButton:!1})}catch{const a=document.createElement("a");a.href=t.src,a.target="_blank",a.download=`EDGE-QR-${n}.png`,a.click()}},window.openQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="flex")},window.closeQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="none")};function runCircularProgress(){const t=document.querySelectorAll(".stat-progress-item"),e=283;t.forEach(n=>{const o=n.querySelector(".counter"),a=n.querySelector(".progress"),r=+o.getAttribute("data-target");let s=0;const l=()=>{const i=r/40;s<r?(s+=i,o.innerText=Math.ceil(s),setTimeout(l,35)):o.innerText=r};l();let c=100;n.querySelector(".blue")&&(c=40),n.querySelector(".pink")&&(c=20);const d=e-r/c*e;a.style.strokeDashoffset=isNaN(d)?e:d})}window.switchTab=function(t,e){document.querySelectorAll(".profile-pane").forEach(a=>{a.classList.remove("active"),a.style.display="none"}),document.querySelectorAll(".side-item").forEach(a=>a.classList.remove("active"));const n=document.getElementById(t);n&&(n.style.display="block",setTimeout(()=>n.classList.add("active"),10),t==="tab-user"&&runCircularProgress(),t==="tab-teachers"&&renderFollowedTeachers(),t==="tab-my-courses"&&renderSubscribedVideos(),t==="tab-results"&&loadStudentResults());const o=document.querySelector('.side-item[onclick*="'+t+'"]');if(o){o.classList.add("active");const a=document.getElementById("mobileActiveTabTitle"),r=document.getElementById("mobileActiveTabIcon");if(a&&(a.textContent=o.textContent.trim()),r){const s=o.querySelector("i");s&&(r.className=s.className)}}typeof window.toggleProfileSidebar=="function"&&window.toggleProfileSidebar(!1)},window.toggleProfileSidebar=function(t){const e=document.getElementById("royalSidebar")||document.querySelector(".royal-sidebar"),n=document.getElementById("sidebarBackdrop");if(!e||window.innerWidth>992)return;(t!==void 0?t:!e.classList.contains("open"))?(e.classList.add("open"),n?.classList.add("show"),document.body.style.overflow="hidden"):(e.classList.remove("open"),n?.classList.remove("show"),document.body.style.overflow="")},document.addEventListener("DOMContentLoaded",()=>{if(document.querySelector(".profile-pane")){loadFullProfile();const t=document.querySelector(".side-item.active");t&&switchTab("tab-user",t)}});let _studentExamResults=[];async function loadStudentResults(){const t=JSON.parse(localStorage.getItem("currentUser"));if(!t)return;const e=document.getElementById("resSub"),n=document.getElementById("resTeach"),o=document.getElementById("student-results-tbody"),a=document.getElementById("student-results-table-wrapper"),r=document.getElementById("student-results-empty");if(o){o.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>',a&&(a.style.display="block"),r&&(r.style.display="none");try{const l=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();l.success&&l.results.length>0?(_studentExamResults=l.results,e&&e.options.length<=1&&(e.innerHTML='<option value="">كل المواد الدراسية</option>',[...new Set(l.results.map(d=>d.subject).filter(Boolean))].forEach(d=>e.innerHTML+=`<option value="${d}">${d}</option>`)),n&&n.options.length<=1&&(n.innerHTML='<option value="">كل المعلمين</option>',[...new Set(l.results.map(d=>d.teacherName).filter(Boolean))].forEach(d=>n.innerHTML+=`<option value="${d}">${d}</option>`)),filterStudentResults()):(a&&(a.style.display="none"),r&&(r.style.display="block",r.querySelector("p").textContent="لم تقم بإجراء أي امتحانات حتى الآن على المنصة"))}catch{o.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>'}}}window.renderRecentExamsPreview=function(t){const e=document.getElementById("recent-exams-preview-container");if(!e)return;if(!t||t.length===0){e.innerHTML=`
            <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:16px; padding:28px 20px; text-align:center;">
                <i class="fas fa-clipboard-list" style="font-size:2.2rem; color:var(--accent-gold); opacity:0.8; margin-bottom:12px; display:inline-block;"></i>
                <h4 style="margin:0 0 6px 0; font-weight:800; color:var(--text-dark);">لم تقم بإجراء أي امتحانات بعد</h4>
                <p style="margin:0 0 16px 0; font-size:0.88rem; opacity:0.75; color:var(--text-dark);">يمكنك البدء في خوض الامتحانات التفاعلية لقياس فهمك للدروس فوراً.</p>
                <a href="exams" style="display:inline-flex; align-items:center; gap:8px; padding:8px 20px; border-radius:999px; background:var(--accent-gold); color:#000; font-weight:800; text-decoration:none; font-size:0.88rem; margin:auto;">
                    <i class="fas fa-pen-to-square"></i> تصفح الامتحانات المتاحة
                </a>
            </div>
        `;return}const n=[...t].reverse().slice(0,3);e.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
            ${n.map(o=>{const a=Number(o.percentage||0);let r="rgba(34, 197, 94, 0.15)",s="#22c55e",l="ممتاز 🌟";a<50?(r="rgba(239, 68, 68, 0.15)",s="#ef4444",l="بحاجة لمراجعة ⚠️"):a<65?(r="rgba(249, 115, 22, 0.15)",s="#f97316",l="مقبول"):a<85&&(r="rgba(234, 179, 8, 0.15)",s="#eab308",l="جيد جداً 👍");const c=o.submittedAt?new Date(o.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",year:"numeric"}):"مؤخراً";return`
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${o.subject||"مادة دراسية"}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${c}
                                </span>
                            </div>
                            <h4 style="margin:0 0 6px 0; font-size:1rem; font-weight:800; color:var(--text-dark); line-height:1.4;">
                                ${o.examTitle||"امتحان إلكتروني"}
                            </h4>
                            <p style="margin:0; font-size:0.82rem; opacity:0.75; color:var(--text-dark);">
                                المعلم: ${o.teacherName||"معلم المادة"}
                            </p>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:12px; margin-top:2px;">
                            <div>
                                <span style="font-size:0.78rem; opacity:0.7; color:var(--text-dark); display:block;">الدرجة المستحقة:</span>
                                <b style="font-size:1.1rem; color:var(--text-dark); font-family:inherit;">${o.score} <span style="font-size:0.82rem; opacity:0.6;">من ${o.totalMarks}</span></b>
                            </div>
                            <div style="text-align:left;">
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${r}; color:${s};">
                                    ${a}% · ${l}
                                </span>
                            </div>
                        </div>
                    </div>
                `}).join("")}
        </div>
    `},window.filterStudentResults=function(){const t=document.getElementById("resSub").value,e=document.getElementById("resTeach").value,n=document.getElementById("student-results-tbody"),o=document.getElementById("student-results-table-wrapper"),a=document.getElementById("student-results-empty");if(!n)return;let r=[..._studentExamResults];if(t&&(r=r.filter(s=>s.subject===t)),e&&(r=r.filter(s=>s.teacherName===e)),r.length===0){o&&(o.style.display="none"),a&&(a.style.display="block",a.querySelector("p").textContent="لا توجد نتائج مطابقة للمادة أو المدرس المختارين");return}o&&(o.style.display="block"),a&&(a.style.display="none"),n.innerHTML=r.map(s=>{const l=s.isGraded?"تم التصحيح ✓":"⏳ قيد مراجعة المقالي",c=s.isGraded?"var(--primary-green)":"#dda852";return`

            <tr>

                <td style="font-weight:700; color:var(--text-dark);">${s.examTitle}</td>

                <td>${s.subject||"â€”"}</td>

                <td>${s.teacherName||"â€”"}</td>

                <td style="font-weight:700;">${s.score} / ${s.totalMarks}</td>

                <td>

                    <span style="color:${s.percentage>=50?"var(--primary-green)":"#ff6b6b"}; font-weight:800;">

                        ${s.percentage}%

                    </span>

                </td>

                <td style="color:${c}; font-weight:700;">${l}</td>

                <td>${new Date(s.submittedAt).toLocaleDateString("ar-EG")}</td>

            </tr>

        `}).join("")};async function renderFollowedTeachers(){const t=document.getElementById("tab-teachers");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser"));if(!e||!e.followedTeachers||e.followedTeachers.length===0){t.innerHTML=`

            <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}try{const a=(await(await fetch(`${API_URL}/api/teachers`)).json()).filter(s=>e.followedTeachers.includes(s._id));if(a.length===0){t.innerHTML=`

                <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}let r='<div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>';r+='<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">',a.forEach(s=>{r+=`

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${s.imagePath||"imges/1.png"}" alt="${s.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${s.name}</h3>

                    <p class="teacher-subject">${s.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${s._id}')" style="margin-top: 10px; width: 100%;">تصفح البروفايل</button>

                </div>`}),r+="</div>",t.innerHTML=r}catch(n){console.error(n)}}async function renderSubscribedVideos(){const t=document.getElementById("tab-my-courses"),e=document.getElementById("student-learning-library")||t;if(!e)return;const n=a=>{e.innerHTML=`<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(a)}</p></div>`};let o;try{o=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{o=null}if(!o?._id){n("سجّل الدخول لعرض مكتبتك التعليمية.");return}n("جاري تحميل الكورسات والمحاضرات...");try{const[a,r,s]=await Promise.all([fetch(`${API_URL}/api/users/${encodeURIComponent(o._id)}`,{credentials:"same-origin",cache:"no-store"}),fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),fetch(`${API_URL}/api/courses`,{credentials:"same-origin"})]),[l,c,d]=await Promise.all([a.ok?a.json():null,r.ok?r.json():[],s.ok?s.json():[]]);if(l?.success&&l.user){o=Object.assign({},o,l.user),localStorage.setItem("currentUser",JSON.stringify(o));const m=document.getElementById("u-content-points");m&&(m.textContent=`${Math.max(0,Number(o.contentPoints)||0)} نقطة`)}const i=new Set((o.subscribedCourses||[]).map(m=>String(typeof m=="string"?m:m.courseId||m._id||"")).filter(Boolean)),u=new Set((o.subscribedVideos||[]).map(m=>String(typeof m=="string"?m:m.videoId?._id||m.videoId||m._id||"")).filter(Boolean)),f=new Set((o.watchedVideos||[]).map(m=>String(typeof m=="string"?m:m.videoId?._id||m.videoId||"")).filter(Boolean)),p=Array.isArray(d)?d:[],g=Array.isArray(c)?c:[];window._allVideos=g;const h=p.filter(m=>i.has(String(m._id))),y=g.filter(m=>u.has(String(m._id))||f.has(String(m._id))),b=`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;margin-bottom:18px;border:1px solid var(--p-border);border-radius:14px;background:var(--p-bg);">
            <strong><i class="fas fa-wallet" aria-hidden="true"></i> رصيد فتح المحتوى: ${Math.max(0,Number(o.contentPoints)||0)} نقطة</strong>
            <small style="opacity:.75">منفصل عن نقاط Play & Study</small>
        </div>`,w=h.map(m=>{const S=resolveImg(m.imagePath)||"imges/st.jpg";return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(S)}" class="course-thumb" alt="${escapeCardHtml(m.title||"كورس")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">كورس مشترك فيه</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(m.title||"كورس")}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(m.teacherName||(m.providerType==="company"?"محتوى شركة":"كورس تعليمي"))}</p>
                    <a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(m._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>
                </div>
            </article>`}).join(""),x=y.map(m=>{const S=resolveImg(m.imagePath)||"imges/st.jpg",I=f.has(String(m._id));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(S)}" class="course-thumb" alt="${escapeCardHtml(m.title||"محاضرة")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">${I?"تمت مشاهدتها":"مفعّلة في حسابك"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(m.title||"محاضرة")}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(m._id)}')" style="width:100%;margin-top:12px">مشاهدة المحاضرة</button>
                </div>
            </article>`}).join(""),v=w+x;e.innerHTML=`${b}${v?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${v}</div>`:'<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`}catch(a){console.error("Failed to load student course library:",a),n("تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى.")}}function handleGenerateCodes(t){t.preventDefault();const e=t.target,n=e.querySelector("select").value,o=parseInt(e.querySelector('input[name="count"]').value),a=parseInt(e.querySelector('input[name="price"]').value);if(!n){alert("❌ يرجى اختيار فيديو");return}const r=videos.find(l=>l._id===n),s=r?r.title:"فيديو";fetch(`${API_URL}/api/codes/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:n,videoTitle:s,count:o,value:a})}).then(l=>l.json()).then(l=>{l.success?(alert("✅ تم توليد "+l.codes.length+" أكواد بنجاح!"),e.reset(),loadDataFromDB().then(()=>{displayCodes(),exportCodes(n)})):alert("✅ تم توليد "+l.codes.length+" أكواد بنجاح!")}).catch(l=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(l)})}function toggleCode(t){const e=codes.find(n=>n._id===t);e&&fetch(`${API_URL}/api/codes/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({used:!e.used})}).then(n=>n.json()).then(n=>{n.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+n.message)}).catch(n=>console.error(n))}function deleteCode(t){confirm("هل أنت متأكد من حذف هذا الكود؟")&&fetch(`${API_URL}/api/codes/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+e.message)}).catch(e=>console.error(e))}function clearAllCodes(){confirm("هل أنت متأكد من مسح جميع الأكواد؟")&&fetch(`${API_URL}/api/codes`,{method:"DELETE"}).then(t=>t.json()).then(t=>{t.success&&loadDataFromDB().then(()=>{displayCodes(),alert("✅ تم مسح جميع الأكواد")})}).catch(t=>console.error(t))}function displayCodes(){const t=document.getElementById("codes-list");if(!t)return;t.innerHTML='<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';const e=codes.filter(o=>o.used||o.views>0),n=codes.filter(o=>!(o.used||o.views>0));e.length>0&&(t.innerHTML+="<h4>الأكواد المفعلة</h4>",e.forEach(o=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${o.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${o.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>المشاهدات:</label>

                    <input type="text" value="${o.views}/1" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${o.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${o._id}')">إلغاء التفعيل</button>

                    <button onclick="deleteCode('${o._id}')">حذف</button>

                </div>

            </div>`})),n.length>0&&(t.innerHTML+="<h4>الأكواد غير المفعلة</h4>",n.forEach(o=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>الكود:</label>

                    <input type="text" value="${o.code}" readonly>

                </div>

                <div class="code-field">

                    <label>القيمة:</label>

                    <input type="text" value="${o.value} جنيه" readonly>

                </div>

                <div class="code-field">

                    <label>الفيديو:</label>

                    <input type="text" value="${o.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>الإجراءات:</label>

                    <button onclick="toggleCode('${o._id}')">تفعيل</button>

                    <button onclick="deleteCode('${o._id}')">حذف</button>

                </div>

            </div>`})),e.length===0&&n.length===0&&(t.innerHTML+="<p>لا توجد أكواد.</p>")}function exportCodes(t){const e=codes.filter(r=>r.videoId===t);if(!e||e.length===0){alert("لا توجد أكواد لهذا الفيديو لتصديرها.");return}let n="data:text/csv;charset=utf-8,\uFEFF";n+=`الكود,القيمة,الفيديو,الحالة,المشاهدات
`,e.forEach(r=>{const s=r.used?"مستعمل":"غير مستعمل";n+=`${r.code},${r.value},"${r.videoTitle}",${s},${r.views}/1
`});const o=encodeURI(n),a=document.createElement("a");a.setAttribute("href",o),a.setAttribute("download",`codes_${Date.now()}.csv`),document.body.appendChild(a),a.click(),document.body.removeChild(a)}function setPrice(t){const e=videos.find(n=>n._id===t);if(e){const n=document.getElementById("code-price");n&&(n.value=e.price)}}function populateVideoSelect(){const t=document.querySelector("#generate-codes select");t&&(t.innerHTML='<option value="">-- اختر فيديو --</option>',videos.forEach(e=>{t.innerHTML+=`<option value="${e._id}">${e.title}</option>`}))}function checkCenterCode(){const t=document.getElementById("centerCode"),e=document.getElementById("codePreview");if(!t||!e)return;const n=t.value.trim().toUpperCase();if(!n){alert("❌ يرجى إدخال الكود");return}const o=JSON.parse(localStorage.getItem("currentUser"));if(!o){alert("❌ يجب تسجيل الدخول أولاً"),window.location.href="login",window.location.href="login";return}fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:n,videoId:null,studentId:o._id})}).then(a=>a.json()).then(a=>{if(a.success){const r=a.code;e.style.display="block",e.innerHTML=`

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">✅ كود صحيح!</h4>

                    <p><strong>الفيديو:</strong> ${r.videoTitle||"â€”"}</p>

                    <p><strong>المشاهدات المتبقية:</strong> ${1-(r.views||0)} / 1</p>

                    <p><strong>القيمة:</strong> ${r.value||0} ج.م</p>

                    <button onclick="window.location.href = 'watch?videoId=${r.videoId}&code=${r.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        مشاهدة الفيديو الآن

                    </button>

                </div>`}else e.style.display="block",e.innerHTML=`<p style="color:red; padding:16px;">âŒ ${a.message||"كود غير صحيح"}</p>`}).catch(()=>{e.style.display="block",e.innerHTML='<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>'})}function showWelcomeNotification(t){if(!document.getElementById("welcomeToastStyles")){const n=document.createElement("style");n.id="welcomeToastStyles",n.textContent=`

            @keyframes slideInLeft {

                from { transform: translateX(-120%); opacity: 0; }

                to { transform: translateX(0); opacity: 1; }

            }

            @keyframes fadeOutToast {

                from { opacity: 1; transform: translateX(0); }

                to { opacity: 0; transform: translateX(-40px); }

            }

            .welcome-notification-toast {

                position: fixed;

                bottom: 24px;

                left: 24px;

                background: #13201c;

                border: 2px solid #dda852;

                border-radius: 16px;

                padding: 16px 22px;

                color: #f7f3e8;

                display: flex;

                align-items: center;

                gap: 14px;

                box-shadow: 0 10px 35px rgba(0,0,0,0.35);

                z-index: 10001;

                backdrop-filter: blur(10px);

                animation: slideInLeft 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;

                font-family: 'Cairo', sans-serif;

                direction: rtl;

                max-width: 360px;

            }

            .welcome-notification-toast.fade-out {

                animation: fadeOutToast 0.6s ease forwards;

            }

            .welcome-toast-icon {

                font-size: 1.8rem;

                animation: waveHand 1.5s ease infinite;

                transform-origin: 70% 70%;

            }

            @keyframes waveHand {

                0%, 100% { transform: rotate(0deg); }

                50% { transform: rotate(15deg); }

            }

            .welcome-toast-content h4 {

                margin: 0 0 4px;

                font-size: 1rem;

                font-weight: 800;

                color: #dda852;

            }

            .welcome-toast-content p {

                margin: 0;

                font-size: 0.82rem;

                color: rgba(247, 243, 232, 0.8);

                font-weight: 500;

            }

        `,document.head.appendChild(n)}const e=document.createElement("div");e.className="welcome-notification-toast",e.innerHTML=`

        <div class="welcome-toast-icon">👋</div>

        <div class="welcome-toast-content">

            <h4>أهلاً بك مجدداً، ${t}!</h4>

            <p>جاهز لمتابعة مسيرة التفوّق اليوم؟ نتمنى لك دراسة ممتعة وموفقة.</p>

        </div>

    `,document.body.appendChild(e),setTimeout(()=>{e.classList.add("fade-out"),setTimeout(()=>{e.remove()},600)},5500)}function showMobileDeviceSuggestion(){if(window.innerWidth>768||sessionStorage.getItem("dismissedMobileSuggestion")==="true")return;const t=document.createElement("div");if(t.id="mobileSuggestionBanner",t.style.cssText=`

        position: fixed;

        bottom: 85px;

        left: 5%;

        right: 5%;

        background: rgba(19, 32, 28, 0.96);

        border: 2px solid #dda852;

        border-radius: 16px;

        padding: 16px 20px;

        color: #f7f3e8;

        display: flex;

        align-items: center;

        justify-content: space-between;

        gap: 12px;

        box-shadow: 0 10px 30px rgba(0,0,0,0.35);

        z-index: 99999;

        backdrop-filter: blur(10px);

        direction: rtl;

        font-family: 'Cairo', sans-serif;

        animation: slideUpSuggestion 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.2) forwards;

    `,!document.getElementById("mobileSuggestionStyles")){const e=document.createElement("style");e.id="mobileSuggestionStyles",e.textContent="@keyframes slideUpSuggestion { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }",document.head.appendChild(e)}t.innerHTML=`

        <div style="display: flex; align-items: center; gap: 10px; flex: 1;">

            <span style="font-size: 1.5rem;">💻</span>

            <p style="margin: 0; font-size: 0.88rem; font-weight: 700; line-height: 1.5; text-align: right;">

                لتجربة تعليمية أفضل، يرجى فتح المنصة على لابتوب أو كمبيوتر أو ايباد (تابلت).

            </p>

        </div>

        <button onclick="dismissMobileSuggestion()" style="background: none; border: none; color: #dda852; font-size: 1.2rem; cursor: pointer; padding: 4px 8px; font-weight: bold; line-height: 1;">✖</button>

    `,document.body.appendChild(t),window.dismissMobileSuggestion=()=>{const e=document.getElementById("mobileSuggestionBanner");e&&(e.style.transition="all 0.3s ease",e.style.opacity="0",e.style.transform="translateY(20px)",setTimeout(()=>e.remove(),300)),sessionStorage.setItem("dismissedMobileSuggestion","true")},setTimeout(()=>{window.dismissMobileSuggestion?.()},2e3)}window.toggleUserMenu=()=>{const t=document.getElementById("userMenu");t&&t.classList.toggle("show")},window.toggleMobileMenu=()=>{const t=document.getElementById("mobileNavMenu");if(t){t.classList.toggle("active");const e=t.classList.contains("active"),n=document.querySelector(".hamburger-btn");n&&n.setAttribute("aria-expanded",String(e));const o=document.querySelector(".hamburger-btn i");o&&(o.className=e?"fas fa-times":"fas fa-bars")}};function updateMobileMenuAuth(){let t=null;try{t=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{localStorage.removeItem("currentUser")}const e=document.getElementById("mobileAuthGuest"),n=document.getElementById("mobileAuthUser");!e||!n||(t?(e.style.display="none",n.style.display="flex"):(e.style.display="flex",n.style.display="none"))}document.addEventListener("DOMContentLoaded",()=>{updateMobileMenuAuth(),document.querySelectorAll("#mobileNavMenu a, #mobileNavMenu button").forEach(t=>{t.addEventListener("click",()=>{const e=document.getElementById("mobileNavMenu"),n=document.querySelector(".hamburger-btn"),o=n?.querySelector("i");e&&e.classList.remove("active"),n&&n.setAttribute("aria-expanded","false"),o&&(o.className="fas fa-bars")})})});const platformTranslations={"الطلبة غير المفعلين":"Inactive Students","المبيعات الشهرية — آخر 6 أشهر":"Monthly Sales — Last 6 Months","نظرة عامة على المنصة":"Platform Overview","أكثر الطلبة تفاعلاً (بالمحاضرات)":"Most Interactive Students (Lectures)","أكثر الطلبة تفاعلاً":"Most Interactive Students","ملخص المبيعات":"Sales Summary","إجمالي المبيعات":"Total Sales","أكثر 3 سنوات دراسية تسجيلاً":"Top 3 Registered Grades","أكثر 10 محافظات تسجيلاً":"Top 10 Registered Governorates","الطلبة النشطون":"Active Students","آخر المحاضرات المضافة":"Recently Added Lectures","آخر المدرسين المضافين":"Recently Added Teachers","آخر الطلبة المسجلين":"Recently Registered Students","كل المعاملات":"All Transactions","عرض التفاصيل":"View Details",الحسابات:"Accounts","تقارير الماليّات":"Financial Reports","اشتروا اشتراكات":"Purchased Subscriptions","مسجلين فقط":"Registered Only",عملية:"Transactions",الباكدجات:"Packages",السناتر:"Centers","تاريخ الانشاء":"Creation Date","غير مفعل":"Inactive",مفعل:"Active","من تاريخ":"From Date","إلى تاريخ":"To Date","المبيعات والإحصائيات":"Sales & Analytics","المحاضرات المشاهدة":"Lectures Watched",الرئيسية:"Home",المعلمين:"Teachers","المواد الدراسية":"Subjects",الكورسات:"Courses",الامتحانات:"Exams","صفحة الادمن":"Admin Portal","تسجيل الدخول":"Log In","سجل الآن":"Sign Up",الطالب:"Student",البروفايل:"Profile","الملف الشخصي":"Profile","الرصيد:":"Balance:","تسجيل خروج":"Log Out","تبديل المظهر":"Theme","وضع النهار":"Light Mode","وضع الظلام":"Dark Mode","تبديل اللغة":"Switch Language","أسئلة شائعة":"Frequently Asked Questions","عندك سؤال؟":"Have a question?","إحنا جاوبنا عليه":"We have answers","جمعنالك أهم الأسئلة عن EDGE Academy عشان تلاقي المعلومة بسهولة.":"We gathered common questions about EDGE Academy so you can find answers easily.","إزاي أقدر أشترك في الكورسات؟":"How can I subscribe to courses?","افتح صفحة الكورس لمعرفة السعر والتفاصيل وطريقة الاشتراك والتفعيل المتاحة له.":"Open the course page to see its price, details, and available subscription and activation options.","المنصة بتغطي مراحل دراسية إيه؟":"Which grade levels does the platform cover?","تضم المنصة محتوى للصفوف الثلاثة الإعدادية والصفوف الثلاثة الثانوية، حسب الكورسات المتاحة لكل صف.":"The platform includes content for all three preparatory and secondary grades, depending on available courses.","هل هلاقي امتحانات لكل مادة؟":"Are there exams for every subject?","تظهر الامتحانات المتاحة في صفحة الامتحانات، وبتختلف حسب المرحلة والمادة الموجودة على المنصة.":"Available exams appear on the exams page and vary by grade and subject.","ينفع أعيد الامتحان أو أراجع إجاباتي؟":"Can I retake an exam or review my answers?","عدد المحاولات وإمكانية مراجعة الإجابات بيتحددوا في إعدادات كل امتحان، وهتلاقي التفاصيل قبل ما تبدأ.":"Attempts and answer review depend on each exam’s settings. You can check the details before starting.","هل في شهادات بعد إنهاء الكورسات أو الامتحانات؟":"Are certificates available after courses or exams?","لو المحتوى بيقدم شهادة، هتلاقي تفاصيلها موضحة في صفحة الكورس أو الامتحان.":"If a course or exam offers a certificate, its details will appear on that page.","مميزات المنصة":"Platform Features","ليه تختار":"Why choose","كل اللي تحتاجه عشان تتابع دراستك وتوصل لمحتواك بسهولة.":"Everything you need to follow your studies and reach your learning content easily.","نخبة المدرسين":"Top Teachers","تعرّف على المدرسين وتخصصاتهم وافتح صفحة كل مدرس لمحتواه.":"Explore teachers and their subjects, then open each teacher’s page to view their content.","كورسات منظمة":"Organized Courses","تصفح الكورسات والمحاضرات حسب المادة والصف الدراسي.":"Browse courses and lessons by subject and grade.","امتحانات ومراجعة":"Exams and Review","اعرف الامتحانات المتاحة وراجع نتيجتك من حسابك.":"Find available exams and review your results from your account.","وصول سهل":"Easy Access","استخدم المنصة من الموبايل أو الكمبيوتر وتابع دراستك من مكانك.":"Use the platform on your phone or computer and study from anywhere.","معاك خطوة بخطوة":"With you, step by step","صفحة المدرس":"Teacher Page","سجّل في الأكاديمية":"Register at the Academy","خليك من أوائل الطلاب الي يجربوا منظومة تعلم Sherbeni Academy - أذكى تجمع بين أفضل المدرسين، أدوات AI للمذاكرة، ألعاب تعليمية، دعم أكاديمي،":"Be among the first students to experience the Sherbeni Academy learning ecosystem — combining top teachers, AI study tools, educational games, academic support,","تقارير لأولياء الأمور":"parent reports","ومتابعة حقيقية للتقدم.":"and genuine progress tracking.","املأ بياناتك، وفريقنا هيتواصل معاك بكل تفاصيل التسجيل والخطوات القادمة عند فتح باب التسجيل المبكر.":"Fill in your details, and our team will contact you with all registration details and next steps once early registration opens.","أفضل المدرسين":"Top Teachers","نخبة من أقوى المدرسين في جميع المواد":"Elite teachers across all subjects","أدوات AI للمذاكرة":"AI Study Tools","مذاكرة أذكى وتنظيم الوقت بسهولة":"Smarter studying & effortless time management","ألعاب تعليمية":"Educational Games","تعلم ممتع من خلال ألعاب تفاعلية":"Fun learning through interactive games","دعم أكاديمي":"Academic Support","دعم ومتابعة مستمرة للطالب":"Continuous guidance and student care","متابعة الأداء":"Performance Tracking","تقارير دورية توضح مستوى التقدم":"Periodic reports detailing student growth","متابعة حقيقية للتقدم":"Real Progress Tracking","خطط تطوير شخصية لكل طالب":"Personalized development plans for each student","الخطوة الأولى":"Step 1","الخطوة الثانية":"Step 2","الخطوة الثالثة":"Step 3",شخصي:"Personal",أكاديمي:"Academic",السابق:"Back",التالي:"Next","إنشاء الحساب":"Create Account","إنشاء حساب جديد":"Create New Account","هل لديك حساب بالفعل؟":"Already have an account?","قم بتسجيل الدخول من هنا":"Log in here","الاسم الأول*":"First Name*","الاسم الثاني*":"Second Name*","الاسم الثالث*":"Third Name*","الاسم الأخير*":"Last Name*","الرقم القومي* (14 رقم)":"National ID* (14 digits)","تاريخ الميلاد*":"Date of Birth*","رقم الهاتف*":"Phone Number*","رقم هاتف ولي الأمر*":"Parent Phone Number*","المحافظة*":"Governorate*","الصف الدراسي*":"Grade*","الشعبة*":"Track*","اللغة الثانية*":"Second Language*","اسم المستخدم*":"Username*","كلمة المرور":"Password","كلمة المرور*":"Password*","تأكيد كلمة المرور*":"Confirm Password*","أولاً: أكمل بياناتك الشخصية":"First: complete your personal details","ثانياً: أكمل البيانات الدراسية الخاصة بك":"Second: complete your academic details","ثالثاً: أنشئ كلمة مرور قوية":"Third: create a strong password","اختر محافظتك":"Choose your governorate",القاهرة:"Cairo",الجيزة:"Giza",الإسكندرية:"Alexandria",الدقهلية:"Dakahlia",البحيرة:"Beheira",الشرقية:"Sharqia",القليوبية:"Qalyubia",الغربية:"Gharbia",المنوفية:"Monufia","كفر الشيخ":"Kafr El Sheikh",دمياط:"Damietta",بورسعيد:"Port Said",الإسماعيلية:"Ismailia",السويس:"Suez","شمال سيناء":"North Sinai","جنوب سيناء":"South Sinai",الفيوم:"Fayoum","بني سويف":"Beni Suef",المنيا:"Minya",أسيوط:"Asyut",سوهاج:"Sohag",قنا:"Qena",الأقصر:"Luxor",أسوان:"Aswan","البحر الأحمر":"Red Sea","الوادي الجديد":"New Valley",مطروح:"Matrouh","اختر الصف الدراسي":"Choose your grade","الصف الأول الإعدادي":"1st Prep","الصف الثاني الإعدادي":"2nd Prep","الصف الثالث الإعدادي":"3rd Prep","الصف الأول الثانوي":"1st Secondary","الصف الثاني الثانوي":"2nd Secondary","الصف الثالث الثانوي":"3rd Secondary","الأول الثانوي":"1st Secondary","الثاني الثانوي":"2nd Secondary","الثالث الثانوي":"3rd Secondary","اختر الشعبة":"Choose your track","علمي علوم":"Science","علمي رياضة":"Math",أدبي:"Literary","اختر اللغة الثانية":"Choose a second language",إنجليزي:"English",فرنسي:"French",إيطالي:"Italian",ألماني:"German","أهلاً تاني، جاهز للمذاكرة؟":"Welcome back, ready to study?","ادخل رقم هاتفك وكلمة المرور المسجل بهم من قبل.":"Enter your registered phone number and password.",تذكرني:"Remember me","نسيت كلمة المرور؟":"Forgot password?","ليس لديك حساب؟":"Don't have an account?","مرحباً بك مرة أخرى":"Welcome Back","ادخل بياناتك لتواصل رحلتك التعليمية مع EDGE Academy.":"Enter your details to continue learning with EDGE Academy.","محتوى متميز":"Premium Content","متابعة مستمرة":"Continuous Follow-up","لوحة المعلم":"Teacher Dashboard","نظرة عامة والنسب":"Overview & Rates","أماكن وسناتر الطلاب":"Student Centers & Locations","الحصص والفيديوهات":"Lessons & Videos","الامتحانات والنتائج":"Exams & Results","أسئلة واستفسارات الطلاب":"Student Inquiries","تسجيل الخروج":"Log Out",خروج:"Log Out","المادة الدراسية":"Subject","حساب المعلم":"Teacher Account",المعلم:"Teacher","مرحباً بك أستاذنا ✨":"Welcome, Teacher ✨","متابعة تفاعلية لحضور الطلاب والسناتر والامتحانات والمشاهدات":"Interactive tracking of student attendance, centers, exams, and views","معدل نشاط الطلاب":"Student Activity Rate","الطلاب الفعّالين (المتفاعلين)":"Active Students","إجمالي المسجلين:":"Total Enrolled:","مرات الحضور المسجلة بالسناتر":"Center Attendance Logs","نسبة الحضور التقديرية":"Estimated Attendance Rate","إجمالي نتائج واختبارات الطلاب":"Total Exam Results","متوسط درجات الطلاب":"Average Student Score","إجمالي مشاهدات الحصص والدروس":"Total Lesson Views","عدد الفيديوهات المرفوعة":"Uploaded Videos Count","مؤشر توزيع ونسب حضور الطلاب بالأماكن والسناتر":"Student Attendance & Center Breakdown","مخطط دائري يوضح نسبة الطلاب الحاضرين في كل سنتر ومحافظة بلون مميز":"A circular chart displaying attendance percentage per center and governorate with distinct colors","حسب السناتر":"By Centers","حسب المحافظات":"By Governorates","لوحة شرف الأوائل (المتفوقين دراسياً)":"Honor Board (Top Performers)","أعلى الطلاب الحاصلين على درجات متفوقة مع إمكانية التهنئة المباشرة":"Top scoring students with direct congratulations","إجمالي المسجلين بالحضور:":"Total Attendance Records:","اسم الطالب":"Student Name","السنتر / المقر":"Center / Venue",اليوم:"Day",الميعاد:"Time","الصف الدراسي":"Grade","وقت التسجيل":"Record Time","هاتف الطالب":"Student Phone","تواصل واتساب":"WhatsApp Chat","إجمالي الفيديوهات:":"Total Videos:",الامتحان:"Exam",المحافظة:"Governorate","النسبة المئوية":"Percentage",التقدير:"Rating",الهاتف:"Phone",مراسلة:"Chat","جميع الامتحانات":"All Exams","تصدير Excel":"Export Excel","الأسئلة الواردة:":"Received Questions:","رد عبر واتساب":"Reply via WhatsApp","طالب مسجل":"Enrolled Student","حاضر بالسناتر":"Attended at Centers","طالب مشاهد":"Student Viewer","طالب حاضر":"Attended Student","لا توجد بيانات":"No data available","لا توجد بيانات حضور مسجلة بالسناتر حالياً":"No attendance records logged in centers yet","لا يوجد طلاب مسجلين بعد":"No students enrolled yet","لا توجد تسجيلات حضور بعد":"No attendance logs yet",ممتاز:"Excellent","جيد جداً":"Very Good",جيد:"Good",مقبول:"Pass",راسب:"Fail","تهنئة واتساب":"WhatsApp Greeting","الرقم غير مسجل":"Number not registered",مؤخراً:"Recently","لا توجد نتائج مطابقة لبحثك.":"No results matching your search.","لا توجد أسئلة من الطلاب حالياً.":"No student inquiries currently.","لا توجد درجات امتحانات كافية بعد لإظهار لوحة الشرف.":"No exam grades yet to display the honor board.","لا توجد نتائج لتصديرها":"No results to export","المُعلمين المتميزين":"Outstanding Teachers","تعلم من أفضل الأساتذة المتخصصين لتصل لأعلى الدرجات":"Learn from the best specialist teachers to reach top grades","تصفح الجميع":"Browse All","الكورسات التعليمية المتاحة":"Available Educational Courses","عرض جميع الكورسات":"View All Courses","تواصل معنا: 01556448880":"Contact us: 01556448880","تابعنا على السوشيال ميديا":"Follow us on social media","🏠 الرئيسية":"🏠 Home","📚 المواد الدراسية":"📚 Subjects","🎥 الكورسات":"🎥 Courses","📝 الامتحانات":"📝 Exams","👤 البروفايل":"👤 Profile","🚪 تسجيل خروج":"🚪 Log Out","👑 صفحة الادمن":"👑 Admin Portal","💰 الرصيد:":"💰 Balance:","مكتبة الكورسات":"Courses Library","اختر كورسك وابدأ رحلة التعلم":"Choose your course and start your learning journey","فلتر المدرس:":"Teacher Filter:",الكل:"All","ابحث عن كورس...":"Search for a course...","لا توجد كورسات متاحة حالياً.":"No courses available currently.","لا توجد كورسات تطابق بحثك.":"No courses match your search.","ملف المستخدم":"User Profile","كارت الحضور (QR)":"Attendance Card (QR)","شحن كود سنتر":"Recharge Center Code",كورساتي:"My Courses",الفواتير:"Invoices",الاشتراكات:"Subscriptions","المعلومات الشخصية":"Personal Information","الاسم:":"Name:","الهاتف:":"Phone:","البريد:":"Email:","الصف الدراسي:":"Grade:","كارت الحضور الذكي (QR Code)":"Smart Attendance Card (QR Code)","باركود الطالب الرسمي":"Official Student Barcode","مخصص لحضور السنتر":"Dedicated for Center Attendance","كارت الطالب لتسجيل الحضور وتفعيل الحصص":"Student Card for Attendance & Lesson Activation","كود البريد:":"QR Code:","جاري توليد الرمز...":"Generating code...","تنزيل كارت QR (حفظ الصورة)":"Download QR Card (Save Image)","عرض مكبر للشاشة":"Full Screen View","إحصائيات التعلم":"Learning Statistics","فيديو تمت مشاهدته":"Video Watched","امتحان مكتمل":"Exam Completed","متوسط النتائج":"Average Results","المدرسين المتابعين":"Followed Teachers","لا تتابع أي مدرس حالياً.":"You are not following any teacher currently.","شحن كود السنتر":"Recharge Center Code","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code",تحقق:"Verify","مكتبة كورساتي":"My Courses Library","كل المواد":"All Subjects","كل المدرسين":"All Teachers","لا توجد كورسات مشتراة حالياً.":"No purchased courses currently.","سجل الفواتير":"Invoices Record",التاريخ:"Date",البيان:"Description",المبلغ:"Amount",الحالة:"Status","لا يوجد سجلات":"No records","الاشتراكات النشطة":"Active Subscriptions","لا يوجد اشتراكات شهرية حالياً.":"No monthly subscriptions currently.","📊 نتائج الاختبارات المنجزة":"📊 Completed Exam Results","كل المواد الدراسية":"All Subjects","كل المعلمين":"All Teachers","لا توجد نتائج امتحانات متطابقة مع التصفية الحالية":"No exam results match the current filter","اسم الامتحان":"Exam Name","الدرجة الكلية":"Total Score","حالة التصحيح":"Grading Status","تاريخ حل الامتحان":"Exam Date","طالب EDGE Academy":"EDGE Academy Student","جميع معلمي منصة EDGE Academy":"All EDGE Academy Teachers","جاري تحميل المعلمين...":"Loading teachers...","جاري تحميل المحاضرات المخصصة لمرحلتك...":"Loading lectures tailored to your level...","المحاضرات المتاحة لك مع هذا المعلم":"Available Lectures with this Teacher","لا يوجد معلمون مضافون حالياً.":"No teachers added currently.","تصفح الكورسات والبروفايل":"Browse Courses & Profile",متابعة:"Follow","متابعة المعلم":"Follow Teacher","إلغاء المتابعة":"Unfollow","جاري التحميل...":"Loading...","حدث خطأ في الاتصال بالخادم.":"Server connection error.",تأكيد:"Confirm",إلغاء:"Cancel",حفظ:"Save",تم:"Done",نعم:"Yes","المواد الدراسية ونخبة المعلمين":"Subjects & Top Teachers","اختر المادة لعرض المعلمين المتخصصين فيها، أو تصفح جميع المواد ومدرسيها مصنفين لكل مرحلة":"Select a subject to view its specialist teachers, or browse all subjects and their teachers sorted by level","المادة الدراسية:":"Subject:","جميع المواد":"All Subjects",لا:"No","جميع الحقوق محفوظة. تطوير":"All rights reserved. Developed by","جميع الحقوق محفوظة":"All rights reserved"," صفحة الادمن":" Admin Portal"},platformPlaceholders={"بحث باسم الطالب أو الهاتف...":"Search by student name or phone...","ابحث باسم الطالب أو السنتر...":"Search by student name or center...","ابحث باسم الفيديو أو الحصة...":"Search by lesson or video title...","ابحث باسم الطالب أو رقم الهاتف...":"Search by student name or phone...","ابحث في أسئلة الطلاب...":"Search student questions...","رقم الهاتف":"Phone number","كلمة السر":"Password","مثال: زياد":"Example: Zeyad","مثال: أشرف":"Example: Ashraf","ادخل رقم الهاتف":"Enter phone number","ادخل رقم هاتف ولي الأمر":"Enter parent phone number","ادخل الرقم القومي المكون من 14 رقم":"Enter 14-digit National ID","اختر محافظتك":"Choose your governorate","اختر الصف الدراسي":"Choose your grade","اختر الشعبة":"Choose your track","اختر اللغة الثانية":"Choose a second language","مثال: ziyad.ashraf":"Example: ziyad.ashraf","أدخل كلمة المرور قوية":"Enter a strong password","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code","ابحث عن كورس...":"Search for a course...","أعد إدخال كلمة المرور":"Re-enter your password"},GLOBE_SVG_ICON='<svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';function setPlatformLanguage(t){const e=t==="en";localStorage.setItem("platformLanguage",e?"en":"ar"),document.documentElement.lang=e?"en":"ar",document.documentElement.dir=e?"ltr":"rtl",document.documentElement.setAttribute("dir",e?"ltr":"rtl"),document.body?.classList.toggle("lang-en",e),document.title.includes("حساب جديد")||document.title.includes("New Account")?document.title=e?"New Account | EDGE Academy":"حساب جديد | EDGE Academy":(document.title.includes("تسجيل الدخول")||document.title.includes("Log In"))&&(document.title=e?"Log In | EDGE Academy":"تسجيل الدخول | EDGE Academy");const n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(r){return r.parentElement?.closest("script, style, select, pre, code")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),o=[];for(;n.nextNode();)o.push(n.currentNode);o.forEach(r=>{Object.prototype.hasOwnProperty.call(r,"__arabicText")||(r.__arabicText=r.nodeValue);const s=r.__arabicText,l=s.trim();if(!e){r.nodeValue=s;return}let c=platformTranslations[l];if(c){r.nodeValue=s.replace(l,c);return}const d=l.match(/^((?:[^\u0600-\u06FF])*)([\u0600-\u06FF][\s\S]*)$/u);if(d){const i=d[1],u=d[2].trim(),f=platformTranslations[u];f&&(r.nodeValue=s.replace(l,i+f))}}),document.querySelectorAll("select option").forEach(r=>{r.dataset.arText||(r.dataset.arText=r.textContent);const s=r.dataset.arText.trim();r.textContent=e&&platformTranslations[s]||r.dataset.arText}),document.querySelectorAll("[placeholder]").forEach(r=>{r.dataset.arPlaceholder||(r.dataset.arPlaceholder=r.getAttribute("placeholder")||"");const s=r.dataset.arPlaceholder.trim();r.placeholder=e&&(platformPlaceholders[s]||platformTranslations[s])||s}),document.querySelectorAll(".language-switcher").forEach(r=>{r.innerHTML=e?`<span>عربي</span>${GLOBE_SVG_ICON}`:`<span>EN</span>${GLOBE_SVG_ICON}`,r.setAttribute("aria-label",e?"تبديل إلى العربية":"Switch to English"),r.title=r.getAttribute("aria-label")});const a=document.getElementById("register-step-title");if(a&&typeof currentStep<"u"){const r=e?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];a.textContent=r[currentStep-1]||(e?"Create Account":"إنشاء الحساب")}window.dispatchEvent(new CustomEvent("platformLanguageChanged",{detail:{language:e?"en":"ar",dir:e?"ltr":"rtl"}}))}function initLanguageSwitcher(){const t=document.querySelector("header .header-right"),e=document.querySelector("header .header-brand"),n=document.querySelector(".platform-header-inner")||document.querySelector(".watch-topbar-actions")||document.querySelector(".masar-nav-actions")||document.querySelector("header .header-left");let o=document.querySelector(".language-switcher");if(!o)o=document.createElement("button"),o.type="button",o.className="language-switcher",o.setAttribute("aria-label","تبديل اللغة"),o.title="Switch Language",t?t.appendChild(o):e?e.insertAdjacentElement("afterend",o):n&&n.insertBefore(o,n.querySelector(".theme-capsule")||n.firstChild);else{const a=o.parentElement;a&&a.classList.contains("header-left")&&(t?t.appendChild(o):e&&e.insertAdjacentElement("afterend",o))}document.querySelectorAll(".language-switcher").forEach(a=>{a.dataset.langBound||(a.dataset.langBound="true",a.addEventListener("click",r=>{r.preventDefault();const s=localStorage.getItem("platformLanguage")||"ar";setPlatformLanguage(s==="en"?"ar":"en")}))}),setPlatformLanguage(localStorage.getItem("platformLanguage")||"ar")}window.addEventListener("keydown",t=>{if(t.key!=="Escape")return;const e=document.getElementById("mobileNavMenu"),n=document.querySelector(".hamburger-btn"),o=n?.querySelector("i");e&&e.classList.remove("active"),n&&n.setAttribute("aria-expanded","false"),o&&(o.className="fas fa-bars")}),window.addEventListener("click",t=>{if(!t.target.closest("#userDropdownArea")){const e=document.getElementById("userMenu");e&&e.classList.remove("show")}if(!t.target.closest(".hamburger-btn")&&!t.target.closest("#mobileNavMenu")){const e=document.getElementById("mobileNavMenu");if(e){e.classList.remove("active");const n=document.querySelector(".hamburger-btn");n&&n.setAttribute("aria-expanded","false");const o=document.querySelector(".hamburger-btn i");o&&(o.className="fas fa-bars")}}});
