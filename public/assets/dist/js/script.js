(function(){if(document.querySelector("script[data-edge-site-appearance]"))return;const e=document.createElement("script"),n=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;e.src=`${n}/site-appearance.js?v=20261207-v6`,e.async=!0,e.dataset.edgeSiteAppearance="true",(document.head||document.documentElement).appendChild(e)})(),(function(){const e=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;let n=null,o=0,a=Date.now(),r=null;const s=120*1e3,l=()=>/\/(watch|exams|admin|teacher-dashboard|assistant-dashboard)(?:\.html)?$/i.test(window.location.pathname),d=()=>{const c=document.activeElement;return!!(c&&/^(INPUT|TEXTAREA|SELECT)$/.test(c.tagName))};async function i(){const c=Date.now();r||c-o<s||(o=c,r=(async()=>{try{c-a>=s&&window.EdgeSiteAppearance?.refresh&&(a=c,window.EdgeSiteAppearance.refresh().catch(()=>{}));const f=await fetch(`${e}/api/app-version`,{cache:"no-store"});if(!f.ok)return;const u=await f.json();if(!u?.version)return;if(!n){n=u.version;return}u.version!==n&&!l()&&!d()&&window.location.reload()}catch{}finally{r=null}})(),await r)}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&i()}),window.addEventListener("focus",i),window.addEventListener("load",()=>{setTimeout(i,1200)}),setInterval(()=>{document.visibilityState==="visible"&&i()},s)})(),localStorage.removeItem("apiUrl");const API_URL=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");function resolveImg(t){return t?t.startsWith("http")?t.includes("res.cloudinary.com/")&&t.includes("/image/upload/")&&!t.includes("f_auto")?t.replace("/image/upload/","/image/upload/f_auto,q_auto/"):t:t.startsWith("/uploads/")?API_URL+t:t:""}function escapeCardHtml(t){return String(t??"").replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e])}function formatGradeLabel(t){const e=String(t||"").trim(),n=e.replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").toLowerCase(),o={الاول:"1",الثاني:"2",الثالث:"3",first:"1",second:"2",third:"3"},a=n.match(/[١1]/)?.[0]?"1":n.match(/[٢2]/)?.[0]?"2":n.match(/[٣3]/)?.[0]?"3":Object.entries(o).find(([r])=>n.includes(r))?.[1];return a&&(n.includes("اعداد")||n.includes("prep"))?`${a}ع`:a&&(n.includes("ثانو")||n.includes("secondary"))?`${a}ث`:e}function formatCardDate(t){if(!t)return"";const e=new Date(t);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}function cardGradesMarkup(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?e.slice(0,3).map(n=>`<span class="course-grade-pill"><i class="fas fa-graduation-cap"></i> ${escapeCardHtml(formatGradeLabel(n))}</span>`).join(""):'<span class="course-grade-pill is-all"><i class="fas fa-graduation-cap"></i> كل المراحل</span>'}function cardAudienceMarkup(t){if(t?.audienceType==="university")return`<span class="course-grade-pill"><i class="fas fa-university"></i> ${escapeCardHtml(t.university||"محتوى جامعي")}</span>`;if(t?.audienceType==="professional"){const e=[t.organization,t.specialty,t.university].filter(Boolean);return`<span class="course-grade-pill"><i class="fas fa-briefcase"></i> ${escapeCardHtml(e.join(" · ")||"تدريب مهني")}</span>`}return cardGradesMarkup(t?.grades)}function getStudentGrade(t){return t?.role!=="student"||t.educationType==="university"||!t.grade?null:String(t.grade).trim()}function getStoredCurrentUser(){try{const t=localStorage.getItem("currentUser");if(!t)return null;const e=JSON.parse(t);return e&&typeof e=="object"?e:null}catch{return localStorage.removeItem("currentUser"),null}}function getCatalogueGrade(t){const e=getStudentGrade(t);return e||(t?null:String(localStorage.getItem("edge_guest_grade_filter")||"").trim()||null)}function isAudienceVisibleToUser(t,e){if(!e)return!0;const n=t?.providerType==="professor"?"university":t?.providerType==="company"?"professional":t?.audienceType||"school";return e?.role==="student"&&e.educationType==="university"&&n==="school"?!1:!["university","professional"].includes(n)||["admin","teacher","assistant"].includes(e.role)?!0:e.role!=="student"||e.educationType!=="university"?!1:t.university?String(t.university).trim().toLocaleLowerCase()===String(e.university||"").trim().toLocaleLowerCase():!0}function initGuestGradeFilters(t){const e=Array.from(document.querySelectorAll("[data-guest-grade-filter]"));if(!e.length)return;const n=!t,o=n&&localStorage.getItem("edge_guest_grade_filter")||"";e.forEach(a=>{a.hidden=!n;const r=a.querySelector("select");r&&(r.value=o)})}window.setGuestGradeFilter=function(t){JSON.parse(localStorage.getItem("currentUser")||"null")||(t?localStorage.setItem("edge_guest_grade_filter",t):localStorage.removeItem("edge_guest_grade_filter"),initGuestGradeFilters(null),renderTeachers(),renderSubjects(),renderVideos(),renderCoursesLibrary())};let videos=[];window._allVideos=videos;let courses=[];window._allCourses=courses;let codes=[],teachers=[],users=[],violations=[],currentHeroSlideIdx=0,heroSliderTimer=null;document.addEventListener("DOMContentLoaded",()=>{const t=getStoredCurrentUser();if(updateNavbarAuth(t),initGuestGradeFilters(t),loadDataFromDB(),loadHomeBanners(),t&&!localStorage.getItem("masar_device_id")){const n="dev_"+Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,15);localStorage.setItem("masar_device_id",n)}if(initTheme(),initLanguageSwitcher(),initArabicNameInputs(),initAuthCanvas(),t&&t._id&&(initHeartbeat(),initRealtimeSync(t)),t){const n="welcomeShown_"+(t._id||t.phone||"guest");sessionStorage.getItem(n)||(showWelcomeNotification(t.firstName||t.name||"طالب"),sessionStorage.setItem(n,"true"))}initMasarChatbot(t);const e=document.getElementById("registrationForm");if(e){showStep(1),initSearchableGovernorateSelect();const n=document.getElementById("schoolStageSelect");n&&onSchoolStageChange(n.value);const o=e.querySelector('input[name="educationType"]:checked')?.value||"school";onEducationTypeChange(o);const a=document.getElementById("gradeSelect");a&&(a.addEventListener("change",updateSectionVisibility),updateSectionVisibility())}document.getElementById("violations-list")&&loadViolationsFromDB(),document.querySelectorAll('.site-footer a[href="#"], .site-footer button.lang-btn, header button.lang-btn, .footer-nav a[href="#"]').forEach(n=>{n.addEventListener("click",o=>{o.preventDefault(),Swal.fire({title:"ميزة تجريبية",text:"هذه الميزة غير مفعلة حالياً في النسخة التجريبية لمنصة EDGE Academy وسيتم تفعيلها قريباً!",icon:"info",confirmButtonText:"حسناً",confirmButtonColor:"#65fc5f"})})}),showMobileDeviceSuggestion(),initSmartNavbar()});function initAuthCanvas(){const t=document.getElementById("authCanvas");if(!t)return;const e=t.getContext("2d");function n(){t.width=t.offsetWidth,t.height=t.offsetHeight}n(),window.addEventListener("resize",n);const o=[],a=80,r="rgba(217, 154, 38,",s="rgba(99, 179, 237,";class l{constructor(){this.reset(!0)}reset(g=!1){this.x=Math.random()*t.width,this.y=g?Math.random()*t.height:t.height+10,this.z=Math.random()*2+.5,this.size=(Math.random()*2.5+.5)*this.z,this.speedY=(Math.random()*.4+.15)*this.z,this.speedX=(Math.random()-.5)*.3*this.z,this.opacity=(Math.random()*.5+.2)*this.z,this.color=Math.random()>.5?r:s,this.twinkle=Math.random()*Math.PI*2,this.twinkleSpeed=Math.random()*.04+.01}update(){this.y-=this.speedY,this.x+=this.speedX,this.twinkle+=this.twinkleSpeed,this.currentOpacity=this.opacity*(.6+.4*Math.sin(this.twinkle)),(this.y<-10||this.x<-10||this.x>t.width+10)&&this.reset()}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2),e.fillStyle=`${this.color}${this.currentOpacity})`,e.fill()}}class d{constructor(g){this.isH=g,this.progress=Math.random(),this.speed=Math.random()*.003+.001,this.pos=Math.random()}update(){this.progress+=this.speed,this.progress>1&&(this.progress=0)}draw(){const g=t.width,h=t.height,b=g/2,v=h*.45,x=this.isH?h:g,S=this.pos;if(e.beginPath(),this.isH){const w=S*h,C=Math.abs(w-v)/h;e.moveTo(0,w),e.lineTo(g,w),e.strokeStyle=`rgba(217, 154, 38, ${.03+C*.05})`,e.lineWidth=.4+C*.4}else{const w=S*g,C=Math.abs(w-b)/g;e.moveTo(w,0),e.lineTo(b+(w-b)*.2,v),e.strokeStyle=`rgba(99, 179, 237, ${.03+C*.04})`,e.lineWidth=.3+C*.3}e.stroke()}}class i{constructor(){this.x=Math.random()*t.width,this.y=Math.random()*t.height,this.r=Math.random()*60+30,this.phase=Math.random()*Math.PI*2,this.speed=Math.random()*.005+.002,this.ax=(Math.random()-.5)*40,this.ay=(Math.random()-.5)*40}update(){this.phase+=this.speed}draw(){const g=this.x+Math.sin(this.phase)*this.ax,h=this.y+Math.cos(this.phase*.7)*this.ay,b=e.createRadialGradient(g-this.r*.3,h-this.r*.3,0,g,h,this.r);b.addColorStop(0,"rgba(217, 154, 38, 0.12)"),b.addColorStop(.5,"rgba(99, 179, 237, 0.05)"),b.addColorStop(1,"rgba(217, 154, 38, 0)"),e.beginPath(),e.arc(g,h,this.r,0,Math.PI*2),e.fillStyle=b,e.fill(),e.beginPath(),e.arc(g,h,this.r,0,Math.PI*2),e.strokeStyle="rgba(217, 154, 38, 0.12)",e.lineWidth=1,e.stroke()}}for(let m=0;m<a;m++)o.push(new l);const c=Array.from({length:12},()=>new d(!0)),f=Array.from({length:10},()=>new d(!1)),u=Array.from({length:4},()=>new i);function p(){e.clearRect(0,0,t.width,t.height),c.forEach(m=>{m.update(),m.draw()}),f.forEach(m=>{m.update(),m.draw()}),u.forEach(m=>{m.update(),m.draw()}),o.forEach(m=>{m.update(),m.draw()}),requestAnimationFrame(p)}p()}async function loadDataFromDB(){const t=c=>{try{const f=JSON.parse(localStorage.getItem(c)||"[]");return Array.isArray(f)?f:[]}catch{return[]}},e=(c,f,u)=>{if(c.status!=="fulfilled")return u;const p=c.value;return Array.isArray(p)?p:Array.isArray(p?.[f])?p[f]:Array.isArray(p?.data)?p.data:u},n=window.location.pathname.replace(/\/$/,"").toLowerCase(),o=/(?:^|\/)admin(?:\.html)?$/.test(n),a=!!(document.getElementById("latest-videos")||document.getElementById("coursesGrid")||document.getElementById("codes-list")||document.querySelector("#generate-codes select")||o),r=!!(document.getElementById("teachersGrid")||document.getElementById("subjectsWrapper")||document.getElementById("coursesGrid")||o),s=!!(document.getElementById("latest-videos")||document.getElementById("coursesGrid")),l=!!document.getElementById("codes-list"),d={};a&&(d.videos=fetchJsonWithTimeout(`${API_URL}/api/videos`)),r&&(d.teachers=fetchJsonWithTimeout(`${API_URL}/api/teachers`)),s&&(d.courses=fetchJsonWithTimeout(`${API_URL}/api/courses`)),l&&(d.codes=fetchJsonWithTimeout(`${API_URL}/api/codes`)),(await Promise.allSettled(Object.entries(d).map(async([c,f])=>{const u=await f;c==="videos"?(videos=e({status:"fulfilled",value:u},"videos",t("videos")),window._allVideos=videos,renderVideos(),renderCoursesLibrary(),document.getElementById("codes-list")&&populateVideoSelect()):c==="teachers"?(teachers=e({status:"fulfilled",value:u},"teachers",teachers),renderTeachers(),renderSubjects(),renderCoursesLibrary()):c==="courses"?(courses=e({status:"fulfilled",value:u},"courses",courses),window._allCourses=courses,renderVideos(),renderCoursesLibrary()):c==="codes"&&(codes=e({status:"fulfilled",value:u},"codes",t("codes")),displayCodes())}))).some(c=>c.status==="rejected")&&(console.warn("Some catalogue data could not be loaded; rendering available data."),document.getElementById("latest-videos")&&!courses.length&&!videos.length&&renderVideos(),document.getElementById("coursesGrid")&&!courses.length&&renderCoursesLibrary())}async function fetchJsonWithTimeout(t,e=15e3){const n=new AbortController,o=setTimeout(()=>n.abort(),e);try{const a=await fetch(t,{signal:n.signal,credentials:"same-origin"});if(!a.ok)throw new Error(`Request failed (${a.status}): ${t}`);return await a.json()}finally{clearTimeout(o)}}function initTheme(){const t=document.querySelectorAll(".theme-switcher");t.length>0&&(t.forEach(e=>{e.addEventListener("click",()=>{applyTheme(e.dataset.theme)})}),applyTheme(getInitialTheme()))}function applyTheme(t){document.body.classList.toggle("dark-mode",t==="dark"),localStorage.setItem("theme",t),document.querySelectorAll(".theme-switcher").forEach(n=>{n.classList.toggle("active",n.dataset.theme===t)})}function getInitialTheme(){const t=localStorage.getItem("theme");return t==="dark"||t==="light"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function updateNavbarAuth(t){const e=document.querySelector(".home-intro-cta");e&&(e.hidden=!!t);const n=document.getElementById("authActions"),o=document.getElementById("userDropdownArea"),a=document.getElementById("navUserName"),r=document.getElementById("userPoints"),s=document.getElementById("mobileAuthGuest"),l=document.getElementById("mobileAuthUser"),d=document.getElementById("mobileUserPoints"),i=document.getElementById("adminPortalNavBtn"),c=document.getElementById("adminMenuLink"),f=document.getElementById("mobileAdminLink"),u=document.getElementById("adminHeroBadge"),p=document.querySelector("header .header-left");let m=document.getElementById("navbarWalletLink");if(p&&!m){m=document.createElement("a"),m.id="navbarWalletLink",m.className="navbar-wallet-link",m.href="profile?tab=wallet",m.setAttribute("aria-label","رصيد المحفظة"),m.innerHTML='<i class="fas fa-wallet" aria-hidden="true"></i><span class="navbar-wallet-balance" id="navbarWalletBalance"></span>';const b=document.getElementById("userDropdownArea");p.insertBefore(m,b||p.firstChild)}const g=t&&(t.role==="admin"||t.phone==="01556448880"||t.phone==="01234567890"||t.isAdmin===!0),h=!!(t&&t.role==="student"&&!t.isTeacherAccount&&!t.teacherId);if(i&&(i.style.display=g?"inline-flex":"none"),c&&(c.style.display=g?"flex":"none"),f&&(f.style.display=g?"block":"none"),u&&(u.style.display=g?"block":"none"),t){if(n&&(n.style.display="none"),s&&(s.style.display="none"),l&&(l.style.display="flex"),o&&(o.style.display="block",a&&(a.textContent=t.firstName||t.name||(g?"مدير المنصة":"طالب")),r&&(r.textContent=t.balance!==void 0?t.balance:0)),m){m.style.display=h?"inline-flex":"none",m.href="profile?tab=wallet";const v=document.getElementById("navbarWalletBalance"),x=Number(t.balance||0).toLocaleString("ar-EG");v&&(v.textContent=x),m.setAttribute("aria-label",`رصيد المحفظة: ${x} جنيه`),document.querySelectorAll("#userMenu .balance-item").forEach(function(S){S.style.display="none"})}d&&(d.textContent=t.balance!==void 0?t.balance:0),(t.role==="teacher"||t.isTeacherAccount||t.teacherId)&&(document.querySelectorAll('a[href="profile"], a[href="/profile"], #userMenu a[href="profile"], #mobileAuthUser a[href="profile"], #mobileNavMenu a[href="profile"]').forEach(function(v){v.href="teacher-dashboard",v.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll('#mobileAuthUser a[href="profile"]').forEach(function(v){v.href="teacher-dashboard",v.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll("#userMenu .balance-item").forEach(function(v){v.style.display="none"}));const b=document.querySelector("#mobileAuthUser .mobile-wallet-link");if(h){const v=document.getElementById("mobileAuthUser");if(v&&!b){const x=document.createElement("a");x.className="mobile-nav-link mobile-wallet-link",x.href="profile?tab=wallet",x.innerHTML='<i class="fas fa-wallet" aria-hidden="true"></i> رصيد المحفظة';const S=v.querySelector('a[href="profile"], a[href="/profile"]');v.insertBefore(x,S||v.firstChild)}}else b&&b.remove()}else m&&(m.style.display="none"),document.querySelectorAll("#mobileAuthUser .mobile-wallet-link").forEach(function(b){b.remove()}),n&&(n.style.display="flex"),s&&(s.style.display="flex"),l&&(l.style.display="none"),o&&(o.style.display="none")}function initSmartNavbar(){const t=window.location.pathname.endsWith("index.html")||window.location.pathname==="/"||window.location.pathname.endsWith("/"),e=[{id:"teachersGrid",selector:'[href*="teachersGrid"]'},{id:"subjectsWrapper",selector:'[href*="subjectsWrapper"]'},{id:"latest-videos-section",selector:'[href*="latest-videos-section"]'}];if(document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach(n=>{n.addEventListener("click",function(o){const r=this.getAttribute("href").match(/#(.+)$/);if(!r)return;const s=r[1];if(t){o.preventDefault();const l=document.getElementById(s);if(l){const d=document.querySelector("header")?.offsetHeight||70,i=l.getBoundingClientRect().top+window.scrollY-d-20;window.scrollTo({top:i,behavior:"smooth"}),setNavActive(this)}}else o.preventDefault(),window.location.href="/"})}),t){const n=document.querySelectorAll(".nav-link-item, .mobile-nav-link"),o=new IntersectionObserver(a=>{a.forEach(r=>{if(r.isIntersecting){const s=r.target.id;n.forEach(l=>{(l.getAttribute("href")||"").includes(s)&&setNavActive(l)})}})},{rootMargin:"-30% 0px -60% 0px",threshold:0});e.forEach(a=>{const r=document.getElementById(a.id);r&&o.observe(r)}),window.addEventListener("scroll",()=>{window.scrollY<100&&n.forEach(a=>{const r=a.getAttribute("href")||"";(r==="index.html"||r==="/"||r==="./")&&setNavActive(a)})},{passive:!0})}}function setNavActive(t){const e=t.getAttribute("href")||"",n=t.classList.contains("nav-link-item"),o=t.classList.contains("mobile-nav-link");n&&document.querySelectorAll(".nav-link-item").forEach(r=>r.classList.remove("active")),o&&document.querySelectorAll(".mobile-nav-link").forEach(r=>r.classList.remove("active")),t.classList.add("active");const a=e.split("#")[1]||"";a&&document.querySelectorAll(`.nav-link-item[href*="${a}"], .mobile-nav-link[href*="${a}"]`).forEach(r=>{r.classList.add("active")})}function initHeartbeat(){const t=()=>{if(document.visibilityState!=="visible")return;const e=localStorage.getItem("masar_device_id")||"";fetch(`${API_URL}/api/users/ping`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deviceId:e})}).then(async n=>{n.status===403&&(alert("❌ تم إلغاء ربط هذا الجهاز أو تم تسجيل الدخول من جهاز آخر. سيتم تسجيل خروجك الآن."),localStorage.removeItem("currentUser"),window.location.href="login")}).catch(()=>{})};t(),setInterval(t,60*1e3)}function initRealtimeSync(t){if(t.role==="admin"||t.role==="teacher")return;let e=!1;const n=async()=>{if(!(document.visibilityState!=="visible"||e)){e=!0;try{const o=await fetch(`${API_URL}/api/users/${t._id}`);if(!o.ok)return;const a=await o.json();if(!a.success||!a.user)return;const r=a.user,s=JSON.parse(localStorage.getItem("currentUser"));if(!s)return;let l=!1;const d=h=>(h||[]).map(b=>String(typeof b=="string"?b:b.videoId?._id||b.videoId||b.courseId||b._id||"")).filter(Boolean).sort(),i=JSON.stringify(d(r.subscribedVideos)),c=JSON.stringify(d(s.subscribedVideos)),f=JSON.stringify(d(r.watchedVideos)),u=JSON.stringify(d(s.watchedVideos)),p=JSON.stringify(d(r.subscribedCourses)),m=JSON.stringify(d(s.subscribedCourses)),g=i!==c||f!==u||p!==m;if(g&&(l=!0),r.balance!==s.balance&&(l=!0),r.isBlocked!==s.isBlocked){if(r.isBlocked){localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="login";return}l=!0}if(l){const h=Object.assign({},s,r);localStorage.setItem("currentUser",JSON.stringify(h));const b=document.getElementById("userPoints"),v=document.getElementById("mobileUserPoints");if(b&&(b.textContent=r.balance!==void 0?r.balance:0),v&&(v.textContent=r.balance!==void 0?r.balance:0),g){const x=await fetch(`${API_URL}/api/videos`);x.ok&&(videos=await x.json()),renderVideos();const S=document.getElementById("student-learning-library"),w=document.getElementById("tab-my-courses");S&&w?.classList.contains("active")&&renderSubscribedVideos()}}}catch{}finally{e=!1}}};setTimeout(n,2e3),setInterval(n,60*1e3)}function showLoginFeedback(t,e="error"){const n=document.getElementById("loginFeedback");n&&(n.textContent=t,n.className=`login-feedback is-${e}`,n.hidden=!1)}function handleLogin(t){t.preventDefault();const e=document.getElementById("loginPhone").value.trim(),n=document.getElementById("loginPassword").value.trim();if(!e||!n)return showLoginFeedback("من فضلك اكتب رقم الهاتف وكلمة المرور أولاً."),!1;function o(){const s=navigator.userAgent;let l="جهاز غير معروف";s.match(/Android/i)?l="أندرويد":s.match(/iPhone|iPad|iPod/i)?l="آيفون/آيباد":s.match(/Windows/i)?l="ويندوز":s.match(/Macintosh/i)?l="ماك":s.match(/Linux/i)&&(l="لينكس");let d="متصفح غير معروف";return s.match(/Chrome|CriOS/i)?d="كروم":s.match(/Safari/i)&&!s.match(/Chrome/i)?d="سفاري":s.match(/Firefox/i)?d="فايرفوكس":s.match(/Edge/i)&&(d="إيدج"),`${l} (${d})`}const a=localStorage.getItem("masar_device_id")||"",r=o();return fetch(`${API_URL}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({phone:e,password:n,deviceId:a,deviceName:r})}).then(async s=>{const l=await s.json();if(!s.ok)throw new Error(l.message||"بيانات الدخول غير صحيحة");return l}).then(s=>{s.success?(s.deviceId&&localStorage.setItem("masar_device_id",s.deviceId),localStorage.setItem("currentUser",JSON.stringify(s.user)),s.user.role==="admin"?(showLoginFeedback("أهلاً بك يا مدير المنصة، جاري فتح لوحة التحكم...","success"),window.location.href="admin"):s.user.role==="teacher"||s.user.isTeacherAccount?window.location.href="teacher-dashboard":s.user.role==="assistant"||s.user.role==="teacher"?window.location.href="assistant-hub":(showLoginFeedback("تم تسجيل الدخول بنجاح، أهلاً بك!","success"),window.location.href="/")):showLoginFeedback(s.message||"بيانات الدخول غير صحيحة")}).catch(s=>{console.error("Login error:",s),showLoginFeedback(s.message||"تعذر الاتصال بالخادم، حاول مرة أخرى.")}),!1}function handleLogout(){fetch(`${API_URL}/api/logout`,{method:"POST",credentials:"same-origin"}).catch(()=>{}),localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="/"}function togglePasswordVisibility(t){const e=t.previousElementSibling,n=e.getAttribute("type")==="password";e.setAttribute("type",n?"text":"password"),t.textContent=n?"🙈":"👁️"}let currentStep=1;function showStep(t){const e=document.getElementById("registrationForm");if(!e)return;document.querySelectorAll(".form-step").forEach(f=>{f.classList.remove("active")}),e.querySelector(`.form-step[data-step="${t}"]`).classList.add("active"),document.querySelectorAll(".step").forEach(f=>{f.classList.toggle("active",parseInt(f.dataset.step)===t)});const n=localStorage.getItem("platformLanguage")==="en",o=Math.round(t/3*100),a=document.getElementById("register-progress-bar"),r=document.getElementById("register-progress-value"),s=document.getElementById("register-step-title"),l=n?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];a&&(a.style.width=`${o}%`),r&&(r.textContent=`${o}%`),s&&(s.textContent=l[t-1]||(n?"Create Account":"إنشاء الحساب"));const d=document.getElementById("prevBtn"),i=document.getElementById("nextBtn"),c=document.getElementById("submitBtn");d&&(d.style.display=t>1?"block":"none"),i&&(i.style.display=t<3?"block":"none"),c&&(c.style.display=t===3?"block":"none")}function nextStep(){validateStep(currentStep)&&(currentStep++,currentStep>3&&(currentStep=3),showStep(currentStep),window.scrollTo(0,0))}function previousStep(){currentStep--,currentStep<1&&(currentStep=1),showStep(currentStep),window.scrollTo(0,0)}function validateStep(t){const e=document.getElementById("registrationForm"),o=e.querySelector(`.form-step[data-step="${t}"]`).querySelectorAll("input[required], select[required]"),a=e.querySelector('input[name="educationType"]:checked'),r=a&&a.value==="university";if(t===1){if(!validateArabicNameFields(e))return!1;const s=e.querySelector('input[name="phone"]').value.trim(),l=(e.querySelector('input[name="parentPhone"]')?.value||"").trim(),d=/^01[0125]\d{8}$/;if(!d.test(s))return alert("❌ رقم الهاتف غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(r){if(l&&!d.test(l))return alert("❌ رقم هاتف ولي الأمر غير صحيح (أو اتركه فارغاً للطلاب الجامعيين)"),!1}else{if(!d.test(l))return alert("❌ رقم هاتف ولي الأمر غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(s===l)return alert("❌ رقم هاتف الطالب لا يمكن أن يكون متطابقاً مع رقم هاتف ولي الأمر"),!1}}if(t===2){if(!e.querySelector('select[name="governorate"]')?.value)return alert("❌ الرجاء اختيار المحافظة"),document.getElementById("governorateTrigger")?.focus(),document.getElementById("governorateDropdown")?.removeAttribute("hidden"),document.getElementById("governorateTrigger")?.setAttribute("aria-expanded","true"),!1;if(r){const l=e.querySelector('select[name="university"]')?.value,d=e.querySelector('input[name="otherUniversity"]')?.value.trim();if(!l)return alert("❌ الرجاء اختيار الجامعة"),!1;if(l==="أخرى"&&!d)return alert("❌ الرجاء كتابة اسم الجامعة"),e.querySelector('input[name="otherUniversity"]')?.focus(),!1}else{const l=e.querySelector('select[name="schoolStage"]');if(!l?.value)return alert("❌ الرجاء اختيار المرحلة الدراسية"),l?.focus(),!1;const d=e.querySelector('select[name="grade"]');if(!d||!d.value)return alert("❌ الرجاء اختيار الصف الدراسي"),!1}}for(let s of o)if(!(r&&s.name==="parentPhone")&&!(r&&s.closest("#schoolFieldsContainer"))&&!(!r&&s.closest("#universityFieldsContainer"))&&!(s.disabled||s.getClientRects().length===0)&&!s.value)return alert("❌ الرجاء ملء جميع الحقول المطلوبة"),!1;if(t===3){const s=e.querySelector('input[name="password"]').value,l=e.querySelector('input[name="confirmPassword"]').value;if(s!==l)return alert("❌ كلمة المرور وتأكيدها غير متطابقين"),!1;if(s.length<6)return alert("❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل"),!1}return!0}function validateArabicNameFields(t){const e=[...t.querySelectorAll("[data-arabic-name]")],n=/^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;for(const o of e){const a=o.value.trim().replace(/\s+/g," ");o.value=a;const r=a.split(" ").filter(Boolean),s=!!a&&n.test(a)&&(r.length===3||r.length===4)&&r.every(l=>l.length>=2);if(o.classList.toggle("input-language-error",!s&&!!a),o.setAttribute("aria-invalid",String(!s&&!!a)),!s)return alert("❌ اكتب الاسم الكامل بالعربية من ثلاث أو أربع كلمات، بدون أرقام أو حروف إنجليزية."),o.focus(),!1}return!0}function initArabicNameInputs(){document.querySelectorAll("[data-arabic-name]").forEach(t=>{t.addEventListener("input",()=>{const e=/[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(t.value),n=t.value.trim().split(/\s+/).filter(Boolean).length>4,o=e||n;t.classList.toggle("input-language-error",o),t.setAttribute("aria-invalid",String(o)),t.title=e?"اكتب الاسم باللغة العربية فقط":n?"اكتب الاسم الثلاثي أو الرباعي":""})})}function initSearchableGovernorateSelect(){const t=document.getElementById("governoratePicker"),e=document.getElementById("governorateSelect"),n=document.getElementById("governorateTrigger"),o=document.getElementById("governorateSelectedLabel"),a=document.getElementById("governorateDropdown"),r=document.getElementById("governorateSearch"),s=document.getElementById("governorateOptions");if(!t||!e||!n||!o||!a||!r||!s)return;const l=f=>String(f||"").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").toLocaleLowerCase("ar").trim(),d=[...e.options].filter(f=>f.value),i=f=>{const u=l(f),p=d.filter(m=>l(m.textContent).includes(u));if(s.replaceChildren(),!p.length){const m=document.createElement("div");m.className="search-select-empty",m.textContent="لا توجد محافظة بهذا الاسم",s.appendChild(m);return}p.forEach(m=>{const g=document.createElement("button");g.type="button",g.className="search-select-option",g.setAttribute("role","option"),g.setAttribute("aria-selected",String(e.value===m.value)),g.textContent=m.textContent,g.addEventListener("click",()=>{e.value=m.value,o.textContent=m.textContent,n.setAttribute("aria-label",m.textContent),e.dispatchEvent(new Event("change",{bubbles:!0})),c()}),s.appendChild(g)})},c=()=>{a.hidden=!0,n.setAttribute("aria-expanded","false")};n.addEventListener("click",()=>{const f=a.hidden;a.hidden=!f,n.setAttribute("aria-expanded",String(f)),f&&(r.value="",i(""))}),r.addEventListener("input",()=>i(r.value)),r.addEventListener("keydown",f=>{f.key==="Escape"&&(c(),n.focus()),f.key==="ArrowDown"&&s.querySelector(".search-select-option")?.focus()}),e.addEventListener("change",()=>{const f=d.find(u=>u.value===e.value);o.textContent=f?.textContent||"اختر محافظتك",n.setAttribute("aria-label",f?.textContent||"اختر المحافظة")}),document.addEventListener("click",f=>{t.contains(f.target)||c()}),i("")}function selectRegisterStage(t){document.querySelectorAll("#stageCardsGrid .stage-option-card").forEach(a=>{const r=a.dataset.stage===t;a.classList.toggle("active",r),a.setAttribute("aria-pressed",r?"true":"false")});const e=document.getElementById("eduRadioSchool"),n=document.getElementById("eduRadioUniversity"),o=document.getElementById("schoolStageSelect");if(t==="university"){n&&(n.checked=!0),o&&(o.value=""),onSchoolStageChange(""),onEducationTypeChange("university");return}e&&(e.checked=!0),onEducationTypeChange("school"),o&&(o.value=t),onSchoolStageChange(t)}window.selectRegisterStage=selectRegisterStage;function selectRegisterGrade(t){const e=document.getElementById("gradeSelect");e&&(e.value=t),document.querySelectorAll("#gradePillsGrid .grade-pill-btn").forEach(n=>{const o=n.dataset.grade===t;n.classList.toggle("active",o),n.setAttribute("aria-pressed",o?"true":"false")}),updateSectionVisibility()}window.selectRegisterGrade=selectRegisterGrade;function onSchoolStageChange(t){const e=document.getElementById("gradeSelect"),n=document.getElementById("schoolGradeRow"),o=document.getElementById("schoolStageSelect"),a=document.getElementById("gradePillsGrid");if(!e||!n||!o)return;const s={prep:["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي"],secondary:["الصف الأول الثانوي","الصف الثاني الثانوي","الصف الثالث الثانوي"]}[t]||[];e.replaceChildren(new Option("اختر الصف الدراسي","")),s.forEach(l=>e.add(new Option(l,l))),e.value="",e.disabled=!s.length,e.required=!1,n.style.display=s.length?"":"none",a&&(a.innerHTML=s.map(l=>`
            <button type="button" class="grade-pill-btn" data-grade="${escapeCardHtml(l)}" onclick="selectRegisterGrade('${escapeCardHtml(l)}')" aria-pressed="false">${escapeCardHtml(l)}</button>
        `).join("")),o.setAttribute("aria-invalid","false"),updateSectionVisibility()}function onEducationTypeChange(t){const e=t==="university",n=document.getElementById("eduCardSchool"),o=document.getElementById("eduCardUniversity"),a=document.getElementById("schoolFieldsContainer"),r=document.getElementById("universityFieldsContainer"),s=document.getElementById("gradeSelect"),l=document.getElementById("schoolStageSelect"),d=document.querySelector('#sectionGroup select[name="section"]'),i=document.querySelector('select[name="secondLanguage"]'),c=document.getElementById("parentPhoneInput"),f=document.getElementById("parentPhoneLabel"),u=document.getElementById("parentPhoneHelp");n&&o&&(n.classList.toggle("active",!e),o.classList.toggle("active",e)),a&&r&&(a.style.display=e?"none":"block",r.style.display=e?"block":"none");const p=!!document.getElementById("stageCardsGrid");l&&(l.required=!e&&!p),s&&(s.required=!e&&!p&&!!l?.value,s.disabled=e||!l?.value),d&&(d.required=!e),i&&(i.required=!e);const m=document.getElementById("universitySelect");if(m&&(m.required=e),e)updateOtherUniversityRow();else{const g=document.getElementById("otherUniversityInput");g&&(g.required=!1)}updateSectionVisibility(),c&&f&&(c.required=!e,f.textContent=e?"رقم هاتف ولي الأمر (اختياري للجامعيين)":"رقم هاتف ولي الأمر*",u&&(u.style.display=e?"block":"none"))}function updateOtherUniversityRow(){const t=document.getElementById("universitySelect")?.value,e=document.getElementById("otherUniversityRow"),n=document.getElementById("otherUniversityGroup"),o=document.getElementById("otherUniversityInput"),a=t==="أخرى";n&&(n.style.display=a?"block":"none"),o&&(o.required=a),e&&(e.style.display=a?"":"none")}function onUniversityChange(t){updateOtherUniversityRow(),t==="أخرى"&&document.getElementById("otherUniversityInput")?.focus()}function onApplicantTypeChange(t){const e=t==="teacher",n=t==="professor",o=t==="company";["chipProviderTeacher","chipProviderProfessor","chipProviderCompany"].forEach(b=>{const v=document.getElementById(b);v&&v.classList.remove("active")}),e&&document.getElementById("chipProviderTeacher")?.classList.add("active"),n&&document.getElementById("chipProviderProfessor")?.classList.add("active"),o&&document.getElementById("chipProviderCompany")?.classList.add("active");const a=document.getElementById("professorFieldsGroup"),r=document.getElementById("companyFieldsGroup"),s=document.getElementById("teacherSubjectGroup"),l=document.getElementById("customSpecialtyGroup"),d=document.getElementById("teacherGradeFieldset"),i=document.getElementById("higherGradeFieldset"),c=document.getElementById("applicantNameLabel"),f=document.getElementById("applicantNameHelp"),u=document.getElementById("applicantPhotoLabel"),p=document.getElementById("applicantPhotoHelp"),m=document.getElementById("customSpecialtyLabel"),g=document.getElementById("customSpecialtyInput"),h=document.getElementById("higherGradeLegend");a&&(a.style.display=n?"block":"none"),r&&(r.style.display=o?"block":"none"),s&&(s.style.display=e?"block":"none"),l&&(l.style.display=e?"none":"block"),d&&(d.style.display=e?"block":"none"),i&&(i.style.display=e?"none":"block"),e?(c&&(c.textContent="الاسم الرباعي *"),f&&(f.textContent="يمكن كتابة الاسم بالعربية أو الإنجليزية."),u&&(u.textContent="صورة شخصية واضحة *"),p&&(p.textContent="صورة حديثة وواضحة للوجه. تُرسل للإدارة فقط ولن تظهر تلقائياً.")):n?(c&&(c.textContent="الاسم الأكاديمي (ثلاثي أو رباعي) *"),f&&(f.textContent="الاسم الأكاديمي كما يظهر لطلاب الجامعة."),u&&(u.textContent="صورة شخصية أكاديمية *"),p&&(p.textContent="صورة رسمية لائقة لعضو هيئة التدريس."),m&&(m.textContent="المقرر الجامعي أو التخصص الأكاديمي *"),g&&(g.placeholder="مثال: هياكل بيانات وخوارزميات، تشريح وباثولوجي، فيزياء جوامد..."),h&&(h.textContent="الفرق الدراسية المستهدفة *")):o&&(c&&(c.textContent="اسم المسؤول / المفوض للشركة *"),f&&(f.textContent="اسم الشخص الممثل للشركة أو المركز التدريبي."),u&&(u.textContent="شعار الشركة أو المركز (Logo) *"),p&&(p.textContent="ارفع لوجو الشركة بجودة واضحة (PNG/JPG)."),m&&(m.textContent="مجال وتخصص الكورسات والتدريب *"),g&&(g.placeholder="مثال: تطوير البرمجيات والذكاء الاصطناعي، لغات وترجمة، إدارة أعمال..."),h&&(h.textContent="المستويات المستهدفة للكورسات *"))}function setRegistrationType(t,e){const n=t==="teacher",o=document.getElementById("registrationForm"),a=document.getElementById("teacherApplicationForm"),r=document.querySelector(".register-progress"),s=document.querySelector(".steps-indicator"),l=document.querySelector(".form-subtitle");!o||!a||(o.hidden=n,a.hidden=!n,r&&(r.hidden=n),s&&(s.hidden=n),l&&(l.textContent=n?"انضم كشريك تعليمي في المنصة":"إنشاء حساب جديد"),document.querySelectorAll(".registration-type").forEach(d=>{const i=d===e;d.classList.toggle("active",i),d.setAttribute("aria-selected",String(i))}))}function showRegistrationMessage(t,e="success"){return window.Swal?window.Swal.fire({icon:e,title:e==="success"?"تم بنجاح":"تعذر الإرسال",text:t,confirmButtonText:"حسنًا"}):(alert(t),Promise.resolve())}async function handleTeacherApplication(t){t.preventDefault();const e=t.currentTarget,n=e.querySelector('input[name="applicantType"]:checked'),o=n?n.value:"teacher",a=o==="teacher",r=o==="professor",s=o==="company",l=e.elements.fullName.value.trim().replace(/\s+/g," ");let d="",i="",c="",f="",u=[];a?(d=e.elements.subject?.value||"",u=Array.from(e.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(w=>w.value)):r?(c=e.elements.profTitle?.value||"دكتور",i=e.elements.profOrganization?.value.trim()||"",d=e.elements.customSpecialty?.value.trim()||"",u=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(w=>w.value),u.length||(u=["جميع الفرق الدراسية"])):s&&(c="شركة / أكاديمية",i=e.elements.companyName?.value.trim()||l,f=e.elements.companyWebsite?.value.trim()||"",d=e.elements.customSpecialty?.value.trim()||"",u=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(w=>w.value),u.length||(u=["مسارات مهنية","جميع المستويات"]));const p=e.elements.phone.value.trim(),m=e.elements.whatsapp.value.trim(),g=e.elements.email.value.trim().toLowerCase(),h=e.elements.photo.files[0],b=/^01[0125]\d{8}$/,v=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/,x=/^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u,S=e.querySelector('button[type="submit"]');if(!x.test(l))return showRegistrationMessage("اكتب الاسم بحروف عربية أو إنجليزية صحيحة.","error"),e.elements.fullName.focus(),!1;if(a&&l.split(" ").filter(Boolean).length<4)return showRegistrationMessage("اكتب الاسم الرباعي بحروف عربية أو إنجليزية فقط.","error"),e.elements.fullName.focus(),!1;if(r&&(!i||!d))return showRegistrationMessage("الرجاء كتابة اسم الجامعة والكلية والمقرر الجامعي.","error"),!1;if(s&&(!i||!d))return showRegistrationMessage("الرجاء كتابة اسم الشركة أو الأكاديمية ومجال الكورسات.","error"),!1;if(a&&(!d||!u.length))return showRegistrationMessage("اختر المادة الدراسية ومرحلة واحدة على الأقل.","error"),!1;if(!b.test(p)||!b.test(m))return showRegistrationMessage("أدخل رقم هاتف ورقم واتساب مصريين صحيحين.","error"),!1;if(!v.test(g))return showRegistrationMessage("اكتب بريداً إلكترونياً صحيحاً لاستلام بيانات الدخول.","error"),e.elements.email.focus(),!1;if(!h||!["image/jpeg","image/png","image/webp"].includes(h.type))return showRegistrationMessage("ارفع صورة أو شعار واضح بصيغة JPG أو PNG أو WEBP.","error"),!1;if(h.size>8*1024*1024)return showRegistrationMessage("حجم الصورة يجب ألا يتجاوز 8 ميجابايت.","error"),!1;try{S&&(S.disabled=!0,S.dataset.originalText=S.innerHTML,S.innerHTML='<i class="ti ti-loader-2"></i> جارٍ إرسال الطلب...');const w=new FormData;w.append("applicantType",o),w.append("fullName",l),w.append("subject",d),w.append("organization",i),w.append("title",c),w.append("website",f),u.forEach(y=>w.append("grades",y)),w.append("phone",p),w.append("whatsapp",m),w.append("email",g),w.append("photo",h);const C=await fetch(`${API_URL}/api/teacher-applications`,{method:"POST",body:w}),I=await C.json().catch(()=>({}));if(!C.ok||!I.success)throw new Error(I.message||"تعذر إرسال طلب الانضمام.");e.reset(),await showRegistrationMessage(I.message,"success"),setRegistrationType("student",document.querySelector(".registration-type"))}catch(w){showRegistrationMessage(w.message||"تعذر الاتصال بالخادم. حاول مرة أخرى.","error")}finally{S&&(S.disabled=!1,S.innerHTML=S.dataset.originalText||'<i class="ti ti-send"></i> إرسال طلب الانضمام')}return!1}function handleRegister(t){if(t.preventDefault(),!validateStep(1)||!validateStep(2)||!validateStep(3))return!1;const e=t.target,n=e.querySelector('input[name="educationType"]:checked'),o=n?n.value:"school",a=o==="university",r=e.querySelector('input[name="username"]').value,s=e.querySelector('input[name="password"]').value,l=e.querySelector('input[name="fullName"]').value.trim().replace(/\s+/g," "),d=l.split(" ").filter(Boolean),[i,c,f,u]=d.length===3?[d[0],"","",d.slice(1).join(" ")]:d,p=e.querySelector('input[name="birthDate"]').value,m=e.querySelector('input[name="phone"]').value,g=e.querySelector('input[name="parentPhone"]')?.value||"",h=e.querySelector('input[name="nationalId"]').value,b=e.querySelector('select[name="governorate"]').value;let v="",x="",S="",w="";a?(w=e.querySelector('select[name="university"]')?.value||"",w==="أخرى"&&(w=e.querySelector('input[name="otherUniversity"]')?.value.trim()||"أخرى"),v="طالب جامعي"):(v=e.querySelector('select[name="grade"]')?.value||"",x=e.querySelector('select[name="section"]')?.value||"",S=e.querySelector('select[name="secondLanguage"]')?.value||"");const C={username:r,fullName:l,firstName:i,secondName:c,thirdName:f,lastName:u,birthDate:p,phone:m,parentPhone:g,nationalId:h,governorate:b,grade:v,section:x,secondLanguage:S,password:s,educationType:o,university:w};return fetch(`${API_URL}/api/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)}).then(I=>I.json()).then(I=>{I.success?(alert("✅ تم إنشاء الحساب بنجاح!"),localStorage.setItem("currentUser",JSON.stringify(I.user)),window.location.href="/"):alert("❌ خطأ: "+I.message)}).catch(I=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(I)}),!1}function updateSectionVisibility(){const t=document.getElementById("gradeSelect"),e=document.getElementById("sectionGroup"),n=e?e.querySelector('select[name="section"]'):null;if(!t||!e||!n)return;const o=document.querySelector('select[name="secondLanguage"]'),a=document.getElementById("secondLanguageGroup");if(document.querySelector('input[name="educationType"]:checked')?.value==="university"){n.required=!1,o&&(o.required=!1);return}if(!t.value){e.style.display="none",n.required=!1,n.value="",a&&(a.style.display="none"),o&&(o.required=!1,o.value="");return}a&&(a.style.display=""),o&&(o.required=!0),["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي","الصف الأول الثانوي"].includes(t.value)?(e.style.display="none",n.required=!1,n.value=""):(e.style.display="block",n.required=!0)}document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("nationalId"),e=document.getElementById("birthDate");!t||!e||t.addEventListener("input",n=>{let o=n.target.value;if(o=o.replace(/[٠-٩]/g,a=>"٠١٢٣٤٥٦٧٨٩".indexOf(a)),o=o.replace(/\D/g,""),n.target.value=o,o.length===14){const a=o[0],r=o.substring(1,3),s=o.substring(3,5),l=o.substring(5,7);let d="";if(a==="2")d="19"+r;else if(a==="3")d="20"+r;else{alert("❌ رقم قومي غير صحيح (القرن يجب أن يبدأ بـ 2 أو 3)");return}e.value=`${d}-${s}-${l}`}else e.value=""})});function initMasarChatbot(t){if(document.getElementById("masarChatbotBtn"))return;const e=window.location.pathname.toLowerCase();if(!(document.body.classList.contains("home-page")||/^\/(?:index(?:\.html)?)?$/.test(e)))return;if(!document.getElementById("masarChatbotStyles")){const u=document.createElement("style");u.id="masarChatbotStyles",u.textContent=`
            /* ═══════════════════════════════════════════════
               🤖 روبوت EDGE — المساعد الذكي العائم
            ═══════════════════════════════════════════════ */
            .masar-chatbot-btn {
                position: fixed;
                bottom: 22px;
                left: 28px;
                right: auto;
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
                left: 28px;
                right: auto;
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
                    left: 18px;
                    right: auto;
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
        `,document.head.appendChild(u)}const o=document.createElement("div");o.className="masar-chatbot-btn",o.id="masarChatbotBtn",o.setAttribute("title","المساعد الذكي EDGE"),o.innerHTML=`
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
    `;const a=document.createElement("div");a.className="masar-chatbot-window",a.id="masarChatbotWindow";const r=t?t.firstName:"طالبنا العزيز",s=String(r).replace(/[<>]/g,"");window.masarChatHistory=[],a.innerHTML=`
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
                أهلاً بك يا <b>${s}</b> في منصة EDGE Academy! 🤖✨<br>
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
    `,document.body.appendChild(o),document.body.appendChild(a),o.addEventListener("click",u=>{u.stopPropagation();const p=a.classList.toggle("active"),m=document.getElementById("edgeRobotBubble");m&&(m.textContent=p?"إغلاق المساعد ✕":"مساعد EDGE الذكي 💬"),p&&setTimeout(()=>{const g=document.getElementById("chatbotInput");g&&g.focus()},100)});const l=document.getElementById("chatbotCloseBtn");l&&l.addEventListener("click",u=>{u.stopPropagation(),a.classList.remove("active");const p=document.getElementById("edgeRobotBubble");p&&(p.textContent="مساعد EDGE الذكي 💬")});const d=a.querySelector("#chatbotForm"),i=a.querySelector("#chatbotInput"),c=a.querySelector("#chatbotSendBtn");function f(u){if(u&&(u.preventDefault&&u.preventDefault(),u.stopPropagation&&u.stopPropagation()),!i)return;const p=String(i.value||"").trim();p&&(i.value="",sendBotMessage(p))}d&&d.addEventListener("submit",f),c&&c.addEventListener("click",f),i&&i.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),f(u))}),document.addEventListener("click",u=>{if(a.classList.contains("active")&&!a.contains(u.target)&&!o.contains(u.target)){a.classList.remove("active");const p=document.getElementById("edgeRobotBubble");p&&(p.textContent="مساعد EDGE الذكي 💬")}})}window.sendFaqRequest=function(t){typeof sendBotMessage=="function"&&sendBotMessage(t)},window.handleBotSendMessage=function(t){t&&t.preventDefault&&t.preventDefault();const e=document.getElementById("chatbotInput");if(!e)return;const n=String(e.value||"").trim();n&&(e.value="",sendBotMessage(n))};async function sendBotMessage(t){const e=document.getElementById("chatbotInput"),n=document.getElementById("chatbotSendBtn")||document.querySelector("#chatbotForm button");if(!t)return;appendChatMessage(t,"user"),window.masarChatHistory=[...window.masarChatHistory||[],{role:"user",content:t}].slice(-10);const o=appendChatMessage("روبوت EDGE يفكر... 🤖","bot typing"),a=String(t).trim().toLowerCase();if(/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(a)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد!","bot")},200);return}if(/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(a)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("العفو يا بطل! 🚀✨ أنا في خدمتك دايماً وأتمنى لك درجات ممتازة والتفوق دائماً.","bot")},200);return}e&&(e.disabled=!0),n&&(n.disabled=!0);const r=new AbortController,s=setTimeout(()=>r.abort(),3e4);try{const l=await fetch(`${API_URL}/api/chat`,{method:"POST",signal:r.signal,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,history:window.masarChatHistory.slice(0,-1)})});clearTimeout(s);const d=await l.json().catch(()=>({}));o&&o.parentNode&&o.remove(),l.ok&&d&&d.success&&d.reply?(appendChatMessage(d.reply,"bot"),window.masarChatHistory=[...window.masarChatHistory,{role:"assistant",content:d.reply}].slice(-10)):appendChatMessage(getLocalChatFallback(t),"bot")}catch{clearTimeout(s),o&&o.parentNode&&o.remove(),appendChatMessage(getLocalChatFallback(t),"bot")}finally{e&&(e.disabled=!1,e.focus()),n&&(n.disabled=!1)}}function getLocalChatFallback(t){const e=String(t||"").toLowerCase();return/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(e)?"أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. اسألني عن أي حاجة تحتاجها!":/(نكت|نكتة|اضحك|ضحكني)/.test(e)?"مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄":/(كود|شحن|تفعيل)/.test(e)?"لتفعيل كود محاضرة، افتح صفحة الكورسات ثم اختَر المحاضرة وأدخل كود الشحن في الحقل المخصص.":/(امتحان|اختبار|درجات)/.test(e)?"هتلاقي كافة الامتحانات المتاحة في قسم «الامتحانات» في القائمة العلوية.":/(دعم|فني|تواصل|واتس)/.test(e)?"يمكنك التواصل مع الدعم الفني عبر زر الواتساب أو رقم الدعم الموجود أسفل الصفحة الرئيسية.":"أنا روبوت EDGE، مساعدك الذكي! جاهز لمساعدتك في الكورسات والامتحانات وأكواد المنصة، اسألني في أي وقت 🤖✨"}function appendChatMessage(t,e){const n=document.getElementById("chatbotMessages");if(!n)return;const o=document.createElement("div");return o.className=`chat-msg ${e}`,o.innerHTML=String(t||"").replace(/\n/g,"<br>"),n.appendChild(o),n.scrollTop=n.scrollHeight,o}function getBotRuleResponse(t){const e=t.toLowerCase().trim();return e.includes("كود")||e.includes("شحن")||e.includes("اشحن")||e.includes("تفعيل")?`لشحن أكواد السنتر وتفعيل الكورسات بحسابك، يرجى اتّباع الآتي [16]:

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

        نحن متواجدون لخدمتك ومساعدتك دائماً 💚!`:'عذراً يا بطل، لم أفهم سؤالك بدقة 🧠. يمكنك تجربة اختيار أحد الأسئلة الجاهزة المخصصة بالبطاقات العلوية، أو التواصل المباشر مع الدعم الفني للمنصة عبر واتساب على الرقم <b style="color:#dda852;">01556448880</b> وسنقوم بحل مشكلتك فوراً [11]!'}async function loadHomeBanners(){const t=document.getElementById("heroSlidesTrack"),e=document.getElementById("heroPrev"),n=document.getElementById("heroNext"),o=document.getElementById("heroPagination"),a=document.getElementById("main-hero-area"),r=document.querySelector(".home-intro-scroll");if(!(!t||!a)){a.hidden=!0,r&&(r.hidden=!0),e&&(e.style.display="none"),n&&(n.style.display="none"),o&&o.replaceChildren();try{const s=await fetchJsonWithTimeout(`${API_URL}/api/banners`,5e3),l=s.success&&Array.isArray(s.banners)?s.banners:[];if(!l.length){t.replaceChildren();return}let d="",i="";l.forEach((c,f)=>{const u=f===0?"active":"",p=c.link?`style="cursor: pointer;" onclick="window.open('${c.link}', '_blank')"`:"",m=resolveImg(c.imagePath);d+=`
                <div class="hero-slide hero-slide--img ${u}" ${p} style="background-image: url('${m}'); position: absolute; inset: 0; transition: opacity 0.7s ease; opacity: ${f===0?"1":"0"}; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; width: 100% !important; height: 100% !important;">
                    ${c.title?`<div class="hero-banner-caption">${c.title}</div>`:""}
                </div>
            `,i+=`<span class="hp-dot ${f===0?"active":""}" onclick="goToHeroSlide(${f})"></span>`}),t.innerHTML=d,o&&(o.innerHTML=i),a.hidden=!1,r&&(r.hidden=!1),l.length>1&&(e&&(e.style.display="flex"),n&&(n.style.display="flex"),startAutoHeroSlider())}catch(s){console.error("Error loading home banners:",s)}}}window.heroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=(currentHeroSlideIdx+t+e.length)%e.length,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())},window.goToHeroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=t,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())};function updateHeroDots(){document.querySelectorAll(".hp-dot").forEach((e,n)=>{e.classList.toggle("active",n===currentHeroSlideIdx)})}function startAutoHeroSlider(){heroSliderTimer&&clearInterval(heroSliderTimer),heroSliderTimer=setInterval(()=>{window.heroSlide(1)},5e3)}function resetHeroTimer(){heroSliderTimer&&(clearInterval(heroSliderTimer),startAutoHeroSlider())}async function loadViolationsFromDB(){if(document.getElementById("violations-list"))try{const n=await(await fetch(`${API_URL}/api/security/reports`)).json();n.success&&(violations=n.reports||[],displayViolations())}catch(e){console.error("Error fetching security reports:",e)}}function displayViolations(){const t=document.getElementById("violations-list");if(!t)return;if(t.innerHTML=`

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

        `}),e+="</tbody></table></div>",t.innerHTML+=e}async function unlockStudentVideo(t,e,n){if(confirm("تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟")){n&&(n.disabled=!0,n.textContent="جاري الفتح...");try{const a=await(await fetch(`${API_URL}/api/security/unlock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentPhone:t,videoId:e})})).json();a.success?(alert("✅ تم فتح حظر الفيديو بنجاح، بإمكان الطالب إعادة تحميل الصفحة والتشغيل الآن!"),loadViolationsFromDB()):(alert("❌ خطأ في إلغاء الحظر: "+(a.message||"فشلت العملية")),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو"))}catch{alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم"),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو")}}}async function clearAllViolations(){if(confirm("تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟"))try{(await(await fetch(`${API_URL}/api/security/reports`,{method:"DELETE"})).json()).success&&(alert("✅ تم مسح السجل الأمني بنجاح."),loadViolationsFromDB())}catch(t){console.error(t)}}function renderVideos(){const t=document.getElementById("latest-videos"),e=document.getElementById("latest-videos-section");if(!t)return;const n=JSON.parse(localStorage.getItem("currentUser")),o=getCatalogueGrade(n),a=(courses||[]).filter(c=>c.hidden||!isAudienceVisibleToUser(c,n)?!1:!["university","professional"].includes(c.audienceType)&&o&&c.grades&&c.grades.length>0?c.grades.includes(o):!0),r=(videos||[]).filter(c=>c.courseId||c.hidden===!0||c.hidden==="true"||!isAudienceVisibleToUser(c,n)?!1:!["university","professional"].includes(c.audienceType)&&o&&c.grades&&c.grades.length>0?c.grades.includes(o):!0),s=[...a.map(c=>({...c,_isStandaloneVideo:!1})),...r.map(c=>({...c,_isStandaloneVideo:!0}))];if(s.length===0){e&&(e.style.display="block"),t.innerHTML='<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">لا توجد كورسات متاحة لهذا الاختيار حالياً.</p>';return}e&&(e.style.display="block");const l=n?(n.subscribedCourses||[]).map(c=>typeof c=="string"?c:String(c.courseId||c._id||"")).filter(Boolean):[],d=n?(n.subscribedVideos||[]).map(c=>String(typeof c=="string"?c:c.videoId?._id||c.videoId||c._id||"")).filter(Boolean):[],i=n&&(n.role==="admin"||n.isAdmin===!0);t.innerHTML=s.map((c,f)=>{const u=String(c._id),p=c._isStandaloneVideo===!0,m=p?d.includes(u):l.includes(u),g=c.isFreeOpen===!0||c.isFreeOpen==null&&c.requiresCode!==!0&&(c.price==null||Number(c.price)===0),h=p?`watch?videoId=${u}&code=ALREADY_SUBSCRIBED`:`course-view?id=${u}`,b=p?`javascript:watchVideo('${u}')`:m?h:`course-view?id=${u}&activate=1`,v=g?"مجاني":c.price>0?`${c.price} جنية`:"مجاني بكود",x=g?"course-price-badge-overlay free":"course-price-badge-overlay",S=p?`<a href="javascript:watchVideo('${u}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${m||g||i?"مشاهدة المحاضرة":"الاشتراك في المحاضرة"}</a>`:`<a href="${h}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">الدخول للكورس</a>`;let w;g?w=`<a href="${p?`javascript:watchVideo('${u}')`:h}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${p?m?"مشاهدة المحاضرة":"الاشتراك مجاناً":"مشاهدة الكورس مجاناً !"}
            </a>`:m||!p&&i?w=`<a href="${p?`javascript:watchVideo('${u}')`:h}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${p?"مشاهدة المحاضرة":"الدخول للكورس"}
            </a>`:w=`<a href="${b}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${p?"الاشتراك في المحاضرة !":"الإشتراك في الكورس !"}
            </a>`;const C=c.teacherName||teachers.find(B=>B._id===c.teacherId)?.name||"",I=c.teacherSubject||teachers.find(B=>B._id===c.teacherId)?.subjectAr||"",y=C?`<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(C)}${I?` <span>· ${escapeCardHtml(I)}</span>`:""}</div>`:"",k=p?'<span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>':c.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${c.videoCount} محاضرة</span>`:"",A=p?`<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0,Number(c.viewCount)||0).toLocaleString("ar-EG")} مشاهدة</span>`:`<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0,Number(c.subscriberCount)||0).toLocaleString("ar-EG")} مشترك</span>`,$=formatCardDate(p&&c.startDate||c.createdAt),E=String(c.description||"").trim();return`
            <div class="course-card course-card-featured" data-course-index="${f}" onclick="${p?"":`location.href='${h}'`}">
                <div class="course-thumb-wrap">
                    <span class="${x}">${v}</span>
                    <img src="${resolveImg(c.imagePath||c.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(c.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(c.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(c.title)}</h3>
                    ${y}
                    ${E?`<p class="course-description">${escapeCardHtml(E)}</p>`:""}
                    <div class="course-info-row">
                        ${k}
                        ${A}
                        ${$?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${$}</span>`:""}
                    </div>
                    <div class="course-price course-price-prominent">${v}</div>
                    <div class="course-btns">${g||m||i?S:w}</div>
                </div>
            </div>
        `}).join(""),setupLatestCourseCarousel(t)}window.scrollLatestCourses=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card"));if(!n.length)return;const o=Math.sign(Number(t)||0);if(!o)return;const a=Math.max(0,Math.min(n.length-1,Number(e.dataset.activeCourseIndex||findNearestLatestCourseIndex(e,n)))),r=n[a];if(!r)return;const s=r.getBoundingClientRect().left+r.offsetWidth/2,l=n.map((d,i)=>({index:i,center:d.getBoundingClientRect().left+d.offsetWidth/2})).filter(d=>o>0?d.center>s:d.center<s);l.sort((d,i)=>Math.abs(d.center-s)-Math.abs(i.center-s)),l.length&&scrollLatestCourseTo(l[0].index)};function findNearestLatestCourseIndex(t,e){const n=t.getBoundingClientRect().left+t.clientWidth/2;let o=0,a=1/0;return e.forEach((r,s)=>{const l=r.getBoundingClientRect(),d=Math.abs(l.left+l.width/2-n);d<a&&(a=d,o=s)}),o}function setupLatestCourseCarousel(t){const e=document.getElementById("latestVideosDots"),n=Array.from(t.querySelectorAll(".course-card, .video-card"));if(!e)return;e.innerHTML=n.map((a,r)=>`<button type="button" class="course-carousel-dot" aria-label="الكورس ${r+1}" onclick="scrollLatestCourseTo(${r})"></button>`).join("");let o;t.onscroll=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(()=>{setLatestCourseDot(findNearestLatestCourseIndex(t,n))})},setLatestCourseDot(findNearestLatestCourseIndex(t,n))}function setLatestCourseDot(t){const e=document.getElementById("latest-videos");e&&(e.dataset.activeCourseIndex=String(t)),document.querySelectorAll("#latestVideosDots .course-carousel-dot").forEach((n,o)=>{const a=o===t;n.classList.toggle("active",a),n.setAttribute("aria-current",a?"true":"false")})}window.scrollLatestCourseTo=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),a=n[o];if(!a)return;setLatestCourseDot(o);const r=a.getBoundingClientRect(),s=e.getBoundingClientRect(),l=r.left+r.width/2,d=s.left+e.clientWidth/2;e.scrollBy({left:l-d,behavior:"smooth"})};let _coursesLibraryData=[],_coursesLibraryTeacherFilter="all";function renderCoursesLibrary(){if(!document.getElementById("coursesGrid"))return;const e=JSON.parse(localStorage.getItem("currentUser")),n=getCatalogueGrade(e),o=(courses||[]).filter(r=>r.hidden||!isAudienceVisibleToUser(r,e)?!1:!["university","professional"].includes(r.audienceType)&&n&&r.grades&&r.grades.length>0?r.grades.includes(n):!0).map(r=>({...r,_isStandaloneVideo:!1})),a=(videos||[]).filter(r=>r.courseId||r.hidden===!0||r.hidden==="true"||!isAudienceVisibleToUser(r,e)?!1:!["university","professional"].includes(r.audienceType)&&n&&r.grades&&r.grades.length>0?r.grades.includes(n):!0).map(r=>({...r,_isStandaloneVideo:!0}));_coursesLibraryData=[...o,...a],_buildTeacherChips(),applyCoursesFilter()}function _buildTeacherChips(){const t=document.getElementById("teacherChips");if(!t)return;const e=new Map;_coursesLibraryData.forEach(a=>{const r=String(a.teacherId||"");r&&!e.has(r)&&e.set(r,{id:r,name:a.teacherName||teachers.find(s=>String(s._id)===r)?.name||"معلم",image:a.teacherImage||teachers.find(s=>String(s._id)===r)?.imagePath||""})});const n=`<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> الكل</button>`,o=[...e.values()].map(a=>{const r=a.image?`<img src="${resolveImg(a.image)}" onerror="this.style.display='none'">`:"";return`<button class="filter-chip" data-teacher-id="${escapeCardHtml(a.id)}" onclick="filterByTeacher('${escapeCardHtml(a.id)}', this)">${r} ${escapeCardHtml(a.name)}</button>`}).join("");t.innerHTML=n+o}function filterByTeacher(t,e){_coursesLibraryTeacherFilter=t,document.querySelectorAll("#teacherChips .filter-chip").forEach(n=>n.classList.remove("active")),e&&e.classList.add("active"),applyCoursesFilter()}function applyCoursesFilter(){const t=document.getElementById("coursesGrid"),e=document.getElementById("coursesResultsInfo"),n=document.getElementById("coursesSearchInput");if(!t)return;const o=n?n.value.trim().toLowerCase():"",a=JSON.parse(localStorage.getItem("currentUser")),r=a?(a.subscribedCourses||[]).map(i=>String(i.courseId||i._id||"")).filter(Boolean):[],s=a?(a.subscribedVideos||[]).map(i=>String(typeof i=="string"?i:i.videoId?._id||i.videoId||i._id||"")).filter(Boolean):[],l=a&&(a.role==="admin"||a.isAdmin===!0);let d=_coursesLibraryData;if(_coursesLibraryTeacherFilter!=="all"&&(d=d.filter(i=>String(i.teacherId||"")===_coursesLibraryTeacherFilter)),o&&(d=d.filter(i=>(i.title||"").toLowerCase().includes(o)||(i.teacherName||"").toLowerCase().includes(o)||(i.description||"").toLowerCase().includes(o))),e&&(e.innerHTML=d.length>0?`عدد الكورسات والمحاضرات: <span>${d.length}</span>`:"&nbsp;"),d.length===0){t.innerHTML='<div class="courses-empty"><i class="fas fa-search"></i><h3>لا توجد نتائج</h3><p>جرب البحث بكلمة مختلفة أو غيّر الفلتر</p></div>';return}t.innerHTML=d.map(i=>{if(i._isStandaloneVideo){const A=String(i._id),$=s.includes(A),E=i.isFreeOpen===!0||i.isFreeOpen==null&&i.requiresCode!==!0&&(i.price==null||Number(i.price)===0),B=E?"مجاني":i.price>0?`${i.price} جنية`:"مجاني بكود",q=E?"course-price-badge-overlay free":"course-price-badge-overlay",T=i.teacherName||teachers.find(P=>String(P._id)===String(i.teacherId))?.name||"",L=i.teacherImage||teachers.find(P=>String(P._id)===String(i.teacherId))?.imagePath||"",M=T?`<div class="course-card-teacher">${L?`<img src="${resolveImg(L)}" alt="" onerror="this.style.display='none'">`:'<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(T)}</span></div>`:"",N=`<span class="course-content-count"><i class="fas fa-eye"></i> ${Math.max(0,Number(i.viewCount)||0).toLocaleString("ar-EG")} مشاهدة</span>`,j=formatCardDate(i.startDate||i.createdAt),D=String(i.description||"").trim(),R=$?"مشاهدة المحاضرة":E?"الاشتراك مجاناً":"الاشتراك في المحاضرة";return`
            <div class="course-card course-card-featured" onclick="watchVideo('${A}')">
                <div class="course-thumb-wrap">
                    <span class="${q}">${B}</span>
                    <img src="${resolveImg(i.imagePath||i.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(i.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardAudienceMarkup(i)}</div>
                    <h3 class="course-title">${escapeCardHtml(i.title)}</h3>
                    ${M}
                    ${D?`<p class="course-description">${escapeCardHtml(D)}</p>`:""}
                    <div class="course-info-row">
                        <span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>
                        ${N}
                        ${j?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${j}</span>`:""}
                    </div>
                    <div class="course-price course-price-prominent">${B}</div>
                    <div class="course-btns"><a href="javascript:watchVideo('${A}')" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()"><i class="fas fa-play"></i> ${R}</a></div>
                </div>
            </div>`}const c=i,f=String(c._id),u=r.includes(f),p=c.isFreeOpen===!0||c.isFreeOpen==null&&c.requiresCode!==!0&&(c.price==null||Number(c.price)===0),m=`course-view?id=${f}`,g=u?m:`course-view?id=${f}&activate=1`,h=p?"مجاني":c.price>0?`${c.price} جنية`:"مجاني بكود",b=p?"course-price-badge-overlay free":"course-price-badge-overlay",v=c.teacherName||teachers.find(A=>A._id===c.teacherId)?.name||"",x=c.teacherImage||teachers.find(A=>A._id===c.teacherId)?.imagePath||"",S=v?`<div class="course-card-teacher">${x?`<img src="${resolveImg(x)}" alt="" onerror="this.style.display='none'">`:'<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(v)}</span></div>`:"",w=c.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${c.videoCount} محاضرة</span>`:"",C=`<span class="course-content-count"><i class="fas fa-users"></i> ${Math.max(0,Number(c.subscriberCount)||0).toLocaleString("ar-EG")} مشترك</span>`,I=formatCardDate(c.createdAt),y=String(c.description||"").trim();let k;return p||u||l?k=`<a href="${m}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> الدخول للكورس</a>`:k=`<a href="${g}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">الاشتراك في الكورس</a>`,`
        <div class="course-card course-card-featured" onclick="location.href='${m}'">
            <div class="course-thumb-wrap">
                <span class="${b}">${h}</span>
                <img src="${resolveImg(c.imagePath||c.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(c.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(c)}</div>
                <h3 class="course-title">${escapeCardHtml(c.title)}</h3>
                ${S}
                ${y?`<p class="course-description">${escapeCardHtml(y)}</p>`:""}
                <div class="course-info-row">
                    ${w}
                    ${C}
                    ${I?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${I}</span>`:""}
                </div>
                <div class="course-price course-price-prominent">${h}</div>
                <div class="course-btns">${k}</div>
            </div>
        </div>`}).join("")}async function watchVideo(t){const e=JSON.parse(localStorage.getItem("currentUser"));if(!e){alert("يرجى تسجيل الدخول أولاً"),window.location.href="login";return}let n=(window._allVideos||[]).find(i=>String(i._id)===String(t));if(!n)try{const i=await fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),c=i.ok?await i.json():[];Array.isArray(c)&&(window._allVideos=c,n=c.find(f=>String(f._id)===String(t)))}catch(i){console.warn("Could not load video details before activation:",i)}const o=(e.subscribedVideos||[]).some(i=>String(typeof i=="object"?i.videoId?._id||i.videoId||i._id||"":i)===String(t)),a=e.role==="admin"||e.phone==="01556448880"||e.phone==="01234567890",r=(e.subscribedCourses||[]).map(i=>String(typeof i=="string"?i:i.courseId||i._id||""));if(n?.courseId){if(!a&&!r.includes(String(n.courseId))){window.location.href=`course-view?id=${encodeURIComponent(n.courseId)}&activate=1`;return}if(!a){window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`;return}}if(o||a){window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(n&&(n.price===null||n.price===void 0||Number(n.price)===0))try{const i=await fetch(`${API_URL}/api/users/${e._id}/subscribe-free`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:t})}),c=await i.json();if(i.ok&&c.success){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({title:"تم الاشتراك بنجاح!",text:"تمت إضافة المحاضرة إلى حسابك ويمكنك مشاهدتها الآن.",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(!c.requiresCode){await Swal.fire({title:"تعذّر الاشتراك",text:c.message||"حدث خطأ أثناء الاشتراك المجاني.",icon:"error"});return}}catch(i){console.error("Free subscription error:",i),await Swal.fire({title:"تعذّر الاتصال",text:"تعذّر تسجيل الاشتراك المجاني الآن.",icon:"error"});return}try{const c=await(await fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:null,videoId:t,studentId:e._id})})).json();if(c.success&&c.alreadySubscribed){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}}catch{}const l=await Swal.fire({title:"تفعيل المحاضرة",text:"أدخل كود التفعيل للاشتراك في هذه المحاضرة وتفعيلها في بروفايلك:",input:"text",inputPlaceholder:"أدخل الكود هنا",icon:"info",showCancelButton:!0,confirmButtonText:"تفعيل الآن",cancelButtonText:"إلغاء",confirmButtonColor:"#2ca772",cancelButtonColor:"#e74c3c",inputValidator:i=>{if(!i)return"يرجى إدخال الكود!"}}),d=l.value;!l.isConfirmed||!d||(Swal.fire({title:"جاري التحقق...",text:"يرجى الانتظار بينما نتحقق من الكود",allowOutsideClick:!1,didOpen:()=>{Swal.showLoading()}}),fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:d.trim().toUpperCase(),videoId:t,studentId:e._id})}).then(i=>i.json()).then(i=>{i.success?(e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),Swal.fire({title:"عملية ناجحة!",text:"🎉 تم الاشتراك في المحاضرة بنجاح وتم تفعيلها في بروفايلك!",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}).then(()=>{const c=i.code?i.code.code:"ALREADY_SUBSCRIBED";window.location.href=`watch?videoId=${t}&code=${c}`})):Swal.fire({title:"خطأ في الكود",text:i.message,icon:"error",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}).catch(i=>{console.error(i),Swal.fire({title:"خطأ في الاتصال",text:"حدث خطأ في الاتصال بالسيرفر. يرجى المحاولة لاحقاً",icon:"warning",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}))}window.subscribeVideo=function(t){return watchVideo(t)};function renderTeachers(){const t=document.getElementById("teachersGrid");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser")||"null"),n=getCatalogueGrade(e),o=e?.role==="student",a=o&&e.educationType==="university";let r=teachers.filter(l=>{const d=["teacher","professor","company"].includes(l.providerType)?l.providerType:"teacher";return o?a?d==="professor"||d==="company":d!=="teacher"?!1:!n||!Array.isArray(l.grades)||l.grades.length===0||l.grades.includes(n):!0});if(r.length===0){t.innerHTML=`
            <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); width: 100%;">
                <i class="fas fa-user-friends" style="font-size: 2.4rem; margin-bottom: 12px; color: var(--primary); opacity: 0.6;"></i>
                <p style="margin: 0; font-size: 1rem; font-weight: 700;">${a?"لا يوجد محاضرون جامعيون أو جهات تدريبية متاحة حالياً.":"لا يوجد معلمون مسجلون لمرحلتك الدراسية حالياً."}</p>
            </div>
        `;return}const s=r.map(l=>{const d=`teacher-profile?id=${encodeURIComponent(l._id)}`,i=escapeCardHtml(resolveImg(l.imagePath||l.image)||"imges/man.png"),c=escapeCardHtml(l.name||"مدرس EDGE"),f=escapeCardHtml(l.subjectAr||"مدرس المادة");return`
            <a href="${escapeCardHtml(d)}" class="teacher-card" aria-label="عرض صفحة ${c}">
                <div class="teacher-avatar-container">
                    <div class="teacher-avatar">
                        <img src="${i}" alt="${c}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/man.png';">
                    </div>
                </div>
                <div class="teacher-card-meta">
                    <div class="teacher-card-info">
                        <h3 class="teacher-name">${c}</h3>
                        <span class="teacher-subject">${f}</span>
                    </div>
                </div>
            </a>
        `}).join("");t.innerHTML=s,window.scrollTeachers=function(l){const d=t.querySelector(".teacher-card"),i=parseFloat(getComputedStyle(t).columnGap)||18,c=(d?.getBoundingClientRect().width||270)+i;t.scrollBy({left:l*c,behavior:"smooth"})}}function displayAdminTeachers(){const t=document.getElementById("teachers-list-admin");if(t){if(t.innerHTML="<h4>المعلمون المضافون</h4>",teachers.length===0){t.innerHTML+="<p>لا يوجد معلمون.</p>";return}teachers.forEach(e=>{t.innerHTML+=`

            <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px;">

                <strong>${e.name}</strong> - ${e.subjectAr}

                <button onclick="deleteTeacher('${e._id}')" class="btn-red" style="float:left; padding:5px 10px;">حذف</button>

            </div>`})}}function handleAddTeacher(t){t.preventDefault();const e=document.getElementById("teacher-name").value,n=document.getElementById("teacher-subject").value,o=document.getElementById("teacher-bio").value,a=document.querySelectorAll('input[name="teacher-grades-check"]:checked'),r=Array.from(a).map(i=>i.value);if(r.length===0){alert("❌ يرجى اختيار صف دراسي واحد على الأقل للمعلم");return}const s=r.join(","),l=document.getElementById("teacher-image").files[0],d=new FormData;d.append("name",e),d.append("subjectAr",n),d.append("bio",o),d.append("grades",s),l&&d.append("image",l),fetch(`${API_URL}/api/teachers`,{method:"POST",body:d}).then(i=>i.json()).then(i=>{i.success?(alert("تم إضافة المعلم بنجاح"),t.target.reset(),loadDataFromDB().then(()=>displayAdminTeachers())):alert("خطأ في إضافة المعلم: "+(i.message||""))}).catch(i=>{console.error(i),alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم")})}function deleteTeacher(t){confirm("سيُحذف المعلم نهائيًا فقط إذا لم يكن مرتبطًا بمحتوى أو سجلات طلاب. يمكنك إخفاؤه بدلًا من ذلك. هل تريد المتابعة؟")&&fetch(`${API_URL}/api/teachers/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayAdminTeachers()):alert(e.message||"تعذّر حذف المعلم.")})}window.goToTeacherPage=function(t){window.location.href=`teacher-profile?id=${t}`};function renderSubjects(){const t=document.getElementById("subjectsWrapper"),e=document.getElementById("paginationDots");if(!t)return;Array.isArray(teachers)||(teachers=[]);let n=null;try{n=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}const o=getCatalogueGrade(n);let a=teachers;o&&(a=teachers.filter(i=>!i.grades||!Array.isArray(i.grades)||i.grades.length===0?!0:i.grades.some(c=>{if(!c)return!1;const f=c.trim();return f===o||o.includes(f)||f.includes(o)})));const r={};a.forEach(i=>{String(i.subjectAr||"").split("|").map(c=>c.trim()).filter(Boolean).forEach(c=>{r[c]=(r[c]||0)+1})});const s=Object.keys(r);if(s.length===0){const i=o?`لا توجد مواد أو معلمون مضافون حالياً لمرحلة (${o}).<br><a href="subjects.html?grade=all" style="color:var(--primary-red); font-weight:700; text-decoration:underline; display:inline-block; margin-top:10px;">استعراض جميع المواد لجميع المراحل</a>`:"لا توجد مواد دراسية مضافة حالياً. يرجى إضافة معلم مادة أولاً.";t.innerHTML=`<p style="color: var(--gray); text-align: center; width: 100%; padding: 25px 15px; font-size: 1rem;">${i}</p>`,e&&(e.innerHTML="");return}const l={الرياضيات:"fa-calculator",رياضيات:"fa-calculator","رياضيات وتفاضل":"fa-square-root-variable","تفاضل وتكامل":"fa-infinity",العلوم:"fa-flask",علوم:"fa-flask","اللغة العربية":"fa-book-open",عربي:"fa-book-open",الفيزياء:"fa-atom",فيزياء:"fa-atom",الكيمياء:"fa-vials",كيمياء:"fa-vials","اللغة الإنجليزية":"fa-language",انجليزي:"fa-language","اللغة الفرنسية":"fa-comments","اللغة الألمانية":"fa-language","اللغة الإيطالية":"fa-language",الأحياء:"fa-dna",أحياء:"fa-dna","أحياء وجيولوجيا":"fa-dna",جيولوجيا:"fa-mountain",برمجه:"fa-laptop-code",برمجة:"fa-laptop-code","حاسب آلي":"fa-computer",معلوماتية:"fa-laptop-code",تاريخ:"fa-landmark",التاريخ:"fa-landmark",جغرافيا:"fa-earth-africa",الجغرافيا:"fa-earth-africa",فلسفة:"fa-brain","الفلسفة والمنطق":"fa-brain",منطق:"fa-lightbulb","علم نفس":"fa-users-line","علم النفس والاجتماع":"fa-users-line",فرنساوي:"fa-comments"};t.innerHTML=s.map(i=>{const c=r[i],f=c===1?"معلم واحد":c===2?"معلمان":`${c} معلمين`,u=(courses||[]).filter(g=>{const h=teachers.find(x=>String(x._id)===String(g.teacherId)),b=String(g.teacherSubject||h?.subjectAr||"").split("|").map(x=>x.trim());return(["university","professional"].includes(g.audienceType)||!o||!Array.isArray(g.grades)||!g.grades.length||g.grades.includes(o))&&isAudienceVisibleToUser(g,n)&&b.includes(i)}).length,p=l[i]||"fa-book",m=`subjects?subject=${encodeURIComponent(i)}${o?`&grade=${encodeURIComponent(o)}`:""}`;return`

            <div class="subject-card" onclick="window.location.href='${m}'" style="cursor: pointer;" title="استعراض معلمي ${i}">

                <div class="subject-icon-container"><i class="fas ${p}"></i></div>
                <div class="subject-card-content">
                    <h3>${escapeCardHtml(i)}</h3>
                    <div class="subject-stats" aria-label="إحصاءات المادة">
                        <span><strong>${c}</strong><small>${f}</small></span>
                        <span><strong>${u}</strong><small>${u===1?"كورس":"كورسات"}</small></span>
                    </div>
                    <a href="${m}" class="edge-button edge-button--primary subject-view-btn" onclick="event.stopPropagation();">
                        <span>عرض الكل</span>
                        <i class="fas fa-arrow-left" aria-hidden="true"></i>
                    </a>
                </div>

            </div>

        `}).join(""),e&&(e.innerHTML=s.map((i,c)=>`<span class="dot ${c===0?"active":""}" onclick="scrollToIndex(${c})"></span>`).join("")),t.dataset.activeSubjectIndex="0";let d;t.onscroll=()=>{cancelAnimationFrame(d),d=requestAnimationFrame(()=>{const i=t.getBoundingClientRect().left+t.clientWidth/2,c=Array.from(t.querySelectorAll(".subject-card"));let f=0,u=1/0;c.forEach((p,m)=>{const g=p.getBoundingClientRect(),h=Math.abs(g.left+g.width/2-i);h<u&&(u=h,f=m)}),t.dataset.activeSubjectIndex=String(f),document.querySelectorAll("#paginationDots .dot").forEach((p,m)=>p.classList.toggle("active",m===f))})}}window.scrollSubjects=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card"));if(!n.length)return;const o=Number(e.dataset.activeSubjectIndex||0),a=Math.max(0,Math.min(n.length-1,o+Number(t||0)));window.scrollToIndex(a)},window.scrollToIndex=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),a=n[o];if(!a)return;e.dataset.activeSubjectIndex=String(o),document.querySelectorAll("#paginationDots .dot").forEach((l,d)=>{l.classList.toggle("active",d===o),l.setAttribute("aria-current",d===o?"true":"false")});const r=a.offsetLeft+a.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:r-s,behavior:"smooth"})};async function loadFullProfile(){let t=JSON.parse(localStorage.getItem("currentUser"));if(!t){window.location.href="login";return}try{const E=await fetch(`${API_URL}/api/users/${encodeURIComponent(t._id)}`,walletRequestOptions({cache:"no-store"})),B=E.ok?await E.json():null;B?.success&&B.user&&(t=Object.assign({},t,B.user),localStorage.setItem("currentUser",JSON.stringify(t)))}catch(E){console.warn("Could not refresh student profile from server:",E)}const e=`${t.username||"student"}@edgeacademy.edu`,n=`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(e)}&color=111827&bgcolor=ffffff&margin=10`,o=document.getElementById("student-qr-img"),a=document.getElementById("student-qr-img-tab"),r=document.getElementById("modal-qr-img"),s=document.getElementById("student-qr-code-val"),l=document.getElementById("student-qr-code-val-tab"),d=document.getElementById("modal-qr-code-val");o&&(o.src=n),a&&(a.src=n),r&&(r.src=n),s&&(s.textContent=e),l&&(l.textContent=e),d&&(d.textContent=e);const i=`${t.firstName||""} ${t.secondName||""} ${t.thirdName||""} ${t.lastName||""}`.replace(/\s+/g," ").trim()||"طالب المنصة",c=t.educationType==="university"?`طالب جامعي${t.university?` · ${t.university}`:""}`:t.grade||"غير محدد",f=document.getElementById("id-card-student-name"),u=document.getElementById("id-card-student-grade"),p=document.getElementById("id-card-student-phone");f&&(f.textContent=i),u&&(u.textContent=t.educationType==="university"?t.university||"طالب جامعي":c),p&&(p.textContent=t.phone||"غير مسجل");const m=document.getElementById("sideUserName"),g=document.getElementById("sideUserGrade"),h=document.getElementById("u-name"),b=document.getElementById("u-phone"),v=document.getElementById("u-email"),x=document.getElementById("u-grade");if(m&&(m.textContent=t.firstName||""),g&&(g.textContent=c),h&&(h.textContent=i),b&&(b.textContent=t.phone||""),v&&(t.email&&!t.email.includes("@masar.edu")?v.textContent=t.email:v.textContent=e),x&&(x.textContent=c),t.profileImage){const E=document.getElementById("profileImg");E&&(E.src=t.profileImage)}const S=document.getElementById("avatarInput");S&&!S.dataset.listenerAdded&&(S.dataset.listenerAdded="true",S.addEventListener("change",async E=>{const B=E.target.files[0];if(!B)return;const q=new FormData;q.append("avatar",B);try{const T=document.getElementById("profileImg");T&&(T.style.opacity="0.5");const M=await(await fetch(`${API_URL}/api/users/${t._id}/avatar`,{method:"POST",body:q})).json();if(M.success&&M.imagePath){t.profileImage=M.imagePath,localStorage.setItem("currentUser",JSON.stringify(t)),T&&(T.src=M.imagePath,T.style.opacity="1");const N=document.querySelector(".navbar-avatar");N&&(N.src=M.imagePath),alert("✅ تم تحديث الصورة الشخصية بنجاح!")}else alert("❌ خطأ: "+(M.message||"فشل رفع الصورة")),T&&(T.style.opacity="1")}catch(T){console.error(T),alert("❌ خطأ في الاتصال بالخادم لرفع الصورة");const L=document.getElementById("profileImg");L&&(L.style.opacity="1")}}));let C=new Set((t.watchedVideos||[]).map(E=>String(typeof E=="object"?E.videoId?._id||E.videoId||"":E)).filter(Boolean)).size,I=0,y=0;try{const B=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();if(B.success&&B.results&&B.results.length>0){I=B.results.length;const q=B.results.reduce((T,L)=>T+(L.percentage||0),0);y=Math.round(q/I),typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview(B.results)}else typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([])}catch(E){typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([]),console.error("Error loading stats:",E)}const k=document.getElementById("v-count"),A=document.getElementById("e-count"),$=document.getElementById("g-count");k&&k.setAttribute("data-target",C),A&&A.setAttribute("data-target",I),$&&$.setAttribute("data-target",y),runCircularProgress()}window.downloadStudentQR=async function(){const t=document.getElementById("student-qr-img")||document.getElementById("student-qr-img-tab");if(!t||!t.src){typeof Swal<"u"?Swal.fire("تنبيه","رمز QR غير متوفر حالياً، يرجى إعادة تحميل الصفحة.","warning"):alert("رمز QR غير متوفر حالياً");return}let e=null;try{e=JSON.parse(localStorage.getItem("currentUser")||"{}")}catch{}const n=e.username||e.firstName||"student";try{const a=await(await fetch(t.src)).blob(),r=window.URL.createObjectURL(a),s=document.createElement("a");s.href=r,s.download=`EDGE-QR-${n}.png`,document.body.appendChild(s),s.click(),document.body.removeChild(s),window.URL.revokeObjectURL(r),typeof Swal<"u"&&Swal.fire({icon:"success",title:"تم تنزيل كارت الحضور! ✅",text:"تم حفظ رمز QR بنجاح على جهازك لتسجيل حضورك في الحصص والسنتر.",timer:2500,showConfirmButton:!1})}catch{const a=document.createElement("a");a.href=t.src,a.target="_blank",a.download=`EDGE-QR-${n}.png`,a.click()}},window.openQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="flex")},window.closeQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="none")};function runCircularProgress(){const t=document.querySelectorAll(".stat-progress-item"),e=283;t.forEach(n=>{const o=n.querySelector(".counter"),a=n.querySelector(".progress"),r=+o.getAttribute("data-target");let s=0;const l=()=>{const c=r/40;s<r?(s+=c,o.innerText=Math.ceil(s),setTimeout(l,35)):o.innerText=r};l();let d=100;n.querySelector(".blue")&&(d=40),n.querySelector(".pink")&&(d=20);const i=e-r/d*e;a.style.strokeDashoffset=isNaN(i)?e:i})}window.switchTab=function(t,e){document.querySelectorAll(".profile-pane").forEach(a=>{a.classList.remove("active"),a.style.display="none"}),document.querySelectorAll(".side-item").forEach(a=>a.classList.remove("active"));const n=document.getElementById(t);if(n&&(n.style.display="block",setTimeout(()=>n.classList.add("active"),10),t==="tab-user"&&runCircularProgress(),t==="tab-teachers"&&renderFollowedTeachers(),(t==="tab-my-courses"||t==="tab-subs")&&renderSubscribedVideos(),t==="tab-results"&&loadStudentResults(),t==="tab-wallet"&&loadStudentWallet(),t==="tab-invoices"&&loadStudentInvoices(),t==="tab-support")){const a=document.getElementById("profileSupportFrame");a&&!a.getAttribute("src")&&(a.src=a.dataset.src)}const o=document.querySelector('.side-item[onclick*="'+t+'"]');if(o){o.classList.add("active");const a=document.getElementById("mobileActiveTabTitle"),r=document.getElementById("mobileActiveTabIcon");if(a&&(a.textContent=o.textContent.trim()),r){const s=o.querySelector("i");s&&(r.className=s.className)}}typeof window.toggleProfileSidebar=="function"&&window.toggleProfileSidebar(!1)},window.toggleProfileSidebar=function(t){const e=document.getElementById("royalSidebar")||document.querySelector(".royal-sidebar"),n=document.getElementById("sidebarBackdrop"),o=document.getElementById("profileSidebarToggleBtn");if(!e||window.innerWidth>992)return;const a=t!==void 0?t:!e.classList.contains("open");a?(e.classList.add("open"),n?.classList.add("show"),document.body.style.overflow="hidden"):(e.classList.remove("open"),n?.classList.remove("show"),document.body.style.overflow=""),o?.setAttribute("aria-expanded",String(a))},document.addEventListener("DOMContentLoaded",()=>{if(document.querySelector(".profile-pane")){loadFullProfile();const t=document.querySelector(".side-item.active"),n=new URLSearchParams(window.location.search).get("tab")==="wallet"&&document.getElementById("tab-wallet")?"tab-wallet":"tab-user",o=document.querySelector('.side-item[onclick*="'+n+'"]')||t;o&&switchTab(n,o)}});function walletRequestOptions(t={}){const e=localStorage.getItem("token")||sessionStorage.getItem("token")||"",n=new Headers(t.headers||{});return e&&n.set("Authorization",`Bearer ${e}`),{...t,credentials:"same-origin",headers:n}}function walletEscapeHtml(t){const e=document.createElement("span");return e.textContent=String(t??""),e.innerHTML}function formatWalletAmount(t){return new Intl.NumberFormat("ar-EG",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(t)||0)}async function loadStudentInvoices(){const t=document.getElementById("student-invoices-list");if(t){t.innerHTML='<tr><td colspan="4" style="text-align:center; padding:30px">جاري تحميل الفواتير...</td></tr>';try{const e=await fetch(`${API_URL}/api/wallet/invoices`,walletRequestOptions({cache:"no-store"})),n=await e.json();if(!e.ok||!n.success)throw new Error(n.message||"تعذر تحميل سجل الفواتير.");const o=Array.isArray(n.invoices)?n.invoices:[];t.innerHTML=o.length?o.map(a=>{const r=new Date(a.createdAt),s=Number.isFinite(r.getTime())?r.toLocaleDateString("ar-EG"):"—",l=String(a.id||"").slice(-8).toUpperCase();return`<tr>
                <td>${walletEscapeHtml(s)}</td>
                <td>${walletEscapeHtml(a.description||"شراء كورس")}${l?`<small style="display:block;opacity:.7">رقم العملية: ${walletEscapeHtml(l)}</small>`:""}</td>
                <td>−${formatWalletAmount(a.amount)} ج.م</td>
                <td><span class="wallet-status approved">مدفوعة</span></td>
            </tr>`}).join(""):'<tr><td colspan="4" style="text-align:center; padding:30px">لا توجد فواتير شراء حتى الآن.</td></tr>'}catch(e){console.error("Failed to load student invoices:",e),t.innerHTML='<tr><td colspan="4" style="text-align:center; padding:30px">تعذر تحميل الفواتير. حدّث الصفحة وحاول مرة أخرى.</td></tr>'}}}function setWalletMessage(t,e=""){const n=document.getElementById("wallet-message");n&&(n.textContent=t,n.className=`wallet-message${e?` ${e}`:""}`)}async function loadStudentWallet(){const t=document.getElementById("wallet-deposits-list");if(t)try{const[e,n]=await Promise.all([fetch(`${API_URL}/api/wallet/summary`,walletRequestOptions()),fetch(`${API_URL}/api/wallet/deposits`,walletRequestOptions())]),[o,a]=await Promise.all([e.json(),n.json()]);if(!e.ok||!o.success)throw new Error(o.message||"تعذر تحميل رصيد المحفظة.");if(!n.ok||!a.success)throw new Error(a.message||"تعذر تحميل طلبات الشحن.");const r=Number(o.balance)||0,s=document.getElementById("wallet-balance"),l=document.getElementById("wallet-pending-count");s&&(s.textContent=formatWalletAmount(r)),l&&(l.textContent=String(Number(o.pendingRequests)||0));const d=document.getElementById("navbarWalletBalance");d&&(d.textContent=r.toLocaleString("ar-EG"));const i={pending:"قيد المراجعة",approved:"مقبول",rejected:"مرفوض"},c={wallet:"محفظة إلكترونية",instapay:"InstaPay"},f=a.deposits||[];t.innerHTML=f.length?f.map(m=>`
            <tr>
                <td>${walletEscapeHtml(new Date(m.createdAt).toLocaleDateString("ar-EG"))}</td>
                <td>${formatWalletAmount(m.amount)} ج.م</td>
                <td>${c[m.method]||"—"}</td>
                <td><span class="wallet-status ${walletEscapeHtml(m.status)}">${i[m.status]||"غير معروف"}</span>
                    ${m.adminNote?`<div class="wallet-notice">${walletEscapeHtml(m.adminNote)}</div>`:""}
                </td>
            </tr>`).join(""):'<tr><td colspan="4">لا توجد طلبات شحن حتى الآن.</td></tr>';const u=document.getElementById("wallet-transactions-list"),p=o.transactions||[];u&&(u.innerHTML=p.length?p.map(m=>`
                <tr>
                    <td>${walletEscapeHtml(new Date(m.createdAt).toLocaleDateString("ar-EG"))}</td>
                    <td>${walletEscapeHtml(m.description)}</td>
                    <td>${m.direction==="debit"?"−":"+"}${formatWalletAmount(m.amount)} ج.م</td>
                    <td>${formatWalletAmount(m.balanceAfter)} ج.م</td>
                </tr>`).join(""):'<tr><td colspan="4">لا توجد حركات على المحفظة بعد.</td></tr>')}catch(e){console.error("Failed to load student wallet:",e),t.innerHTML='<tr><td colspan="4">تعذر تحميل البيانات. حدّث الصفحة وحاول مرة أخرى.</td></tr>';const n=document.getElementById("wallet-transactions-list");n&&(n.innerHTML='<tr><td colspan="4">تعذر تحميل سجل الحركة.</td></tr>'),setWalletMessage(e.message||"تعذر تحميل المحفظة.","error")}}window.copyWalletValue=async function(t){try{await navigator.clipboard.writeText(t),setWalletMessage("تم نسخ بيانات التحويل.","success")}catch{setWalletMessage("تعذر النسخ تلقائياً؛ يمكنك تحديد البيانات ونسخها يدوياً.","error")}},document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("wallet-deposit-form");t&&t.addEventListener("submit",async e=>{e.preventDefault();const n=t.querySelector('button[type="submit"]'),a=t.elements.namedItem("proof")?.files?.[0];if(!a)return setWalletMessage("اختر صورة إيصال التحويل أولاً.","error");if(a.size>3*1024*1024)return setWalletMessage("حجم الصورة أكبر من 3 ميجابايت.","error");const r=new FormData(t);n&&(n.disabled=!0),setWalletMessage("جارٍ إرسال طلب الشحن...");try{const s=await fetch(`${API_URL}/api/wallet/deposits`,walletRequestOptions({method:"POST",body:r})),l=await s.json();if(!s.ok||!l.success)throw new Error(l.message||"تعذر إرسال الطلب.");t.reset(),setWalletMessage(l.message||"تم إرسال طلب الشحن للمراجعة.","success"),await loadStudentWallet()}catch(s){console.error("Failed to submit wallet deposit:",s),setWalletMessage(s.message||"تعذر إرسال طلب الشحن. حاول مرة أخرى.","error")}finally{n&&(n.disabled=!1)}})});let _studentExamResults=[];async function loadStudentResults(){const t=JSON.parse(localStorage.getItem("currentUser"));if(!t)return;const e=document.getElementById("resSub"),n=document.getElementById("resTeach"),o=document.getElementById("student-results-tbody"),a=document.getElementById("student-results-table-wrapper"),r=document.getElementById("student-results-empty");if(o){o.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>',a&&(a.style.display="block"),r&&(r.style.display="none");try{const l=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();l.success&&l.results.length>0?(_studentExamResults=l.results,e&&e.options.length<=1&&(e.innerHTML='<option value="">كل المواد الدراسية</option>',[...new Set(l.results.map(i=>i.subject).filter(Boolean))].forEach(i=>e.innerHTML+=`<option value="${i}">${i}</option>`)),n&&n.options.length<=1&&(n.innerHTML='<option value="">كل المعلمين</option>',[...new Set(l.results.map(i=>i.teacherName).filter(Boolean))].forEach(i=>n.innerHTML+=`<option value="${i}">${i}</option>`)),filterStudentResults()):(a&&(a.style.display="none"),r&&(r.style.display="block",r.querySelector("p").textContent="لم تقم بإجراء أي امتحانات حتى الآن على المنصة"))}catch{o.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>'}}}window.renderRecentExamsPreview=function(t){const e=document.getElementById("recent-exams-preview-container");if(!e)return;if(!t||t.length===0){e.innerHTML=`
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
            ${n.map(o=>{const a=Number(o.percentage||0);let r="rgba(34, 197, 94, 0.15)",s="#22c55e",l="ممتاز 🌟";a<50?(r="rgba(239, 68, 68, 0.15)",s="#ef4444",l="بحاجة لمراجعة ⚠️"):a<65?(r="rgba(249, 115, 22, 0.15)",s="#f97316",l="مقبول"):a<85&&(r="rgba(234, 179, 8, 0.15)",s="#eab308",l="جيد جداً 👍");const d=o.submittedAt?new Date(o.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",year:"numeric"}):"مؤخراً";return`
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${o.subject||"مادة دراسية"}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${d}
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
    `},window.filterStudentResults=function(){const t=document.getElementById("resSub").value,e=document.getElementById("resTeach").value,n=document.getElementById("student-results-tbody"),o=document.getElementById("student-results-table-wrapper"),a=document.getElementById("student-results-empty");if(!n)return;let r=[..._studentExamResults];if(t&&(r=r.filter(s=>s.subject===t)),e&&(r=r.filter(s=>s.teacherName===e)),r.length===0){o&&(o.style.display="none"),a&&(a.style.display="block",a.querySelector("p").textContent="لا توجد نتائج مطابقة للمادة أو المدرس المختارين");return}o&&(o.style.display="block"),a&&(a.style.display="none"),n.innerHTML=r.map(s=>{const l=s.isGraded?"تم التصحيح ✓":"⏳ قيد مراجعة المقالي",d=s.isGraded?"var(--primary-green)":"#dda852";return`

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

                <td style="color:${d}; font-weight:700;">${l}</td>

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

                </div>`}),r+="</div>",t.innerHTML=r}catch(n){console.error(n)}}function renderActiveStudentSubscriptions(t,e,n){const o=document.getElementById("student-active-subscriptions");if(!o)return;const a=Array.isArray(t.contentAccessBlocks)?t.contentAccessBlocks:[],r=u=>a.some(p=>p.contentType==="course"&&String(p.contentId)===String(u)),s=(u,p)=>a.some(m=>m.contentType==="video"&&String(m.contentId)===String(u)||m.contentType==="course"&&p&&String(m.contentId)===String(p)),l=(t.subscribedCourses||[]).map(u=>typeof u=="string"?{courseId:u}:u).filter(u=>u&&(u.courseId||u._id)),d=new Set(l.map(u=>String(u.courseId||u._id))),i=new Map(e.map(u=>[String(u._id),u])),c=l.map(u=>{const p=String(u.courseId||u._id),m=i.get(p),g=m?.title||"كورس مشترك به (غير متاح حالياً)",h=new Date(u.purchasedAt),b=Number.isFinite(h.getTime())?h.toLocaleDateString("ar-EG"):"—",v=u.codeUsed==="WALLET_BALANCE"?"مدفوع من المحفظة":u.codeUsed==="FREE_OPEN"?"اشتراك مجاني":"اشتراك نشط",x=r(p),S=m?x?'<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>':`<a class="subscription-action-btn" href="course-view?id=${encodeURIComponent(String(m._id))}"><i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> عرض الكورس</a>`:"—";return`<tr>
            <td>كورس</td>
            <td>${walletEscapeHtml(g)}</td>
            <td>${walletEscapeHtml(b)}</td>
            <td>${x?"موقوف من الإدارة":walletEscapeHtml(v)}</td>
            <td>${S}</td>
        </tr>`});(t.subscribedVideos||[]).map(u=>typeof u=="string"?{videoId:u}:u).filter(u=>u&&(u.videoId||u._id)).forEach(u=>{const p=String(u.videoId?._id||u.videoId||u._id),m=n.find(S=>String(S._id)===p);if(m?.courseId&&d.has(String(m.courseId)))return;const g=u.purchasedAt||u.activatedAt||u.createdAt,h=g?new Date(g):null,b=h&&Number.isFinite(h.getTime())?h.toLocaleDateString("ar-EG"):"—",v=m&&s(p,m.courseId),x=m?v?'<button type="button" class="subscription-action-btn" disabled>موقوف من الإدارة</button>':`<button type="button" class="subscription-action-btn" onclick="watchVideo('${String(m._id)}')"><i class="fas fa-play" aria-hidden="true"></i> مشاهدة المحاضرة</button>`:"—";c.push(`<tr>
            <td>محاضرة</td>
            <td>${walletEscapeHtml(m?.title||"محاضرة مفعّلة (غير متاحة حالياً)")}</td>
            <td>${walletEscapeHtml(b)}</td>
            <td>${v?"موقوف من الإدارة":"اشتراك نشط"}</td>
            <td>${x}</td>
        </tr>`)}),o.innerHTML=c.length?`
        <div class="table-responsive">
            <table class="royal-table">
                <thead><tr><th>النوع</th><th>المحتوى</th><th>تاريخ التفعيل</th><th>الحالة</th><th>الإجراء</th></tr></thead>
                <tbody>${c.join("")}</tbody>
            </table>
        </div>`:'<div class="empty-state-royal"><i class="fas fa-calendar-alt"></i><p>لا توجد اشتراكات نشطة حالياً.</p></div>'}async function renderSubscribedVideos(){const t=document.getElementById("tab-my-courses"),e=document.getElementById("student-learning-library")||t;if(!e)return;const n=document.getElementById("student-active-subscriptions"),o=s=>{e.innerHTML=`<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(s)}</p></div>`},a=s=>{n&&(n.innerHTML=`<div class="empty-state-royal"><i class="fas fa-circle-info"></i><p>${escapeCardHtml(s)}</p></div>`)};let r;try{r=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{r=null}if(!r?._id){o("سجّل الدخول لعرض مكتبتك التعليمية."),a("سجّل الدخول لعرض اشتراكاتك.");return}o("جاري تحميل الكورسات والمحاضرات..."),a("جاري تحميل الاشتراكات...");try{const[s,l,d]=await Promise.all([fetch(`${API_URL}/api/users/${encodeURIComponent(r._id)}`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/videos`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/courses`,walletRequestOptions({cache:"no-store"}))]);if(!s.ok||!l.ok||!d.ok)throw new Error("تعذر جلب بيانات الاشتراكات من الخادم.");const[i,c,f]=await Promise.all([s.json(),l.json(),d.json()]);if(!i?.success||!i.user)throw new Error(i?.message||"تعذر تحميل بيانات حسابك.");r=Object.assign({},r,i.user),localStorage.setItem("currentUser",JSON.stringify(r));const u=(r.subscribedCourses||[]).map(y=>typeof y=="string"?{courseId:y}:y).filter(y=>y&&(y.courseId||y._id)),p=new Set(u.map(y=>String(y.courseId||y._id))),m=new Set((r.subscribedVideos||[]).map(y=>String(typeof y=="string"?y:y.videoId?._id||y.videoId||y._id||"")).filter(Boolean)),g=new Set((r.watchedVideos||[]).map(y=>String(typeof y=="string"?y:y.videoId?._id||y.videoId||"")).filter(Boolean)),h=Array.isArray(f)?f:[],b=Array.isArray(c)?c:[];window._allVideos=b;const v=h.filter(y=>p.has(String(y._id))),x=b.filter(y=>m.has(String(y._id))||g.has(String(y._id)));renderActiveStudentSubscriptions(r,h,b);const S=Array.isArray(r.contentAccessBlocks)?r.contentAccessBlocks:[],w=v.map(y=>{const k=resolveImg(y.imagePath)||"imges/st.jpg",A=S.some($=>$.contentType==="course"&&String($.contentId)===String(y._id));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(k)}" class="course-thumb" alt="${escapeCardHtml(y.title||"كورس")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${A?"#dc2626":"var(--primary-blue,#2563eb)"};font-weight:800">${A?"موقوف من الإدارة":"كورس مشترك فيه"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(y.title||"كورس")}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(y.teacherName||(y.providerType==="company"?"محتوى شركة":"كورس تعليمي"))}</p>
                    ${A?'<button class="edge-button edge-button--primary btn-join" type="button" disabled style="width:100%;margin-top:12px;opacity:.6;cursor:not-allowed">موقوف مؤقتًا</button>':`<a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(y._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>`}
                </div>
            </article>`}).join(""),C=x.map(y=>{const k=resolveImg(y.imagePath)||"imges/st.jpg",A=g.has(String(y._id)),$=S.some(E=>E.contentType==="video"&&String(E.contentId)===String(y._id)||E.contentType==="course"&&y.courseId&&String(E.contentId)===String(y.courseId));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(k)}" class="course-thumb" alt="${escapeCardHtml(y.title||"محاضرة")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:${$?"#dc2626":"var(--primary-blue,#2563eb)"};font-weight:800">${$?"موقوف من الإدارة":A?"تمت مشاهدتها":"مفعّلة في حسابك"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(y.title||"محاضرة")}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(y._id)}')" ${$?"disabled":""} style="width:100%;margin-top:12px;${$?"opacity:.6;cursor:not-allowed;":""}">${$?"موقوف مؤقتًا":"مشاهدة المحاضرة"}</button>
                </div>
            </article>`}).join(""),I=w+C;e.innerHTML=`${I?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${I}</div>`:'<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`}catch(s){console.error("Failed to load student course library:",s),o("تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى."),a("تعذر تحميل الاشتراكات. حدّث الصفحة وحاول مرة أخرى.")}}function handleGenerateCodes(t){t.preventDefault();const e=t.target,n=e.querySelector("select").value,o=parseInt(e.querySelector('input[name="count"]').value),a=parseInt(e.querySelector('input[name="price"]').value);if(!n){alert("❌ يرجى اختيار فيديو");return}const r=videos.find(l=>l._id===n),s=r?r.title:"فيديو";fetch(`${API_URL}/api/codes/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:n,videoTitle:s,count:o,value:a})}).then(l=>l.json()).then(l=>{l.success?(alert("✅ تم توليد "+l.codes.length+" أكواد بنجاح!"),e.reset(),loadDataFromDB().then(()=>{displayCodes(),exportCodes(n)})):alert("✅ تم توليد "+l.codes.length+" أكواد بنجاح!")}).catch(l=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(l)})}function toggleCode(t){const e=codes.find(n=>n._id===t);e&&fetch(`${API_URL}/api/codes/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({used:!e.used})}).then(n=>n.json()).then(n=>{n.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+n.message)}).catch(n=>console.error(n))}function deleteCode(t){confirm("هل أنت متأكد من حذف هذا الكود؟")&&fetch(`${API_URL}/api/codes/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+e.message)}).catch(e=>console.error(e))}function clearAllCodes(){confirm("هل أنت متأكد من مسح جميع الأكواد؟")&&fetch(`${API_URL}/api/codes`,{method:"DELETE"}).then(t=>t.json()).then(t=>{t.success&&loadDataFromDB().then(()=>{displayCodes(),alert("✅ تم مسح جميع الأكواد")})}).catch(t=>console.error(t))}function displayCodes(){const t=document.getElementById("codes-list");if(!t)return;t.innerHTML='<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';const e=codes.filter(o=>o.used||o.views>0),n=codes.filter(o=>!(o.used||o.views>0));e.length>0&&(t.innerHTML+="<h4>الأكواد المفعلة</h4>",e.forEach(o=>{t.innerHTML+=`<div class="code-item">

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

                </div>`}else e.style.display="block",e.innerHTML=`<p style="color:red; padding:16px;">âŒ ${a.message||"كود غير صحيح"}</p>`}).catch(()=>{e.style.display="block",e.innerHTML='<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>'})}function showWelcomeNotification(t){if(!document.getElementById("welcomeToastStyles")){const r=document.createElement("style");r.id="welcomeToastStyles",r.textContent=`

            .welcome-notification-toast {
                position: fixed;
                left: 50%;
                bottom: 20px;
                width: min(340px, calc(100vw - 40px));
                box-sizing: border-box;
                padding: 14px 18px;
                display: flex;
                align-items: center;
                color: #334155;
                background: #eff6fd;
                border: 1px solid #d6e5f5;
                box-shadow: 0 6px 18px rgba(31, 70, 112, 0.12);
                font-family: 'Cairo', sans-serif;
                direction: rtl;
                z-index: 10001;
                animation: welcomeToastEnter 0.28s ease-out both;
            }

            .welcome-notification-toast.fade-out {
                animation: welcomeToastExit 0.25s ease-in both;
            }

            .welcome-toast-content h4 {
                margin: 0 0 4px;
                color: #1558a6;
                font-size: 0.95rem;
                font-weight: 700;
            }

            .welcome-toast-content p {
                margin: 0;
                color: #4b5e73;
                font-size: 0.82rem;
                line-height: 1.6;
                font-weight: 500;
            }

            @keyframes welcomeToastEnter {
                from { opacity: 0; transform: translate(-50%, 10px); }
                to { opacity: 1; transform: translate(-50%, 0); }
            }

            @keyframes welcomeToastExit {
                to { opacity: 0; transform: translate(-50%, 6px); }
            }

            @media (max-width: 640px) {
                .welcome-notification-toast {
                    top: max(76px, calc(env(safe-area-inset-top) + 72px));
                    right: max(12px, env(safe-area-inset-right));
                    left: auto;
                    bottom: auto;
                    width: min(340px, calc(100vw - 24px));
                    animation-name: welcomeToastEnterMobile;
                }

                .welcome-notification-toast.fade-out {
                    animation-name: welcomeToastExitMobile;
                }

                @keyframes welcomeToastEnterMobile {
                    from { opacity: 0; transform: translateY(-8px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                @keyframes welcomeToastExitMobile {
                    to { opacity: 0; transform: translateY(-5px); }
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .welcome-notification-toast,
                .welcome-notification-toast.fade-out {
                    animation-duration: 0.01ms;
                }
            }

        `,document.head.appendChild(r)}const e=document.createElement("div");e.className="welcome-notification-toast",e.setAttribute("role","status"),e.setAttribute("aria-live","polite");const n=document.createElement("div");n.className="welcome-toast-content";const o=document.createElement("h4");o.textContent=`أهلاً بك مجدداً، ${t}!`;const a=document.createElement("p");a.textContent="جاهز لمتابعة مسيرة التفوّق اليوم؟ نتمنى لك دراسة ممتعة وموفقة.",n.append(o,a),e.appendChild(n),document.body.appendChild(e),setTimeout(()=>{e.classList.add("fade-out"),setTimeout(()=>{e.remove()},600)},5500)}function showMobileDeviceSuggestion(){if(window.innerWidth>768||sessionStorage.getItem("dismissedMobileSuggestion")==="true")return;const t=document.createElement("div");if(t.id="mobileSuggestionBanner",t.style.cssText=`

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

    `,document.body.appendChild(t),window.dismissMobileSuggestion=()=>{const e=document.getElementById("mobileSuggestionBanner");e&&(e.style.transition="all 0.3s ease",e.style.opacity="0",e.style.transform="translateY(20px)",setTimeout(()=>e.remove(),300)),sessionStorage.setItem("dismissedMobileSuggestion","true")},setTimeout(()=>{window.dismissMobileSuggestion?.()},2e3)}window.toggleUserMenu=()=>{const t=document.getElementById("userMenu");t&&t.classList.toggle("show")},window.toggleMobileMenu=()=>{const t=document.getElementById("mobileNavMenu");if(t){t.classList.toggle("active");const e=t.classList.contains("active");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(o=>{o.setAttribute("aria-expanded",String(e))});const n=document.querySelector(".hamburger-btn i");n&&(n.className=e?"fas fa-times":"fas fa-bars")}};function initMobileBottomNav(){const e=document.querySelector("header")?.querySelector(".header-center"),n=document.getElementById("mobileNavMenu");if(!e||!n||document.querySelector(".mobile-bottom-nav"))return;const o=[...e.querySelectorAll("a[href]")],a=new Map(o.map(g=>[g.getAttribute("href").replace(/^\/+|\/$/g,""),g])),r=a.get("")||a.get("index"),s=a.get("courses"),l=a.get("teachers"),d=document.querySelector('#mobileAuthUser a[href="profile"], #mobileAuthUser a[href="/profile"]')||n.querySelector('a[href="profile"], a[href="/profile"]');if(!r||!s||!l||!d)return;const i=window.location.pathname.replace(/\/$/,""),f=e.querySelector("a.nav-link-item.active")?.getAttribute("href")?.replace(/^\/+|\/$/g,"")||"",u={home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>',courses:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H21v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z"/><path d="M5 4.5v17M9 6h8M9 10h8"/></svg>',teachers:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 11a4 4 0 0 0 0-8M21 21v-2a4 4 0 0 0-3-3.87"/></svg>',profile:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'},p=[{key:"home",link:r,label:"الرئيسية"},{key:"courses",link:s,label:"الكورسات"},{key:"teachers",link:l,label:"المعلمين"},{key:"profile",link:d,label:"حسابي"}],m=document.createElement("nav");m.className="mobile-bottom-nav",m.setAttribute("aria-label","التنقل الرئيسي"),m.innerHTML=p.map(g=>{const h=g.link.getAttribute("href"),b=g.key==="home"?!f&&(i===""||i==="/"):f===g.key||i.endsWith(`/${g.key}`)||i.endsWith(`/${g.key}.html`);return`<a class="mobile-bottom-link${b?" active":""}" href="${h}"${b?' aria-current="page"':""}>${u[g.key]}<span>${g.label}</span></a>`}).join("")+`<button class="mobile-bottom-link mobile-more-button" type="button" aria-expanded="false" aria-controls="mobileNavMenu">${u.more}<span>المزيد</span></button>`,document.body.classList.add("mobile-bottom-nav-enabled"),document.querySelector(".site-footer")&&document.body.classList.add("mobile-bottom-nav-has-footer"),document.body.appendChild(m),m.querySelector(".mobile-more-button")?.addEventListener("click",()=>window.toggleMobileMenu())}function updateMobileMenuAuth(){let t=null;try{t=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{localStorage.removeItem("currentUser")}const e=document.getElementById("mobileAuthGuest"),n=document.getElementById("mobileAuthUser");!e||!n||(t?(e.style.display="none",n.style.display="flex"):(e.style.display="flex",n.style.display="none"))}document.addEventListener("DOMContentLoaded",()=>{initMobileBottomNav(),updateMobileMenuAuth(),document.querySelectorAll("#mobileNavMenu a, #mobileNavMenu button").forEach(t=>{t.addEventListener("click",()=>{const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(a=>a.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")})})});const platformTranslations={"الطلبة غير المفعلين":"Inactive Students","المبيعات الشهرية — آخر 6 أشهر":"Monthly Sales — Last 6 Months","نظرة عامة على المنصة":"Platform Overview","أكثر الطلبة تفاعلاً (بالمحاضرات)":"Most Interactive Students (Lectures)","أكثر الطلبة تفاعلاً":"Most Interactive Students","ملخص المبيعات":"Sales Summary","إجمالي المبيعات":"Total Sales","أكثر 3 سنوات دراسية تسجيلاً":"Top 3 Registered Grades","أكثر 10 محافظات تسجيلاً":"Top 10 Registered Governorates","الطلبة النشطون":"Active Students","آخر المحاضرات المضافة":"Recently Added Lectures","آخر المدرسين المضافين":"Recently Added Teachers","آخر الطلبة المسجلين":"Recently Registered Students","كل المعاملات":"All Transactions","عرض التفاصيل":"View Details",الحسابات:"Accounts","تقارير الماليّات":"Financial Reports","اشتروا اشتراكات":"Purchased Subscriptions","مسجلين فقط":"Registered Only",عملية:"Transactions",الباكدجات:"Packages",السناتر:"Centers","تاريخ الانشاء":"Creation Date","غير مفعل":"Inactive",مفعل:"Active","من تاريخ":"From Date","إلى تاريخ":"To Date","المبيعات والإحصائيات":"Sales & Analytics","المحاضرات المشاهدة":"Lectures Watched",الرئيسية:"Home",المعلمين:"Teachers","المواد الدراسية":"Subjects",الكورسات:"Courses",الامتحانات:"Exams","صفحة الادمن":"Admin Portal","تسجيل الدخول":"Log In","سجل الآن":"Sign Up",الطالب:"Student",البروفايل:"Profile","الملف الشخصي":"Profile","الرصيد:":"Balance:","تسجيل خروج":"Log Out","تبديل المظهر":"Theme","وضع النهار":"Light Mode","وضع الظلام":"Dark Mode","تبديل اللغة":"Switch Language","أسئلة شائعة":"Frequently Asked Questions","عندك سؤال؟":"Have a question?","إحنا جاوبنا عليه":"We have answers","جمعنالك أهم الأسئلة عن EDGE Academy عشان تلاقي المعلومة بسهولة.":"We gathered common questions about EDGE Academy so you can find answers easily.","إزاي أقدر أشترك في الكورسات؟":"How can I subscribe to courses?","تقدر تشترك باستخدام كود التفعيل اللي بتستلمه من المدرس أو السنتر، أو باستخدام رصيد المحفظة.":"You can subscribe using an activation code from your teacher or learning center, or by using your wallet balance.","المنصة بتغطي مراحل دراسية إيه؟":"Which grade levels does the platform cover?","تضم المنصة محتوى للصفوف الثلاثة الإعدادية والصفوف الثلاثة الثانوية، حسب الكورسات المتاحة لكل صف.":"The platform includes content for all three preparatory and secondary grades, depending on available courses.","هل هلاقي امتحانات لكل مادة؟":"Are there exams for every subject?","فيه امتحانات مستمرة في جميع المواد وامتحانات شهرية. وبعد مشاهدة كل محاضرة، هتلاقي لعبة أسئلة خاصة بها وتكسب منها نقاط.":"There are ongoing exams across all subjects, along with monthly exams. After watching each lesson, you can play a quiz game about it and earn points.","ينفع أعيد الامتحان أو أراجع إجاباتي؟":"Can I retake an exam or review my answers?","عدد المحاولات وإمكانية مراجعة الإجابات بيتحددوا في إعدادات كل امتحان، وهتلاقي التفاصيل قبل ما تبدأ.":"Attempts and answer review depend on each exam’s settings. You can check the details before starting.","هل في شهادات بعد إنهاء الكورسات أو الامتحانات؟":"Are certificates available after courses or exams?","لو المحتوى بيقدم شهادة، هتلاقي تفاصيلها موضحة في صفحة الكورس أو الامتحان.":"If a course or exam offers a certificate, its details will appear on that page.","مميزات المنصة":"Platform Features","ليه تختار":"Why choose","كل اللي تحتاجه عشان تتابع دراستك وتوصل لمحتواك بسهولة.":"Everything you need to follow your studies and reach your learning content easily.","نخبة المدرسين":"Top Teachers","تعرّف على المدرسين وتخصصاتهم وافتح صفحة كل مدرس لمحتواه.":"Explore teachers and their subjects, then open each teacher’s page to view their content.","كورسات منظمة":"Organized Courses","تصفح الكورسات والمحاضرات حسب المادة والصف الدراسي.":"Browse courses and lessons by subject and grade.","امتحانات ومراجعة":"Exams and Review","اعرف الامتحانات المتاحة وراجع نتيجتك من حسابك.":"Find available exams and review your results from your account.","وصول سهل":"Easy Access","استخدم المنصة من الموبايل أو الكمبيوتر وتابع دراستك من مكانك.":"Use the platform on your phone or computer and study from anywhere.","معاك خطوة بخطوة":"With you, step by step","صفحة المدرس":"Teacher Page","سجّل في الأكاديمية":"Register at the Academy","خليك من أوائل الطلاب الي يجربوا منظومة تعلم Sherbeni Academy - أذكى تجمع بين أفضل المدرسين، أدوات AI للمذاكرة، ألعاب تعليمية، دعم أكاديمي،":"Be among the first students to experience the Sherbeni Academy learning ecosystem — combining top teachers, AI study tools, educational games, academic support,","تقارير لأولياء الأمور":"parent reports","ومتابعة حقيقية للتقدم.":"and genuine progress tracking.","املأ بياناتك، وفريقنا هيتواصل معاك بكل تفاصيل التسجيل والخطوات القادمة عند فتح باب التسجيل المبكر.":"Fill in your details, and our team will contact you with all registration details and next steps once early registration opens.","أفضل المدرسين":"Top Teachers","نخبة من أقوى المدرسين في جميع المواد":"Elite teachers across all subjects","أدوات AI للمذاكرة":"AI Study Tools","مذاكرة أذكى وتنظيم الوقت بسهولة":"Smarter studying & effortless time management","ألعاب تعليمية":"Educational Games","تعلم ممتع من خلال ألعاب تفاعلية":"Fun learning through interactive games","دعم أكاديمي":"Academic Support","دعم ومتابعة مستمرة للطالب":"Continuous guidance and student care","متابعة الأداء":"Performance Tracking","تقارير دورية توضح مستوى التقدم":"Periodic reports detailing student growth","متابعة حقيقية للتقدم":"Real Progress Tracking","خطط تطوير شخصية لكل طالب":"Personalized development plans for each student","الخطوة الأولى":"Step 1","الخطوة الثانية":"Step 2","الخطوة الثالثة":"Step 3",شخصي:"Personal",أكاديمي:"Academic",السابق:"Back",التالي:"Next","إنشاء الحساب":"Create Account","إنشاء حساب جديد":"Create New Account","هل لديك حساب بالفعل؟":"Already have an account?","قم بتسجيل الدخول من هنا":"Log in here","الاسم الأول*":"First Name*","الاسم الثاني*":"Second Name*","الاسم الثالث*":"Third Name*","الاسم الأخير*":"Last Name*","الرقم القومي* (14 رقم)":"National ID* (14 digits)","تاريخ الميلاد*":"Date of Birth*","رقم الهاتف*":"Phone Number*","رقم هاتف ولي الأمر*":"Parent Phone Number*","المحافظة*":"Governorate*","الصف الدراسي*":"Grade*","الشعبة*":"Track*","اللغة الثانية*":"Second Language*","اسم المستخدم*":"Username*","كلمة المرور":"Password","كلمة المرور*":"Password*","تأكيد كلمة المرور*":"Confirm Password*","أولاً: أكمل بياناتك الشخصية":"First: complete your personal details","ثانياً: أكمل البيانات الدراسية الخاصة بك":"Second: complete your academic details","ثالثاً: أنشئ كلمة مرور قوية":"Third: create a strong password","اختر محافظتك":"Choose your governorate",القاهرة:"Cairo",الجيزة:"Giza",الإسكندرية:"Alexandria",الدقهلية:"Dakahlia",البحيرة:"Beheira",الشرقية:"Sharqia",القليوبية:"Qalyubia",الغربية:"Gharbia",المنوفية:"Monufia","كفر الشيخ":"Kafr El Sheikh",دمياط:"Damietta",بورسعيد:"Port Said",الإسماعيلية:"Ismailia",السويس:"Suez","شمال سيناء":"North Sinai","جنوب سيناء":"South Sinai",الفيوم:"Fayoum","بني سويف":"Beni Suef",المنيا:"Minya",أسيوط:"Asyut",سوهاج:"Sohag",قنا:"Qena",الأقصر:"Luxor",أسوان:"Aswan","البحر الأحمر":"Red Sea","الوادي الجديد":"New Valley",مطروح:"Matrouh","اختر الصف الدراسي":"Choose your grade","الصف الأول الإعدادي":"1st Prep","الصف الثاني الإعدادي":"2nd Prep","الصف الثالث الإعدادي":"3rd Prep","الصف الأول الثانوي":"1st Secondary","الصف الثاني الثانوي":"2nd Secondary","الصف الثالث الثانوي":"3rd Secondary","الأول الثانوي":"1st Secondary","الثاني الثانوي":"2nd Secondary","الثالث الثانوي":"3rd Secondary","اختر الشعبة":"Choose your track","علمي علوم":"Science","علمي رياضة":"Math",أدبي:"Literary","اختر اللغة الثانية":"Choose a second language",إنجليزي:"English",فرنسي:"French",إيطالي:"Italian",ألماني:"German","أهلاً تاني، جاهز للمذاكرة؟":"Welcome back, ready to study?","ادخل رقم هاتفك وكلمة المرور المسجل بهم من قبل.":"Enter your registered phone number and password.",تذكرني:"Remember me","نسيت كلمة المرور؟":"Forgot password?","ليس لديك حساب؟":"Don't have an account?","مرحباً بك مرة أخرى":"Welcome Back","ادخل بياناتك لتواصل رحلتك التعليمية مع EDGE Academy.":"Enter your details to continue learning with EDGE Academy.","محتوى متميز":"Premium Content","متابعة مستمرة":"Continuous Follow-up","لوحة المعلم":"Teacher Dashboard","نظرة عامة والنسب":"Overview & Rates","أماكن وسناتر الطلاب":"Student Centers & Locations","الحصص والفيديوهات":"Lessons & Videos","الامتحانات والنتائج":"Exams & Results","أسئلة واستفسارات الطلاب":"Student Inquiries","تسجيل الخروج":"Log Out",خروج:"Log Out","المادة الدراسية":"Subject","حساب المعلم":"Teacher Account",المعلم:"Teacher","مرحباً بك أستاذنا ✨":"Welcome, Teacher ✨","متابعة تفاعلية لحضور الطلاب والسناتر والامتحانات والمشاهدات":"Interactive tracking of student attendance, centers, exams, and views","معدل نشاط الطلاب":"Student Activity Rate","الطلاب الفعّالين (المتفاعلين)":"Active Students","إجمالي المسجلين:":"Total Enrolled:","مرات الحضور المسجلة بالسناتر":"Center Attendance Logs","نسبة الحضور التقديرية":"Estimated Attendance Rate","إجمالي نتائج واختبارات الطلاب":"Total Exam Results","متوسط درجات الطلاب":"Average Student Score","إجمالي مشاهدات الحصص والدروس":"Total Lesson Views","عدد الفيديوهات المرفوعة":"Uploaded Videos Count","مؤشر توزيع ونسب حضور الطلاب بالأماكن والسناتر":"Student Attendance & Center Breakdown","مخطط دائري يوضح نسبة الطلاب الحاضرين في كل سنتر ومحافظة بلون مميز":"A circular chart displaying attendance percentage per center and governorate with distinct colors","حسب السناتر":"By Centers","حسب المحافظات":"By Governorates","لوحة شرف الأوائل (المتفوقين دراسياً)":"Honor Board (Top Performers)","أعلى الطلاب الحاصلين على درجات متفوقة مع إمكانية التهنئة المباشرة":"Top scoring students with direct congratulations","إجمالي المسجلين بالحضور:":"Total Attendance Records:","اسم الطالب":"Student Name","السنتر / المقر":"Center / Venue",اليوم:"Day",الميعاد:"Time","الصف الدراسي":"Grade","وقت التسجيل":"Record Time","هاتف الطالب":"Student Phone","تواصل واتساب":"WhatsApp Chat","إجمالي الفيديوهات:":"Total Videos:",الامتحان:"Exam",المحافظة:"Governorate","النسبة المئوية":"Percentage",التقدير:"Rating",الهاتف:"Phone",مراسلة:"Chat","جميع الامتحانات":"All Exams","تصدير Excel":"Export Excel","الأسئلة الواردة:":"Received Questions:","رد عبر واتساب":"Reply via WhatsApp","طالب مسجل":"Enrolled Student","حاضر بالسناتر":"Attended at Centers","طالب مشاهد":"Student Viewer","طالب حاضر":"Attended Student","لا توجد بيانات":"No data available","لا توجد بيانات حضور مسجلة بالسناتر حالياً":"No attendance records logged in centers yet","لا يوجد طلاب مسجلين بعد":"No students enrolled yet","لا توجد تسجيلات حضور بعد":"No attendance logs yet",ممتاز:"Excellent","جيد جداً":"Very Good",جيد:"Good",مقبول:"Pass",راسب:"Fail","تهنئة واتساب":"WhatsApp Greeting","الرقم غير مسجل":"Number not registered",مؤخراً:"Recently","لا توجد نتائج مطابقة لبحثك.":"No results matching your search.","لا توجد أسئلة من الطلاب حالياً.":"No student inquiries currently.","لا توجد درجات امتحانات كافية بعد لإظهار لوحة الشرف.":"No exam grades yet to display the honor board.","لا توجد نتائج لتصديرها":"No results to export","المُعلمين المتميزين":"Outstanding Teachers","تعلم من أفضل الأساتذة المتخصصين لتصل لأعلى الدرجات":"Learn from the best specialist teachers to reach top grades","تصفح الجميع":"Browse All","الكورسات التعليمية المتاحة":"Available Educational Courses","عرض جميع الكورسات":"View All Courses","تواصل معنا: 01556448880":"Contact us: 01556448880","تابعنا على السوشيال ميديا":"Follow us on social media","🏠 الرئيسية":"🏠 Home","📚 المواد الدراسية":"📚 Subjects","🎥 الكورسات":"🎥 Courses","📝 الامتحانات":"📝 Exams","👤 البروفايل":"👤 Profile","🚪 تسجيل خروج":"🚪 Log Out","👑 صفحة الادمن":"👑 Admin Portal","💰 الرصيد:":"💰 Balance:","مكتبة الكورسات":"Courses Library","اختر كورسك وابدأ رحلة التعلم":"Choose your course and start your learning journey","فلتر المدرس:":"Teacher Filter:",الكل:"All","ابحث عن كورس...":"Search for a course...","لا توجد كورسات متاحة حالياً.":"No courses available currently.","لا توجد كورسات تطابق بحثك.":"No courses match your search.","ملف المستخدم":"User Profile","كارت الحضور (QR)":"Attendance Card (QR)","شحن كود سنتر":"Recharge Center Code",كورساتي:"My Courses",الفواتير:"Invoices",الاشتراكات:"Subscriptions","المعلومات الشخصية":"Personal Information","الاسم:":"Name:","الهاتف:":"Phone:","البريد:":"Email:","الصف الدراسي:":"Grade:","كارت الحضور الذكي (QR Code)":"Smart Attendance Card (QR Code)","باركود الطالب الرسمي":"Official Student Barcode","مخصص لحضور السنتر":"Dedicated for Center Attendance","كارت الطالب لتسجيل الحضور وتفعيل الحصص":"Student Card for Attendance & Lesson Activation","كود البريد:":"QR Code:","جاري توليد الرمز...":"Generating code...","تنزيل كارت QR (حفظ الصورة)":"Download QR Card (Save Image)","عرض مكبر للشاشة":"Full Screen View","إحصائيات التعلم":"Learning Statistics","فيديو تمت مشاهدته":"Video Watched","امتحان مكتمل":"Exam Completed","متوسط النتائج":"Average Results","المدرسين المتابعين":"Followed Teachers","لا تتابع أي مدرس حالياً.":"You are not following any teacher currently.","شحن كود السنتر":"Recharge Center Code","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code",تحقق:"Verify","مكتبة كورساتي":"My Courses Library","كل المواد":"All Subjects","كل المدرسين":"All Teachers","لا توجد كورسات مشتراة حالياً.":"No purchased courses currently.","سجل الفواتير":"Invoices Record",التاريخ:"Date",البيان:"Description",المبلغ:"Amount",الحالة:"Status","لا يوجد سجلات":"No records","الاشتراكات النشطة":"Active Subscriptions","لا يوجد اشتراكات شهرية حالياً.":"No monthly subscriptions currently.","📊 نتائج الاختبارات المنجزة":"📊 Completed Exam Results","كل المواد الدراسية":"All Subjects","كل المعلمين":"All Teachers","لا توجد نتائج امتحانات متطابقة مع التصفية الحالية":"No exam results match the current filter","اسم الامتحان":"Exam Name","الدرجة الكلية":"Total Score","حالة التصحيح":"Grading Status","تاريخ حل الامتحان":"Exam Date","طالب EDGE Academy":"EDGE Academy Student","جميع معلمي منصة EDGE Academy":"All EDGE Academy Teachers","جاري تحميل المعلمين...":"Loading teachers...","جاري تحميل المحاضرات المخصصة لمرحلتك...":"Loading lectures tailored to your level...","المحاضرات المتاحة لك مع هذا المعلم":"Available Lectures with this Teacher","لا يوجد معلمون مضافون حالياً.":"No teachers added currently.","تصفح الكورسات والبروفايل":"Browse Courses & Profile",متابعة:"Follow","متابعة المعلم":"Follow Teacher","إلغاء المتابعة":"Unfollow","جاري التحميل...":"Loading...","حدث خطأ في الاتصال بالخادم.":"Server connection error.",تأكيد:"Confirm",إلغاء:"Cancel",حفظ:"Save",تم:"Done",نعم:"Yes","المواد الدراسية ونخبة المعلمين":"Subjects & Top Teachers","اختر المادة لعرض المعلمين المتخصصين فيها، أو تصفح جميع المواد ومدرسيها مصنفين لكل مرحلة":"Select a subject to view its specialist teachers, or browse all subjects and their teachers sorted by level","المادة الدراسية:":"Subject:","جميع المواد":"All Subjects",لا:"No","جميع الحقوق محفوظة. تطوير":"All rights reserved. Developed by","جميع الحقوق محفوظة":"All rights reserved"," صفحة الادمن":" Admin Portal"},platformPlaceholders={"بحث باسم الطالب أو الهاتف...":"Search by student name or phone...","ابحث باسم الطالب أو السنتر...":"Search by student name or center...","ابحث باسم الفيديو أو الحصة...":"Search by lesson or video title...","ابحث باسم الطالب أو رقم الهاتف...":"Search by student name or phone...","ابحث في أسئلة الطلاب...":"Search student questions...","رقم الهاتف":"Phone number","كلمة السر":"Password","مثال: زياد":"Example: Zeyad","مثال: أشرف":"Example: Ashraf","ادخل رقم الهاتف":"Enter phone number","ادخل رقم هاتف ولي الأمر":"Enter parent phone number","ادخل الرقم القومي المكون من 14 رقم":"Enter 14-digit National ID","اختر محافظتك":"Choose your governorate","اختر الصف الدراسي":"Choose your grade","اختر الشعبة":"Choose your track","اختر اللغة الثانية":"Choose a second language","مثال: ziyad.ashraf":"Example: ziyad.ashraf","أدخل كلمة المرور قوية":"Enter a strong password","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code","ابحث عن كورس...":"Search for a course...","أعد إدخال كلمة المرور":"Re-enter your password"},GLOBE_SVG_ICON='<svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';function setPlatformLanguage(t){const e=t==="en";localStorage.setItem("platformLanguage",e?"en":"ar"),document.documentElement.lang=e?"en":"ar",document.documentElement.dir=e?"ltr":"rtl",document.documentElement.setAttribute("dir",e?"ltr":"rtl"),document.body?.classList.toggle("lang-en",e),document.title.includes("حساب جديد")||document.title.includes("New Account")?document.title=e?"New Account | EDGE Academy":"حساب جديد | EDGE Academy":(document.title.includes("تسجيل الدخول")||document.title.includes("Log In"))&&(document.title=e?"Log In | EDGE Academy":"تسجيل الدخول | EDGE Academy");const n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(r){return r.parentElement?.closest("script, style, select, pre, code")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),o=[];for(;n.nextNode();)o.push(n.currentNode);o.forEach(r=>{Object.prototype.hasOwnProperty.call(r,"__arabicText")||(r.__arabicText=r.nodeValue);const s=r.__arabicText,l=s.trim();if(!e){r.nodeValue=s;return}let d=platformTranslations[l];if(d){r.nodeValue=s.replace(l,d);return}const i=l.match(/^((?:[^\u0600-\u06FF])*)([\u0600-\u06FF][\s\S]*)$/u);if(i){const c=i[1],f=i[2].trim(),u=platformTranslations[f];u&&(r.nodeValue=s.replace(l,c+u))}}),document.querySelectorAll("select option").forEach(r=>{r.dataset.arText||(r.dataset.arText=r.textContent);const s=r.dataset.arText.trim();r.textContent=e&&platformTranslations[s]||r.dataset.arText}),document.querySelectorAll("[placeholder]").forEach(r=>{r.dataset.arPlaceholder||(r.dataset.arPlaceholder=r.getAttribute("placeholder")||"");const s=r.dataset.arPlaceholder.trim();r.placeholder=e&&(platformPlaceholders[s]||platformTranslations[s])||s}),document.querySelectorAll(".language-switcher").forEach(r=>{r.innerHTML=e?`<span>عربي</span>${GLOBE_SVG_ICON}`:`<span>EN</span>${GLOBE_SVG_ICON}`,r.setAttribute("aria-label",e?"تبديل إلى العربية":"Switch to English"),r.title=r.getAttribute("aria-label")});const a=document.getElementById("register-step-title");if(a&&typeof currentStep<"u"){const r=e?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];a.textContent=r[currentStep-1]||(e?"Create Account":"إنشاء الحساب")}window.dispatchEvent(new CustomEvent("platformLanguageChanged",{detail:{language:e?"en":"ar",dir:e?"ltr":"rtl"}}))}function initLanguageSwitcher(){const t=document.querySelector("header .header-right"),e=document.querySelector("header .header-brand"),n=document.querySelector(".platform-header-inner")||document.querySelector(".watch-topbar-actions")||document.querySelector(".masar-nav-actions")||document.querySelector("header .header-left");let o=document.querySelector(".language-switcher");if(!o)o=document.createElement("button"),o.type="button",o.className="language-switcher",o.setAttribute("aria-label","تبديل اللغة"),o.title="Switch Language",t?t.appendChild(o):e?e.insertAdjacentElement("afterend",o):n&&n.insertBefore(o,n.querySelector(".theme-capsule")||n.firstChild);else{const a=o.parentElement;a&&a.classList.contains("header-left")&&(t?t.appendChild(o):e&&e.insertAdjacentElement("afterend",o))}document.querySelectorAll(".language-switcher").forEach(a=>{a.dataset.langBound||(a.dataset.langBound="true",a.addEventListener("click",r=>{r.preventDefault();const s=localStorage.getItem("platformLanguage")||"ar";setPlatformLanguage(s==="en"?"ar":"en")}))}),setPlatformLanguage(localStorage.getItem("platformLanguage")||"ar")}window.addEventListener("keydown",t=>{if(t.key!=="Escape")return;const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(a=>a.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")}),window.addEventListener("click",t=>{if(!t.target.closest("#userDropdownArea")){const e=document.getElementById("userMenu");e&&e.classList.remove("show")}if(!t.target.closest(".hamburger-btn")&&!t.target.closest(".mobile-more-button")&&!t.target.closest("#mobileNavMenu")){const e=document.getElementById("mobileNavMenu");if(e){e.classList.remove("active");const n=document.querySelector(".hamburger-btn");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(a=>a.setAttribute("aria-expanded","false"));const o=document.querySelector(".hamburger-btn i");o&&(o.className="fas fa-bars")}}});
