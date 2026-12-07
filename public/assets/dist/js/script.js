(function(){if(document.querySelector("script[data-edge-site-appearance]"))return;const e=document.createElement("script"),n=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;e.src=`${n}/site-appearance.js?v=20261207-v6`,e.async=!0,e.dataset.edgeSiteAppearance="true",(document.head||document.documentElement).appendChild(e)})(),(function(){const e=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;let n=null,o=0,r=Date.now(),a=null;const s=120*1e3,c=()=>/\/(watch|exams|admin|teacher-dashboard|assistant-dashboard)(?:\.html)?$/i.test(window.location.pathname),l=()=>{const i=document.activeElement;return!!(i&&/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName))};async function d(){const i=Date.now();a||i-o<s||(o=i,a=(async()=>{try{i-r>=s&&window.EdgeSiteAppearance?.refresh&&(r=i,window.EdgeSiteAppearance.refresh().catch(()=>{}));const u=await fetch(`${e}/api/app-version`,{cache:"no-store"});if(!u.ok)return;const f=await u.json();if(!f?.version)return;if(!n){n=f.version;return}f.version!==n&&!c()&&!l()&&window.location.reload()}catch{}finally{a=null}})(),await a)}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&d()}),window.addEventListener("focus",d),window.addEventListener("load",()=>{setTimeout(d,1200)}),setInterval(()=>{document.visibilityState==="visible"&&d()},s)})(),localStorage.removeItem("apiUrl");const API_URL=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");function resolveImg(t){return t?t.startsWith("http")?t.includes("res.cloudinary.com/")&&t.includes("/image/upload/")&&!t.includes("f_auto")?t.replace("/image/upload/","/image/upload/f_auto,q_auto/"):t:t.startsWith("/uploads/")?API_URL+t:t:""}function escapeCardHtml(t){return String(t??"").replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e])}function formatGradeLabel(t){const e=String(t||"").trim(),n=e.replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").toLowerCase(),o={الاول:"1",الثاني:"2",الثالث:"3",first:"1",second:"2",third:"3"},r=n.match(/[١1]/)?.[0]?"1":n.match(/[٢2]/)?.[0]?"2":n.match(/[٣3]/)?.[0]?"3":Object.entries(o).find(([a])=>n.includes(a))?.[1];return r&&(n.includes("اعداد")||n.includes("prep"))?`${r}ع`:r&&(n.includes("ثانو")||n.includes("secondary"))?`${r}ث`:e}function formatCardDate(t){if(!t)return"";const e=new Date(t);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}function cardGradesMarkup(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?e.slice(0,3).map(n=>`<span class="course-grade-pill"><i class="fas fa-graduation-cap"></i> ${escapeCardHtml(formatGradeLabel(n))}</span>`).join(""):'<span class="course-grade-pill is-all"><i class="fas fa-graduation-cap"></i> كل المراحل</span>'}function cardAudienceMarkup(t){if(t?.audienceType==="university")return`<span class="course-grade-pill"><i class="fas fa-university"></i> ${escapeCardHtml(t.university||"محتوى جامعي")}</span>`;if(t?.audienceType==="professional"){const e=[t.organization,t.specialty,t.university].filter(Boolean);return`<span class="course-grade-pill"><i class="fas fa-briefcase"></i> ${escapeCardHtml(e.join(" · ")||"تدريب مهني")}</span>`}return cardGradesMarkup(t?.grades)}function getStudentGrade(t){return t?.role!=="student"||t.educationType==="university"||!t.grade?null:String(t.grade).trim()}function getStoredCurrentUser(){try{const t=localStorage.getItem("currentUser");if(!t)return null;const e=JSON.parse(t);return e&&typeof e=="object"?e:null}catch{return localStorage.removeItem("currentUser"),null}}function getCatalogueGrade(t){const e=getStudentGrade(t);return e||(t?null:String(localStorage.getItem("edge_guest_grade_filter")||"").trim()||null)}function isAudienceVisibleToUser(t,e){if(!e)return!0;const n=t?.providerType==="professor"?"university":t?.providerType==="company"?"professional":t?.audienceType||"school";return e?.role==="student"&&e.educationType==="university"&&n==="school"?!1:!["university","professional"].includes(n)||["admin","teacher","assistant"].includes(e.role)?!0:e.role!=="student"||e.educationType!=="university"?!1:t.university?String(t.university).trim().toLocaleLowerCase()===String(e.university||"").trim().toLocaleLowerCase():!0}function initGuestGradeFilters(t){const e=Array.from(document.querySelectorAll("[data-guest-grade-filter]"));if(!e.length)return;const n=!t,o=n&&localStorage.getItem("edge_guest_grade_filter")||"";e.forEach(r=>{r.hidden=!n;const a=r.querySelector("select");a&&(a.value=o)})}window.setGuestGradeFilter=function(t){JSON.parse(localStorage.getItem("currentUser")||"null")||(t?localStorage.setItem("edge_guest_grade_filter",t):localStorage.removeItem("edge_guest_grade_filter"),initGuestGradeFilters(null),renderTeachers(),renderSubjects(),renderVideos(),renderCoursesLibrary())};let videos=[];window._allVideos=videos;let courses=[];window._allCourses=courses;let codes=[],teachers=[],users=[],violations=[],currentHeroSlideIdx=0,heroSliderTimer=null;document.addEventListener("DOMContentLoaded",()=>{const t=getStoredCurrentUser();if(updateNavbarAuth(t),initGuestGradeFilters(t),loadDataFromDB(),loadHomeBanners(),t&&!localStorage.getItem("masar_device_id")){const n="dev_"+Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,15);localStorage.setItem("masar_device_id",n)}if(initTheme(),initLanguageSwitcher(),initArabicNameInputs(),initAuthCanvas(),t&&t._id&&(initHeartbeat(),initRealtimeSync(t)),t){const n="welcomeShown_"+(t._id||t.phone||"guest");sessionStorage.getItem(n)||(showWelcomeNotification(t.firstName||t.name||"طالب"),sessionStorage.setItem(n,"true"))}initMasarChatbot(t);const e=document.getElementById("registrationForm");if(e){showStep(1),initSearchableGovernorateSelect();const n=document.getElementById("schoolStageSelect");n&&onSchoolStageChange(n.value);const o=e.querySelector('input[name="educationType"]:checked')?.value||"school";onEducationTypeChange(o);const r=document.getElementById("gradeSelect");r&&(r.addEventListener("change",updateSectionVisibility),updateSectionVisibility())}document.getElementById("violations-list")&&loadViolationsFromDB(),document.querySelectorAll('.site-footer a[href="#"], .site-footer button.lang-btn, header button.lang-btn, .footer-nav a[href="#"]').forEach(n=>{n.addEventListener("click",o=>{o.preventDefault(),Swal.fire({title:"ميزة تجريبية",text:"هذه الميزة غير مفعلة حالياً في النسخة التجريبية لمنصة EDGE Academy وسيتم تفعيلها قريباً!",icon:"info",confirmButtonText:"حسناً",confirmButtonColor:"#65fc5f"})})}),showMobileDeviceSuggestion(),initSmartNavbar()});function initAuthCanvas(){const t=document.getElementById("authCanvas");if(!t)return;const e=t.getContext("2d");function n(){t.width=t.offsetWidth,t.height=t.offsetHeight}n(),window.addEventListener("resize",n);const o=[],r=80,a="rgba(217, 154, 38,",s="rgba(99, 179, 237,";class c{constructor(){this.reset(!0)}reset(p=!1){this.x=Math.random()*t.width,this.y=p?Math.random()*t.height:t.height+10,this.z=Math.random()*2+.5,this.size=(Math.random()*2.5+.5)*this.z,this.speedY=(Math.random()*.4+.15)*this.z,this.speedX=(Math.random()-.5)*.3*this.z,this.opacity=(Math.random()*.5+.2)*this.z,this.color=Math.random()>.5?a:s,this.twinkle=Math.random()*Math.PI*2,this.twinkleSpeed=Math.random()*.04+.01}update(){this.y-=this.speedY,this.x+=this.speedX,this.twinkle+=this.twinkleSpeed,this.currentOpacity=this.opacity*(.6+.4*Math.sin(this.twinkle)),(this.y<-10||this.x<-10||this.x>t.width+10)&&this.reset()}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2),e.fillStyle=`${this.color}${this.currentOpacity})`,e.fill()}}class l{constructor(p){this.isH=p,this.progress=Math.random(),this.speed=Math.random()*.003+.001,this.pos=Math.random()}update(){this.progress+=this.speed,this.progress>1&&(this.progress=0)}draw(){const p=t.width,h=t.height,y=p/2,v=h*.45,x=this.isH?h:p,S=this.pos;if(e.beginPath(),this.isH){const b=S*h,E=Math.abs(b-v)/h;e.moveTo(0,b),e.lineTo(p,b),e.strokeStyle=`rgba(217, 154, 38, ${.03+E*.05})`,e.lineWidth=.4+E*.4}else{const b=S*p,E=Math.abs(b-y)/p;e.moveTo(b,0),e.lineTo(y+(b-y)*.2,v),e.strokeStyle=`rgba(99, 179, 237, ${.03+E*.04})`,e.lineWidth=.3+E*.3}e.stroke()}}class d{constructor(){this.x=Math.random()*t.width,this.y=Math.random()*t.height,this.r=Math.random()*60+30,this.phase=Math.random()*Math.PI*2,this.speed=Math.random()*.005+.002,this.ax=(Math.random()-.5)*40,this.ay=(Math.random()-.5)*40}update(){this.phase+=this.speed}draw(){const p=this.x+Math.sin(this.phase)*this.ax,h=this.y+Math.cos(this.phase*.7)*this.ay,y=e.createRadialGradient(p-this.r*.3,h-this.r*.3,0,p,h,this.r);y.addColorStop(0,"rgba(217, 154, 38, 0.12)"),y.addColorStop(.5,"rgba(99, 179, 237, 0.05)"),y.addColorStop(1,"rgba(217, 154, 38, 0)"),e.beginPath(),e.arc(p,h,this.r,0,Math.PI*2),e.fillStyle=y,e.fill(),e.beginPath(),e.arc(p,h,this.r,0,Math.PI*2),e.strokeStyle="rgba(217, 154, 38, 0.12)",e.lineWidth=1,e.stroke()}}for(let m=0;m<r;m++)o.push(new c);const i=Array.from({length:12},()=>new l(!0)),u=Array.from({length:10},()=>new l(!1)),f=Array.from({length:4},()=>new d);function g(){e.clearRect(0,0,t.width,t.height),i.forEach(m=>{m.update(),m.draw()}),u.forEach(m=>{m.update(),m.draw()}),f.forEach(m=>{m.update(),m.draw()}),o.forEach(m=>{m.update(),m.draw()}),requestAnimationFrame(g)}g()}async function loadDataFromDB(){const t=i=>{try{const u=JSON.parse(localStorage.getItem(i)||"[]");return Array.isArray(u)?u:[]}catch{return[]}},e=(i,u,f)=>{if(i.status!=="fulfilled")return f;const g=i.value;return Array.isArray(g)?g:Array.isArray(g?.[u])?g[u]:Array.isArray(g?.data)?g.data:f},n=window.location.pathname.replace(/\/$/,"").toLowerCase(),o=/(?:^|\/)admin(?:\.html)?$/.test(n),r=!!(document.getElementById("latest-videos")||document.getElementById("codes-list")||document.querySelector("#generate-codes select")||o),a=!!(document.getElementById("teachersGrid")||document.getElementById("subjectsWrapper")||o),s=!!(document.getElementById("latest-videos")||document.getElementById("coursesGrid")),c=!!document.getElementById("codes-list"),l={};r&&(l.videos=fetchJsonWithTimeout(`${API_URL}/api/videos`)),a&&(l.teachers=fetchJsonWithTimeout(`${API_URL}/api/teachers`)),s&&(l.courses=fetchJsonWithTimeout(`${API_URL}/api/courses`)),c&&(l.codes=fetchJsonWithTimeout(`${API_URL}/api/codes`)),(await Promise.allSettled(Object.entries(l).map(async([i,u])=>{const f=await u;i==="videos"?(videos=e({status:"fulfilled",value:f},"videos",t("videos")),window._allVideos=videos,renderVideos(),document.getElementById("codes-list")&&populateVideoSelect()):i==="teachers"?(teachers=e({status:"fulfilled",value:f},"teachers",teachers),renderTeachers(),renderSubjects()):i==="courses"?(courses=e({status:"fulfilled",value:f},"courses",courses),window._allCourses=courses,renderVideos(),renderCoursesLibrary()):i==="codes"&&(codes=e({status:"fulfilled",value:f},"codes",t("codes")),displayCodes())}))).some(i=>i.status==="rejected")&&(console.warn("Some catalogue data could not be loaded; rendering available data."),document.getElementById("latest-videos")&&!courses.length&&!videos.length&&renderVideos(),document.getElementById("coursesGrid")&&!courses.length&&renderCoursesLibrary())}async function fetchJsonWithTimeout(t,e=15e3){const n=new AbortController,o=setTimeout(()=>n.abort(),e);try{const r=await fetch(t,{signal:n.signal,credentials:"same-origin"});if(!r.ok)throw new Error(`Request failed (${r.status}): ${t}`);return await r.json()}finally{clearTimeout(o)}}function initTheme(){const t=document.querySelectorAll(".theme-switcher");t.length>0&&(t.forEach(e=>{e.addEventListener("click",()=>{applyTheme(e.dataset.theme)})}),applyTheme(getInitialTheme()))}function applyTheme(t){document.body.classList.toggle("dark-mode",t==="dark"),localStorage.setItem("theme",t),document.querySelectorAll(".theme-switcher").forEach(n=>{n.classList.toggle("active",n.dataset.theme===t)})}function getInitialTheme(){const t=localStorage.getItem("theme");return t==="dark"||t==="light"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function updateNavbarAuth(t){const e=document.querySelector(".home-intro-cta");e&&(e.hidden=!!t);const n=document.getElementById("authActions"),o=document.getElementById("userDropdownArea"),r=document.getElementById("navUserName"),a=document.getElementById("userPoints"),s=document.getElementById("mobileAuthGuest"),c=document.getElementById("mobileAuthUser"),l=document.getElementById("mobileUserPoints"),d=document.getElementById("adminPortalNavBtn"),i=document.getElementById("adminMenuLink"),u=document.getElementById("mobileAdminLink"),f=document.getElementById("adminHeroBadge"),g=document.querySelector("header .header-left");let m=document.getElementById("navbarWalletLink");if(g&&!m){m=document.createElement("a"),m.id="navbarWalletLink",m.className="navbar-wallet-link",m.href="profile?tab=wallet",m.setAttribute("aria-label","رصيد المحفظة"),m.innerHTML='<i class="fas fa-wallet" aria-hidden="true"></i><span class="navbar-wallet-balance" id="navbarWalletBalance"></span>';const y=document.getElementById("userDropdownArea");g.insertBefore(m,y||g.firstChild)}const p=t&&(t.role==="admin"||t.phone==="01556448880"||t.phone==="01234567890"||t.isAdmin===!0),h=!!(t&&t.role==="student"&&!t.isTeacherAccount&&!t.teacherId);if(d&&(d.style.display=p?"inline-flex":"none"),i&&(i.style.display=p?"flex":"none"),u&&(u.style.display=p?"block":"none"),f&&(f.style.display=p?"block":"none"),t){if(n&&(n.style.display="none"),s&&(s.style.display="none"),c&&(c.style.display="flex"),o&&(o.style.display="block",r&&(r.textContent=t.firstName||t.name||(p?"مدير المنصة":"طالب")),a&&(a.textContent=t.balance!==void 0?t.balance:0)),m){m.style.display=h?"inline-flex":"none",m.href="profile?tab=wallet";const v=document.getElementById("navbarWalletBalance"),x=Number(t.balance||0).toLocaleString("ar-EG");v&&(v.textContent=x),m.setAttribute("aria-label",`رصيد المحفظة: ${x} جنيه`),document.querySelectorAll("#userMenu .balance-item").forEach(function(S){S.style.display="none"})}l&&(l.textContent=t.balance!==void 0?t.balance:0),(t.role==="teacher"||t.isTeacherAccount||t.teacherId)&&(document.querySelectorAll('a[href="profile"], a[href="/profile"], #userMenu a[href="profile"], #mobileAuthUser a[href="profile"], #mobileNavMenu a[href="profile"]').forEach(function(v){v.href="teacher-dashboard",v.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll('#mobileAuthUser a[href="profile"]').forEach(function(v){v.href="teacher-dashboard",v.innerHTML="📊 لوحة المعلم"}),document.querySelectorAll("#userMenu .balance-item").forEach(function(v){v.style.display="none"}));const y=document.querySelector("#mobileAuthUser .mobile-wallet-link");if(h){const v=document.getElementById("mobileAuthUser");if(v&&!y){const x=document.createElement("a");x.className="mobile-nav-link mobile-wallet-link",x.href="profile?tab=wallet",x.innerHTML='<i class="fas fa-wallet" aria-hidden="true"></i> رصيد المحفظة';const S=v.querySelector('a[href="profile"], a[href="/profile"]');v.insertBefore(x,S||v.firstChild)}}else y&&y.remove()}else m&&(m.style.display="none"),document.querySelectorAll("#mobileAuthUser .mobile-wallet-link").forEach(function(y){y.remove()}),n&&(n.style.display="flex"),s&&(s.style.display="flex"),c&&(c.style.display="none"),o&&(o.style.display="none")}function initSmartNavbar(){const t=window.location.pathname.endsWith("index.html")||window.location.pathname==="/"||window.location.pathname.endsWith("/"),e=[{id:"teachersGrid",selector:'[href*="teachersGrid"]'},{id:"subjectsWrapper",selector:'[href*="subjectsWrapper"]'},{id:"latest-videos-section",selector:'[href*="latest-videos-section"]'}];if(document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach(n=>{n.addEventListener("click",function(o){const a=this.getAttribute("href").match(/#(.+)$/);if(!a)return;const s=a[1];if(t){o.preventDefault();const c=document.getElementById(s);if(c){const l=document.querySelector("header")?.offsetHeight||70,d=c.getBoundingClientRect().top+window.scrollY-l-20;window.scrollTo({top:d,behavior:"smooth"}),setNavActive(this)}}else o.preventDefault(),window.location.href="/"})}),t){const n=document.querySelectorAll(".nav-link-item, .mobile-nav-link"),o=new IntersectionObserver(r=>{r.forEach(a=>{if(a.isIntersecting){const s=a.target.id;n.forEach(c=>{(c.getAttribute("href")||"").includes(s)&&setNavActive(c)})}})},{rootMargin:"-30% 0px -60% 0px",threshold:0});e.forEach(r=>{const a=document.getElementById(r.id);a&&o.observe(a)}),window.addEventListener("scroll",()=>{window.scrollY<100&&n.forEach(r=>{const a=r.getAttribute("href")||"";(a==="index.html"||a==="/"||a==="./")&&setNavActive(r)})},{passive:!0})}}function setNavActive(t){const e=t.getAttribute("href")||"",n=t.classList.contains("nav-link-item"),o=t.classList.contains("mobile-nav-link");n&&document.querySelectorAll(".nav-link-item").forEach(a=>a.classList.remove("active")),o&&document.querySelectorAll(".mobile-nav-link").forEach(a=>a.classList.remove("active")),t.classList.add("active");const r=e.split("#")[1]||"";r&&document.querySelectorAll(`.nav-link-item[href*="${r}"], .mobile-nav-link[href*="${r}"]`).forEach(a=>{a.classList.add("active")})}function initHeartbeat(){const t=()=>{if(document.visibilityState!=="visible")return;const e=localStorage.getItem("masar_device_id")||"";fetch(`${API_URL}/api/users/ping`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deviceId:e})}).then(async n=>{n.status===403&&(alert("❌ تم إلغاء ربط هذا الجهاز أو تم تسجيل الدخول من جهاز آخر. سيتم تسجيل خروجك الآن."),localStorage.removeItem("currentUser"),window.location.href="login")}).catch(()=>{})};t(),setInterval(t,60*1e3)}function initRealtimeSync(t){if(t.role==="admin"||t.role==="teacher")return;let e=!1;const n=async()=>{if(!(document.visibilityState!=="visible"||e)){e=!0;try{const o=await fetch(`${API_URL}/api/users/${t._id}`);if(!o.ok)return;const r=await o.json();if(!r.success||!r.user)return;const a=r.user,s=JSON.parse(localStorage.getItem("currentUser"));if(!s)return;let c=!1;const l=h=>(h||[]).map(y=>String(typeof y=="string"?y:y.videoId?._id||y.videoId||y.courseId||y._id||"")).filter(Boolean).sort(),d=JSON.stringify(l(a.subscribedVideos)),i=JSON.stringify(l(s.subscribedVideos)),u=JSON.stringify(l(a.watchedVideos)),f=JSON.stringify(l(s.watchedVideos)),g=JSON.stringify(l(a.subscribedCourses)),m=JSON.stringify(l(s.subscribedCourses)),p=d!==i||u!==f||g!==m;if((p||Number(a.contentPoints||0)!==Number(s.contentPoints||0))&&(c=!0),a.balance!==s.balance&&(c=!0),a.isBlocked!==s.isBlocked){if(a.isBlocked){localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="login";return}c=!0}if(c){const h=Object.assign({},s,a);localStorage.setItem("currentUser",JSON.stringify(h));const y=document.getElementById("userPoints"),v=document.getElementById("mobileUserPoints"),x=document.getElementById("u-content-points");if(x&&(x.textContent=`${Math.max(0,Number(a.contentPoints)||0)} نقطة`),y&&(y.textContent=a.balance!==void 0?a.balance:0),v&&(v.textContent=a.balance!==void 0?a.balance:0),p){const S=await fetch(`${API_URL}/api/videos`);S.ok&&(videos=await S.json()),renderVideos();const b=document.getElementById("student-learning-library"),E=document.getElementById("tab-my-courses");b&&E?.classList.contains("active")&&renderSubscribedVideos()}}}catch{}finally{e=!1}}};setTimeout(n,2e3),setInterval(n,60*1e3)}function showLoginFeedback(t,e="error"){const n=document.getElementById("loginFeedback");n&&(n.textContent=t,n.className=`login-feedback is-${e}`,n.hidden=!1)}function handleLogin(t){t.preventDefault();const e=document.getElementById("loginPhone").value.trim(),n=document.getElementById("loginPassword").value.trim();if(!e||!n)return showLoginFeedback("من فضلك اكتب رقم الهاتف وكلمة المرور أولاً."),!1;function o(){const s=navigator.userAgent;let c="جهاز غير معروف";s.match(/Android/i)?c="أندرويد":s.match(/iPhone|iPad|iPod/i)?c="آيفون/آيباد":s.match(/Windows/i)?c="ويندوز":s.match(/Macintosh/i)?c="ماك":s.match(/Linux/i)&&(c="لينكس");let l="متصفح غير معروف";return s.match(/Chrome|CriOS/i)?l="كروم":s.match(/Safari/i)&&!s.match(/Chrome/i)?l="سفاري":s.match(/Firefox/i)?l="فايرفوكس":s.match(/Edge/i)&&(l="إيدج"),`${c} (${l})`}const r=localStorage.getItem("masar_device_id")||"",a=o();return fetch(`${API_URL}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({phone:e,password:n,deviceId:r,deviceName:a})}).then(async s=>{const c=await s.json();if(!s.ok)throw new Error(c.message||"بيانات الدخول غير صحيحة");return c}).then(s=>{s.success?(s.deviceId&&localStorage.setItem("masar_device_id",s.deviceId),localStorage.setItem("currentUser",JSON.stringify(s.user)),s.user.role==="admin"?(showLoginFeedback("أهلاً بك يا مدير المنصة، جاري فتح لوحة التحكم...","success"),window.location.href="admin"):s.user.role==="teacher"||s.user.isTeacherAccount?window.location.href="teacher-dashboard":s.user.role==="assistant"||s.user.role==="teacher"?window.location.href="assistant-hub":(showLoginFeedback("تم تسجيل الدخول بنجاح، أهلاً بك!","success"),window.location.href="/")):showLoginFeedback(s.message||"بيانات الدخول غير صحيحة")}).catch(s=>{console.error("Login error:",s),showLoginFeedback(s.message||"تعذر الاتصال بالخادم، حاول مرة أخرى.")}),!1}function handleLogout(){fetch(`${API_URL}/api/logout`,{method:"POST",credentials:"same-origin"}).catch(()=>{}),localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="/"}function togglePasswordVisibility(t){const e=t.previousElementSibling,n=e.getAttribute("type")==="password";e.setAttribute("type",n?"text":"password"),t.textContent=n?"🙈":"👁️"}let currentStep=1;function showStep(t){const e=document.getElementById("registrationForm");if(!e)return;document.querySelectorAll(".form-step").forEach(u=>{u.classList.remove("active")}),e.querySelector(`.form-step[data-step="${t}"]`).classList.add("active"),document.querySelectorAll(".step").forEach(u=>{u.classList.toggle("active",parseInt(u.dataset.step)===t)});const n=localStorage.getItem("platformLanguage")==="en",o=Math.round(t/3*100),r=document.getElementById("register-progress-bar"),a=document.getElementById("register-progress-value"),s=document.getElementById("register-step-title"),c=n?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];r&&(r.style.width=`${o}%`),a&&(a.textContent=`${o}%`),s&&(s.textContent=c[t-1]||(n?"Create Account":"إنشاء الحساب"));const l=document.getElementById("prevBtn"),d=document.getElementById("nextBtn"),i=document.getElementById("submitBtn");l&&(l.style.display=t>1?"block":"none"),d&&(d.style.display=t<3?"block":"none"),i&&(i.style.display=t===3?"block":"none")}function nextStep(){validateStep(currentStep)&&(currentStep++,currentStep>3&&(currentStep=3),showStep(currentStep),window.scrollTo(0,0))}function previousStep(){currentStep--,currentStep<1&&(currentStep=1),showStep(currentStep),window.scrollTo(0,0)}function validateStep(t){const e=document.getElementById("registrationForm"),o=e.querySelector(`.form-step[data-step="${t}"]`).querySelectorAll("input[required], select[required]"),r=e.querySelector('input[name="educationType"]:checked'),a=r&&r.value==="university";if(t===1){if(!validateArabicNameFields(e))return!1;const s=e.querySelector('input[name="phone"]').value.trim(),c=(e.querySelector('input[name="parentPhone"]')?.value||"").trim(),l=/^01[0125]\d{8}$/;if(!l.test(s))return alert("❌ رقم الهاتف غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(a){if(c&&!l.test(c))return alert("❌ رقم هاتف ولي الأمر غير صحيح (أو اتركه فارغاً للطلاب الجامعيين)"),!1}else{if(!l.test(c))return alert("❌ رقم هاتف ولي الأمر غير صحيح. يجب أن يتكون من 11 رقماً ويبدأ بـ 010 أو 011 أو 012 أو 015"),!1;if(s===c)return alert("❌ رقم هاتف الطالب لا يمكن أن يكون متطابقاً مع رقم هاتف ولي الأمر"),!1}}if(t===2){if(!e.querySelector('select[name="governorate"]')?.value)return alert("❌ الرجاء اختيار المحافظة"),document.getElementById("governorateTrigger")?.focus(),document.getElementById("governorateDropdown")?.removeAttribute("hidden"),document.getElementById("governorateTrigger")?.setAttribute("aria-expanded","true"),!1;if(a){const c=e.querySelector('select[name="university"]')?.value,l=e.querySelector('input[name="otherUniversity"]')?.value.trim();if(!c)return alert("❌ الرجاء اختيار الجامعة"),!1;if(c==="أخرى"&&!l)return alert("❌ الرجاء كتابة اسم الجامعة"),e.querySelector('input[name="otherUniversity"]')?.focus(),!1}else{const c=e.querySelector('select[name="schoolStage"]');if(!c?.value)return alert("❌ الرجاء اختيار المرحلة الدراسية"),c?.focus(),!1;const l=e.querySelector('select[name="grade"]');if(!l||!l.value)return alert("❌ الرجاء اختيار الصف الدراسي"),!1}}for(let s of o)if(!(a&&s.name==="parentPhone")&&!(a&&s.closest("#schoolFieldsContainer"))&&!(!a&&s.closest("#universityFieldsContainer"))&&!(s.disabled||s.getClientRects().length===0)&&!s.value)return alert("❌ الرجاء ملء جميع الحقول المطلوبة"),!1;if(t===3){const s=e.querySelector('input[name="password"]').value,c=e.querySelector('input[name="confirmPassword"]').value;if(s!==c)return alert("❌ كلمة المرور وتأكيدها غير متطابقين"),!1;if(s.length<6)return alert("❌ كلمة المرور يجب أن تكون 6 أحرف على الأقل"),!1}return!0}function validateArabicNameFields(t){const e=[...t.querySelectorAll("[data-arabic-name]")],n=/^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;for(const o of e){const r=o.value.trim().replace(/\s+/g," ");o.value=r;const a=r.split(" ").filter(Boolean),s=!!r&&n.test(r)&&(a.length===3||a.length===4)&&a.every(c=>c.length>=2);if(o.classList.toggle("input-language-error",!s&&!!r),o.setAttribute("aria-invalid",String(!s&&!!r)),!s)return alert("❌ اكتب الاسم الكامل بالعربية من ثلاث أو أربع كلمات، بدون أرقام أو حروف إنجليزية."),o.focus(),!1}return!0}function initArabicNameInputs(){document.querySelectorAll("[data-arabic-name]").forEach(t=>{t.addEventListener("input",()=>{const e=/[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(t.value),n=t.value.trim().split(/\s+/).filter(Boolean).length>4,o=e||n;t.classList.toggle("input-language-error",o),t.setAttribute("aria-invalid",String(o)),t.title=e?"اكتب الاسم باللغة العربية فقط":n?"اكتب الاسم الثلاثي أو الرباعي":""})})}function initSearchableGovernorateSelect(){const t=document.getElementById("governoratePicker"),e=document.getElementById("governorateSelect"),n=document.getElementById("governorateTrigger"),o=document.getElementById("governorateSelectedLabel"),r=document.getElementById("governorateDropdown"),a=document.getElementById("governorateSearch"),s=document.getElementById("governorateOptions");if(!t||!e||!n||!o||!r||!a||!s)return;const c=u=>String(u||"").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").toLocaleLowerCase("ar").trim(),l=[...e.options].filter(u=>u.value),d=u=>{const f=c(u),g=l.filter(m=>c(m.textContent).includes(f));if(s.replaceChildren(),!g.length){const m=document.createElement("div");m.className="search-select-empty",m.textContent="لا توجد محافظة بهذا الاسم",s.appendChild(m);return}g.forEach(m=>{const p=document.createElement("button");p.type="button",p.className="search-select-option",p.setAttribute("role","option"),p.setAttribute("aria-selected",String(e.value===m.value)),p.textContent=m.textContent,p.addEventListener("click",()=>{e.value=m.value,o.textContent=m.textContent,n.setAttribute("aria-label",m.textContent),e.dispatchEvent(new Event("change",{bubbles:!0})),i()}),s.appendChild(p)})},i=()=>{r.hidden=!0,n.setAttribute("aria-expanded","false")};n.addEventListener("click",()=>{const u=r.hidden;r.hidden=!u,n.setAttribute("aria-expanded",String(u)),u&&(a.value="",d(""))}),a.addEventListener("input",()=>d(a.value)),a.addEventListener("keydown",u=>{u.key==="Escape"&&(i(),n.focus()),u.key==="ArrowDown"&&s.querySelector(".search-select-option")?.focus()}),e.addEventListener("change",()=>{const u=l.find(f=>f.value===e.value);o.textContent=u?.textContent||"اختر محافظتك",n.setAttribute("aria-label",u?.textContent||"اختر المحافظة")}),document.addEventListener("click",u=>{t.contains(u.target)||i()}),d("")}function selectRegisterStage(t){document.querySelectorAll("#stageCardsGrid .stage-option-card").forEach(r=>{const a=r.dataset.stage===t;r.classList.toggle("active",a),r.setAttribute("aria-pressed",a?"true":"false")});const e=document.getElementById("eduRadioSchool"),n=document.getElementById("eduRadioUniversity"),o=document.getElementById("schoolStageSelect");if(t==="university"){n&&(n.checked=!0),o&&(o.value=""),onSchoolStageChange(""),onEducationTypeChange("university");return}e&&(e.checked=!0),onEducationTypeChange("school"),o&&(o.value=t),onSchoolStageChange(t)}window.selectRegisterStage=selectRegisterStage;function selectRegisterGrade(t){const e=document.getElementById("gradeSelect");e&&(e.value=t),document.querySelectorAll("#gradePillsGrid .grade-pill-btn").forEach(n=>{const o=n.dataset.grade===t;n.classList.toggle("active",o),n.setAttribute("aria-pressed",o?"true":"false")}),updateSectionVisibility()}window.selectRegisterGrade=selectRegisterGrade;function onSchoolStageChange(t){const e=document.getElementById("gradeSelect"),n=document.getElementById("schoolGradeRow"),o=document.getElementById("schoolStageSelect"),r=document.getElementById("gradePillsGrid");if(!e||!n||!o)return;const s={prep:["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي"],secondary:["الصف الأول الثانوي","الصف الثاني الثانوي","الصف الثالث الثانوي"]}[t]||[];e.replaceChildren(new Option("اختر الصف الدراسي","")),s.forEach(c=>e.add(new Option(c,c))),e.value="",e.disabled=!s.length,e.required=!1,n.style.display=s.length?"":"none",r&&(r.innerHTML=s.map(c=>`
            <button type="button" class="grade-pill-btn" data-grade="${escapeCardHtml(c)}" onclick="selectRegisterGrade('${escapeCardHtml(c)}')" aria-pressed="false">${escapeCardHtml(c)}</button>
        `).join("")),o.setAttribute("aria-invalid","false"),updateSectionVisibility()}function onEducationTypeChange(t){const e=t==="university",n=document.getElementById("eduCardSchool"),o=document.getElementById("eduCardUniversity"),r=document.getElementById("schoolFieldsContainer"),a=document.getElementById("universityFieldsContainer"),s=document.getElementById("gradeSelect"),c=document.getElementById("schoolStageSelect"),l=document.querySelector('#sectionGroup select[name="section"]'),d=document.querySelector('select[name="secondLanguage"]'),i=document.getElementById("parentPhoneInput"),u=document.getElementById("parentPhoneLabel"),f=document.getElementById("parentPhoneHelp");n&&o&&(n.classList.toggle("active",!e),o.classList.toggle("active",e)),r&&a&&(r.style.display=e?"none":"block",a.style.display=e?"block":"none");const g=!!document.getElementById("stageCardsGrid");c&&(c.required=!e&&!g),s&&(s.required=!e&&!g&&!!c?.value,s.disabled=e||!c?.value),l&&(l.required=!e),d&&(d.required=!e);const m=document.getElementById("universitySelect");if(m&&(m.required=e),e)updateOtherUniversityRow();else{const p=document.getElementById("otherUniversityInput");p&&(p.required=!1)}updateSectionVisibility(),i&&u&&(i.required=!e,u.textContent=e?"رقم هاتف ولي الأمر (اختياري للجامعيين)":"رقم هاتف ولي الأمر*",f&&(f.style.display=e?"block":"none"))}function updateOtherUniversityRow(){const t=document.getElementById("universitySelect")?.value,e=document.getElementById("otherUniversityRow"),n=document.getElementById("otherUniversityGroup"),o=document.getElementById("otherUniversityInput"),r=t==="أخرى";n&&(n.style.display=r?"block":"none"),o&&(o.required=r),e&&(e.style.display=r?"":"none")}function onUniversityChange(t){updateOtherUniversityRow(),t==="أخرى"&&document.getElementById("otherUniversityInput")?.focus()}function onApplicantTypeChange(t){const e=t==="teacher",n=t==="professor",o=t==="company";["chipProviderTeacher","chipProviderProfessor","chipProviderCompany"].forEach(y=>{const v=document.getElementById(y);v&&v.classList.remove("active")}),e&&document.getElementById("chipProviderTeacher")?.classList.add("active"),n&&document.getElementById("chipProviderProfessor")?.classList.add("active"),o&&document.getElementById("chipProviderCompany")?.classList.add("active");const r=document.getElementById("professorFieldsGroup"),a=document.getElementById("companyFieldsGroup"),s=document.getElementById("teacherSubjectGroup"),c=document.getElementById("customSpecialtyGroup"),l=document.getElementById("teacherGradeFieldset"),d=document.getElementById("higherGradeFieldset"),i=document.getElementById("applicantNameLabel"),u=document.getElementById("applicantNameHelp"),f=document.getElementById("applicantPhotoLabel"),g=document.getElementById("applicantPhotoHelp"),m=document.getElementById("customSpecialtyLabel"),p=document.getElementById("customSpecialtyInput"),h=document.getElementById("higherGradeLegend");r&&(r.style.display=n?"block":"none"),a&&(a.style.display=o?"block":"none"),s&&(s.style.display=e?"block":"none"),c&&(c.style.display=e?"none":"block"),l&&(l.style.display=e?"block":"none"),d&&(d.style.display=e?"none":"block"),e?(i&&(i.textContent="الاسم الرباعي *"),u&&(u.textContent="يمكن كتابة الاسم بالعربية أو الإنجليزية."),f&&(f.textContent="صورة شخصية واضحة *"),g&&(g.textContent="صورة حديثة وواضحة للوجه. تُرسل للإدارة فقط ولن تظهر تلقائياً.")):n?(i&&(i.textContent="الاسم الأكاديمي (ثلاثي أو رباعي) *"),u&&(u.textContent="الاسم الأكاديمي كما يظهر لطلاب الجامعة."),f&&(f.textContent="صورة شخصية أكاديمية *"),g&&(g.textContent="صورة رسمية لائقة لعضو هيئة التدريس."),m&&(m.textContent="المقرر الجامعي أو التخصص الأكاديمي *"),p&&(p.placeholder="مثال: هياكل بيانات وخوارزميات، تشريح وباثولوجي، فيزياء جوامد..."),h&&(h.textContent="الفرق الدراسية المستهدفة *")):o&&(i&&(i.textContent="اسم المسؤول / المفوض للشركة *"),u&&(u.textContent="اسم الشخص الممثل للشركة أو المركز التدريبي."),f&&(f.textContent="شعار الشركة أو المركز (Logo) *"),g&&(g.textContent="ارفع لوجو الشركة بجودة واضحة (PNG/JPG)."),m&&(m.textContent="مجال وتخصص الكورسات والتدريب *"),p&&(p.placeholder="مثال: تطوير البرمجيات والذكاء الاصطناعي، لغات وترجمة، إدارة أعمال..."),h&&(h.textContent="المستويات المستهدفة للكورسات *"))}function setRegistrationType(t,e){const n=t==="teacher",o=document.getElementById("registrationForm"),r=document.getElementById("teacherApplicationForm"),a=document.querySelector(".register-progress"),s=document.querySelector(".steps-indicator"),c=document.querySelector(".form-subtitle");!o||!r||(o.hidden=n,r.hidden=!n,a&&(a.hidden=n),s&&(s.hidden=n),c&&(c.textContent=n?"انضم كشريك تعليمي في المنصة":"إنشاء حساب جديد"),document.querySelectorAll(".registration-type").forEach(l=>{const d=l===e;l.classList.toggle("active",d),l.setAttribute("aria-selected",String(d))}))}function showRegistrationMessage(t,e="success"){return window.Swal?window.Swal.fire({icon:e,title:e==="success"?"تم بنجاح":"تعذر الإرسال",text:t,confirmButtonText:"حسنًا"}):(alert(t),Promise.resolve())}async function handleTeacherApplication(t){t.preventDefault();const e=t.currentTarget,n=e.querySelector('input[name="applicantType"]:checked'),o=n?n.value:"teacher",r=o==="teacher",a=o==="professor",s=o==="company",c=e.elements.fullName.value.trim().replace(/\s+/g," ");let l="",d="",i="",u="",f=[];r?(l=e.elements.subject?.value||"",f=Array.from(e.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(b=>b.value)):a?(i=e.elements.profTitle?.value||"دكتور",d=e.elements.profOrganization?.value.trim()||"",l=e.elements.customSpecialty?.value.trim()||"",f=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(b=>b.value),f.length||(f=["جميع الفرق الدراسية"])):s&&(i="شركة / أكاديمية",d=e.elements.companyName?.value.trim()||c,u=e.elements.companyWebsite?.value.trim()||"",l=e.elements.customSpecialty?.value.trim()||"",f=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(b=>b.value),f.length||(f=["مسارات مهنية","جميع المستويات"]));const g=e.elements.phone.value.trim(),m=e.elements.whatsapp.value.trim(),p=e.elements.email.value.trim().toLowerCase(),h=e.elements.photo.files[0],y=/^01[0125]\d{8}$/,v=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/,x=/^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u,S=e.querySelector('button[type="submit"]');if(!x.test(c))return showRegistrationMessage("اكتب الاسم بحروف عربية أو إنجليزية صحيحة.","error"),e.elements.fullName.focus(),!1;if(r&&c.split(" ").filter(Boolean).length<4)return showRegistrationMessage("اكتب الاسم الرباعي بحروف عربية أو إنجليزية فقط.","error"),e.elements.fullName.focus(),!1;if(a&&(!d||!l))return showRegistrationMessage("الرجاء كتابة اسم الجامعة والكلية والمقرر الجامعي.","error"),!1;if(s&&(!d||!l))return showRegistrationMessage("الرجاء كتابة اسم الشركة أو الأكاديمية ومجال الكورسات.","error"),!1;if(r&&(!l||!f.length))return showRegistrationMessage("اختر المادة الدراسية ومرحلة واحدة على الأقل.","error"),!1;if(!y.test(g)||!y.test(m))return showRegistrationMessage("أدخل رقم هاتف ورقم واتساب مصريين صحيحين.","error"),!1;if(!v.test(p))return showRegistrationMessage("اكتب بريداً إلكترونياً صحيحاً لاستلام بيانات الدخول.","error"),e.elements.email.focus(),!1;if(!h||!["image/jpeg","image/png","image/webp"].includes(h.type))return showRegistrationMessage("ارفع صورة أو شعار واضح بصيغة JPG أو PNG أو WEBP.","error"),!1;if(h.size>8*1024*1024)return showRegistrationMessage("حجم الصورة يجب ألا يتجاوز 8 ميجابايت.","error"),!1;try{S&&(S.disabled=!0,S.dataset.originalText=S.innerHTML,S.innerHTML='<i class="ti ti-loader-2"></i> جارٍ إرسال الطلب...');const b=new FormData;b.append("applicantType",o),b.append("fullName",c),b.append("subject",l),b.append("organization",d),b.append("title",i),b.append("website",u),f.forEach(T=>b.append("grades",T)),b.append("phone",g),b.append("whatsapp",m),b.append("email",p),b.append("photo",h);const E=await fetch(`${API_URL}/api/teacher-applications`,{method:"POST",body:b}),I=await E.json().catch(()=>({}));if(!E.ok||!I.success)throw new Error(I.message||"تعذر إرسال طلب الانضمام.");e.reset(),await showRegistrationMessage(I.message,"success"),setRegistrationType("student",document.querySelector(".registration-type"))}catch(b){showRegistrationMessage(b.message||"تعذر الاتصال بالخادم. حاول مرة أخرى.","error")}finally{S&&(S.disabled=!1,S.innerHTML=S.dataset.originalText||'<i class="ti ti-send"></i> إرسال طلب الانضمام')}return!1}function handleRegister(t){if(t.preventDefault(),!validateStep(1)||!validateStep(2)||!validateStep(3))return!1;const e=t.target,n=e.querySelector('input[name="educationType"]:checked'),o=n?n.value:"school",r=o==="university",a=e.querySelector('input[name="username"]').value,s=e.querySelector('input[name="password"]').value,c=e.querySelector('input[name="fullName"]').value.trim().replace(/\s+/g," "),l=c.split(" ").filter(Boolean),[d,i,u,f]=l.length===3?[l[0],"","",l.slice(1).join(" ")]:l,g=e.querySelector('input[name="birthDate"]').value,m=e.querySelector('input[name="phone"]').value,p=e.querySelector('input[name="parentPhone"]')?.value||"",h=e.querySelector('input[name="nationalId"]').value,y=e.querySelector('select[name="governorate"]').value;let v="",x="",S="",b="";r?(b=e.querySelector('select[name="university"]')?.value||"",b==="أخرى"&&(b=e.querySelector('input[name="otherUniversity"]')?.value.trim()||"أخرى"),v="طالب جامعي"):(v=e.querySelector('select[name="grade"]')?.value||"",x=e.querySelector('select[name="section"]')?.value||"",S=e.querySelector('select[name="secondLanguage"]')?.value||"");const E={username:a,fullName:c,firstName:d,secondName:i,thirdName:u,lastName:f,birthDate:g,phone:m,parentPhone:p,nationalId:h,governorate:y,grade:v,section:x,secondLanguage:S,password:s,educationType:o,university:b};return fetch(`${API_URL}/api/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(E)}).then(I=>I.json()).then(I=>{I.success?(alert("✅ تم إنشاء الحساب بنجاح!"),localStorage.setItem("currentUser",JSON.stringify(I.user)),window.location.href="/"):alert("❌ خطأ: "+I.message)}).catch(I=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(I)}),!1}function updateSectionVisibility(){const t=document.getElementById("gradeSelect"),e=document.getElementById("sectionGroup"),n=e?e.querySelector('select[name="section"]'):null;if(!t||!e||!n)return;const o=document.querySelector('select[name="secondLanguage"]'),r=document.getElementById("secondLanguageGroup");if(document.querySelector('input[name="educationType"]:checked')?.value==="university"){n.required=!1,o&&(o.required=!1);return}if(!t.value){e.style.display="none",n.required=!1,n.value="",r&&(r.style.display="none"),o&&(o.required=!1,o.value="");return}r&&(r.style.display=""),o&&(o.required=!0),["الصف الأول الإعدادي","الصف الثاني الإعدادي","الصف الثالث الإعدادي","الصف الأول الثانوي"].includes(t.value)?(e.style.display="none",n.required=!1,n.value=""):(e.style.display="block",n.required=!0)}document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("nationalId"),e=document.getElementById("birthDate");!t||!e||t.addEventListener("input",n=>{let o=n.target.value;if(o=o.replace(/[٠-٩]/g,r=>"٠١٢٣٤٥٦٧٨٩".indexOf(r)),o=o.replace(/\D/g,""),n.target.value=o,o.length===14){const r=o[0],a=o.substring(1,3),s=o.substring(3,5),c=o.substring(5,7);let l="";if(r==="2")l="19"+a;else if(r==="3")l="20"+a;else{alert("❌ رقم قومي غير صحيح (القرن يجب أن يبدأ بـ 2 أو 3)");return}e.value=`${l}-${s}-${c}`}else e.value=""})});function initMasarChatbot(t){if(document.getElementById("masarChatbotBtn"))return;const e=window.location.pathname.toLowerCase();if(e.includes("/admin")||e.includes("/watch"))return;if(!document.getElementById("masarChatbotStyles")){const u=document.createElement("style");u.id="masarChatbotStyles",u.textContent=`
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
    `;const o=document.createElement("div");o.className="masar-chatbot-window",o.id="masarChatbotWindow";const r=t?t.firstName:"طالبنا العزيز",a=String(r).replace(/[<>]/g,"");window.masarChatHistory=[],o.innerHTML=`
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
                أهلاً بك يا <b>${a}</b> في منصة EDGE Academy! 🤖✨<br>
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
    `,document.body.appendChild(n),document.body.appendChild(o),n.addEventListener("click",u=>{u.stopPropagation();const f=o.classList.toggle("active"),g=document.getElementById("edgeRobotBubble");g&&(g.textContent=f?"إغلاق المساعد ✕":"مساعد EDGE الذكي 💬"),f&&setTimeout(()=>{const m=document.getElementById("chatbotInput");m&&m.focus()},100)});const s=document.getElementById("chatbotCloseBtn");s&&s.addEventListener("click",u=>{u.stopPropagation(),o.classList.remove("active");const f=document.getElementById("edgeRobotBubble");f&&(f.textContent="مساعد EDGE الذكي 💬")});const c=o.querySelector("#chatbotForm"),l=o.querySelector("#chatbotInput"),d=o.querySelector("#chatbotSendBtn");function i(u){if(u&&(u.preventDefault&&u.preventDefault(),u.stopPropagation&&u.stopPropagation()),!l)return;const f=String(l.value||"").trim();f&&(l.value="",sendBotMessage(f))}c&&c.addEventListener("submit",i),d&&d.addEventListener("click",i),l&&l.addEventListener("keydown",u=>{u.key==="Enter"&&(u.preventDefault(),i(u))}),document.addEventListener("click",u=>{if(o.classList.contains("active")&&!o.contains(u.target)&&!n.contains(u.target)){o.classList.remove("active");const f=document.getElementById("edgeRobotBubble");f&&(f.textContent="مساعد EDGE الذكي 💬")}})}window.sendFaqRequest=function(t){typeof sendBotMessage=="function"&&sendBotMessage(t)},window.handleBotSendMessage=function(t){t&&t.preventDefault&&t.preventDefault();const e=document.getElementById("chatbotInput");if(!e)return;const n=String(e.value||"").trim();n&&(e.value="",sendBotMessage(n))};async function sendBotMessage(t){const e=document.getElementById("chatbotInput"),n=document.getElementById("chatbotSendBtn")||document.querySelector("#chatbotForm button");if(!t)return;appendChatMessage(t,"user"),window.masarChatHistory=[...window.masarChatHistory||[],{role:"user",content:t}].slice(-10);const o=appendChatMessage("روبوت EDGE يفكر... 🤖","bot typing"),r=String(t).trim().toLowerCase();if(/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(r)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. أنا هنا لمساعدتك في أي سؤال عن الكورسات، المحاضرات، الامتحانات، وشحن الأكواد!","bot")},200);return}if(/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(r)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("العفو يا بطل! 🚀✨ أنا في خدمتك دايماً وأتمنى لك درجات ممتازة والتفوق دائماً.","bot")},200);return}e&&(e.disabled=!0),n&&(n.disabled=!0);const a=new AbortController,s=setTimeout(()=>a.abort(),3e4);try{const c=await fetch(`${API_URL}/api/chat`,{method:"POST",signal:a.signal,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,history:window.masarChatHistory.slice(0,-1)})});clearTimeout(s);const l=await c.json().catch(()=>({}));o&&o.parentNode&&o.remove(),c.ok&&l&&l.success&&l.reply?(appendChatMessage(l.reply,"bot"),window.masarChatHistory=[...window.masarChatHistory,{role:"assistant",content:l.reply}].slice(-10)):appendChatMessage(getLocalChatFallback(t),"bot")}catch{clearTimeout(s),o&&o.parentNode&&o.remove(),appendChatMessage(getLocalChatFallback(t),"bot")}finally{e&&(e.disabled=!1,e.focus()),n&&(n.disabled=!1)}}function getLocalChatFallback(t){const e=String(t||"").toLowerCase();return/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(e)?"أهلاً بك يا بطل! 👋 أنا روبوت EDGE، مساعدك الذكي في منصة EDGE Academy.. اسألني عن أي حاجة تحتاجها!":/(نكت|نكتة|اضحك|ضحكني)/.test(e)?"مرة طالب قال للمدرس: ينفع أتعلم من غير ما أذاكر؟ قاله: ينفع، بس النتيجة مش هتتعلم معاك 😄":/(كود|شحن|تفعيل)/.test(e)?"لتفعيل كود محاضرة، افتح صفحة الكورسات ثم اختَر المحاضرة وأدخل كود الشحن في الحقل المخصص.":/(امتحان|اختبار|درجات)/.test(e)?"هتلاقي كافة الامتحانات المتاحة في قسم «الامتحانات» في القائمة العلوية.":/(دعم|فني|تواصل|واتس)/.test(e)?"يمكنك التواصل مع الدعم الفني عبر زر الواتساب أو رقم الدعم الموجود أسفل الصفحة الرئيسية.":"أنا روبوت EDGE، مساعدك الذكي! جاهز لمساعدتك في الكورسات والامتحانات وأكواد المنصة، اسألني في أي وقت 🤖✨"}function appendChatMessage(t,e){const n=document.getElementById("chatbotMessages");if(!n)return;const o=document.createElement("div");return o.className=`chat-msg ${e}`,o.innerHTML=String(t||"").replace(/\n/g,"<br>"),n.appendChild(o),n.scrollTop=n.scrollHeight,o}function getBotRuleResponse(t){const e=t.toLowerCase().trim();return e.includes("كود")||e.includes("شحن")||e.includes("اشحن")||e.includes("تفعيل")?`لشحن أكواد السنتر وتفعيل الكورسات بحسابك، يرجى اتّباع الآتي [16]:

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

        نحن متواجدون لخدمتك ومساعدتك دائماً 💚!`:'عذراً يا بطل، لم أفهم سؤالك بدقة 🧠. يمكنك تجربة اختيار أحد الأسئلة الجاهزة المخصصة بالبطاقات العلوية، أو التواصل المباشر مع الدعم الفني للمنصة عبر واتساب على الرقم <b style="color:#dda852;">01556448880</b> وسنقوم بحل مشكلتك فوراً [11]!'}async function loadHomeBanners(){const t=document.getElementById("heroSlidesTrack"),e=document.getElementById("heroPrev"),n=document.getElementById("heroNext"),o=document.getElementById("heroPagination"),r=document.getElementById("main-hero-area"),a=document.querySelector(".home-intro-scroll");if(!(!t||!r)){r.hidden=!0,a&&(a.hidden=!0),e&&(e.style.display="none"),n&&(n.style.display="none"),o&&o.replaceChildren();try{const s=await fetchJsonWithTimeout(`${API_URL}/api/banners`,5e3),c=s.success&&Array.isArray(s.banners)?s.banners:[];if(!c.length){t.replaceChildren();return}let l="",d="";c.forEach((i,u)=>{const f=u===0?"active":"",g=i.link?`style="cursor: pointer;" onclick="window.open('${i.link}', '_blank')"`:"",m=resolveImg(i.imagePath);l+=`
                <div class="hero-slide hero-slide--img ${f}" ${g} style="background-image: url('${m}'); position: absolute; inset: 0; transition: opacity 0.7s ease; opacity: ${u===0?"1":"0"}; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; width: 100% !important; height: 100% !important;">
                    ${i.title?`<div class="hero-banner-caption">${i.title}</div>`:""}
                </div>
            `,d+=`<span class="hp-dot ${u===0?"active":""}" onclick="goToHeroSlide(${u})"></span>`}),t.innerHTML=l,o&&(o.innerHTML=d),r.hidden=!1,a&&(a.hidden=!1),c.length>1&&(e&&(e.style.display="flex"),n&&(n.style.display="flex"),startAutoHeroSlider())}catch(s){console.error("Error loading home banners:",s)}}}window.heroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=(currentHeroSlideIdx+t+e.length)%e.length,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())},window.goToHeroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=t,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())};function updateHeroDots(){document.querySelectorAll(".hp-dot").forEach((e,n)=>{e.classList.toggle("active",n===currentHeroSlideIdx)})}function startAutoHeroSlider(){heroSliderTimer&&clearInterval(heroSliderTimer),heroSliderTimer=setInterval(()=>{window.heroSlide(1)},5e3)}function resetHeroTimer(){heroSliderTimer&&(clearInterval(heroSliderTimer),startAutoHeroSlider())}async function loadViolationsFromDB(){if(document.getElementById("violations-list"))try{const n=await(await fetch(`${API_URL}/api/security/reports`)).json();n.success&&(violations=n.reports||[],displayViolations())}catch(e){console.error("Error fetching security reports:",e)}}function displayViolations(){const t=document.getElementById("violations-list");if(!t)return;if(t.innerHTML=`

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

        `}),e+="</tbody></table></div>",t.innerHTML+=e}async function unlockStudentVideo(t,e,n){if(confirm("تأكيد إلغاء الحظر وإعادة السماح بمشاهدة الفيديو لهذا الطالب؟")){n&&(n.disabled=!0,n.textContent="جاري الفتح...");try{const r=await(await fetch(`${API_URL}/api/security/unlock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentPhone:t,videoId:e})})).json();r.success?(alert("✅ تم فتح حظر الفيديو بنجاح، بإمكان الطالب إعادة تحميل الصفحة والتشغيل الآن!"),loadViolationsFromDB()):(alert("❌ خطأ في إلغاء الحظر: "+(r.message||"فشلت العملية")),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو"))}catch{alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم"),n&&(n.disabled=!1,n.textContent="🔑 إلغاء الحظر وتفعيل الفيديو")}}}async function clearAllViolations(){if(confirm("تأكيد مسح كافة سجلات الاختراقات المرصودة نهائياً؟"))try{(await(await fetch(`${API_URL}/api/security/reports`,{method:"DELETE"})).json()).success&&(alert("✅ تم مسح السجل الأمني بنجاح."),loadViolationsFromDB())}catch(t){console.error(t)}}function renderVideos(){const t=document.getElementById("latest-videos"),e=document.getElementById("latest-videos-section");if(!t)return;const n=JSON.parse(localStorage.getItem("currentUser")),o=getCatalogueGrade(n),r=(courses||[]).filter(i=>i.hidden||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),a=(videos||[]).filter(i=>i.courseId||i.hidden===!0||i.hidden==="true"||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),s=[...r.map(i=>({...i,_isStandaloneVideo:!1})),...a.map(i=>({...i,_isStandaloneVideo:!0}))];if(s.length===0){e&&(e.style.display="block"),t.innerHTML='<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">لا توجد كورسات متاحة لهذا الاختيار حالياً.</p>';return}e&&(e.style.display="block");const c=n?(n.subscribedCourses||[]).map(i=>typeof i=="string"?i:String(i.courseId||i._id||"")).filter(Boolean):[],l=n?(n.subscribedVideos||[]).map(i=>String(typeof i=="string"?i:i.videoId?._id||i.videoId||i._id||"")).filter(Boolean):[],d=n&&(n.role==="admin"||n.isAdmin===!0);t.innerHTML=s.map((i,u)=>{const f=String(i._id),g=i._isStandaloneVideo===!0,m=g?l.includes(f):c.includes(f),p=i.isFreeOpen===!0||i.isFreeOpen==null&&i.requiresCode!==!0&&(i.price==null||Number(i.price)===0),h=g?`watch?videoId=${f}&code=ALREADY_SUBSCRIBED`:`course-view?id=${f}`,y=g?`javascript:watchVideo('${f}')`:m?h:`course-view?id=${f}&activate=1`,v=p?"مجاني":i.price>0?`${i.price} جنية`:"مجاني بكود",x=p?"course-price-badge-overlay free":"course-price-badge-overlay",S=g?`<a href="javascript:watchVideo('${f}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${m||p||d?"مشاهدة المحاضرة":"الاشتراك في المحاضرة"}</a>`:`<a href="${h}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">الدخول للكورس</a>`;let b;p?b=`<a href="${g?`javascript:watchVideo('${f}')`:h}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${g?m?"مشاهدة المحاضرة":"الاشتراك مجاناً":"مشاهدة الكورس مجاناً !"}
            </a>`:m||!g&&d?b=`<a href="${g?`javascript:watchVideo('${f}')`:h}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${g?"مشاهدة المحاضرة":"الدخول للكورس"}
            </a>`:b=`<a href="${y}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${g?"الاشتراك في المحاضرة !":"الإشتراك في الكورس !"}
            </a>`;const E=i.teacherName||teachers.find(L=>L._id===i.teacherId)?.name||"",I=i.teacherSubject||teachers.find(L=>L._id===i.teacherId)?.subjectAr||"",T=E?`<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(E)}${I?` <span>· ${escapeCardHtml(I)}</span>`:""}</div>`:"",w=g?'<span class="course-content-count"><i class="fas fa-play-circle"></i> محاضرة منفصلة</span>':i.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${i.videoCount} محاضرة</span>`:"",$=formatCardDate(g&&i.startDate||i.createdAt),k=String(i.description||"").trim();return`
            <div class="course-card course-card-featured" data-course-index="${u}" onclick="${g?"":`location.href='${h}'`}">
                <div class="course-thumb-wrap">
                    <span class="${x}">${v}</span>
                    <img src="${resolveImg(i.imagePath||i.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(i.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(i.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(i.title)}</h3>
                    ${T}
                    ${k?`<p class="course-description">${escapeCardHtml(k)}</p>`:""}
                    <div class="course-info-row">
                        ${w}
                        ${$?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${$}</span>`:""}
                    </div>
                    <div class="course-price course-price-prominent">${v}</div>
                    <div class="course-btns">${p||m||d?S:b}</div>
                </div>
            </div>
        `}).join(""),setupLatestCourseCarousel(t)}window.scrollLatestCourses=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card"));if(!n.length)return;const o=Number(e.dataset.activeCourseIndex||0),r=Math.max(0,Math.min(n.length-1,o+Number(t||0)));scrollLatestCourseTo(r)};function setupLatestCourseCarousel(t){const e=document.getElementById("latestVideosDots"),n=Array.from(t.querySelectorAll(".course-card, .video-card"));if(!e)return;t.dataset.activeCourseIndex="0",e.innerHTML=n.map((r,a)=>`<button type="button" class="course-carousel-dot ${a===0?"active":""}" aria-label="الكورس ${a+1}" onclick="scrollLatestCourseTo(${a})"></button>`).join("");let o;t.onscroll=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(()=>{const r=t.getBoundingClientRect().left+t.clientWidth/2;let a=0,s=1/0;n.forEach((c,l)=>{const d=c.getBoundingClientRect(),i=Math.abs(d.left+d.width/2-r);i<s&&(s=i,a=l)}),setLatestCourseDot(a)})}}function setLatestCourseDot(t){const e=document.getElementById("latest-videos");e&&(e.dataset.activeCourseIndex=String(t)),document.querySelectorAll("#latestVideosDots .course-carousel-dot").forEach((n,o)=>{const r=o===t;n.classList.toggle("active",r),n.setAttribute("aria-current",r?"true":"false")})}window.scrollLatestCourseTo=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),r=n[o];if(!r)return;setLatestCourseDot(o);const a=r.offsetLeft+r.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:a-s,behavior:"smooth"})};let _coursesLibraryData=[],_coursesLibraryTeacherFilter="all";function renderCoursesLibrary(){if(!document.getElementById("coursesGrid"))return;const e=JSON.parse(localStorage.getItem("currentUser")),n=getCatalogueGrade(e);_coursesLibraryData=(courses||[]).filter(o=>o.hidden||!isAudienceVisibleToUser(o,e)?!1:!["university","professional"].includes(o.audienceType)&&n&&o.grades&&o.grades.length>0?o.grades.includes(n):!0),_buildTeacherChips(),applyCoursesFilter()}function _buildTeacherChips(){const t=document.getElementById("teacherChips");if(!t)return;const e=new Map;_coursesLibraryData.forEach(r=>{r.teacherId&&!e.has(r.teacherId)&&e.set(r.teacherId,{id:r.teacherId,name:r.teacherName||teachers.find(a=>a._id===r.teacherId)?.name||"معلم",image:r.teacherImage||teachers.find(a=>a._id===r.teacherId)?.imagePath||""})});const n=`<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> الكل</button>`,o=[...e.values()].map(r=>{const a=r.image?`<img src="${resolveImg(r.image)}" onerror="this.style.display='none'">`:"";return`<button class="filter-chip" data-teacher-id="${r.id}" onclick="filterByTeacher('${r.id}', this)">${a} ${r.name}</button>`}).join("");t.innerHTML=n+o}function filterByTeacher(t,e){_coursesLibraryTeacherFilter=t,document.querySelectorAll("#teacherChips .filter-chip").forEach(n=>n.classList.remove("active")),e&&e.classList.add("active"),applyCoursesFilter()}function applyCoursesFilter(){const t=document.getElementById("coursesGrid"),e=document.getElementById("coursesResultsInfo"),n=document.getElementById("coursesSearchInput");if(!t)return;const o=n?n.value.trim().toLowerCase():"",r=JSON.parse(localStorage.getItem("currentUser")),a=r?(r.subscribedCourses||[]).map(l=>String(l.courseId||l._id||"")).filter(Boolean):[],s=r&&(r.role==="admin"||r.isAdmin===!0);let c=_coursesLibraryData;if(_coursesLibraryTeacherFilter!=="all"&&(c=c.filter(l=>l.teacherId===_coursesLibraryTeacherFilter)),o&&(c=c.filter(l=>(l.title||"").toLowerCase().includes(o)||(l.teacherName||"").toLowerCase().includes(o)||(l.description||"").toLowerCase().includes(o))),e&&(e.innerHTML=c.length>0?`عدد الكورسات: <span>${c.length}</span>`:"&nbsp;"),c.length===0){t.innerHTML='<div class="courses-empty"><i class="fas fa-search"></i><h3>لا توجد نتائج</h3><p>جرب البحث بكلمة مختلفة أو غيّر الفلتر</p></div>';return}t.innerHTML=c.map(l=>{const d=String(l._id),i=a.includes(d),u=l.isFreeOpen===!0||l.isFreeOpen==null&&l.requiresCode!==!0&&(l.price==null||Number(l.price)===0),f=`course-view?id=${d}`,g=i?f:`course-view?id=${d}&activate=1`,m=u?"مجاني":l.price>0?`${l.price} جنية`:"مجاني بكود",p=u?"course-price-badge-overlay free":"course-price-badge-overlay",h=l.teacherName||teachers.find(I=>I._id===l.teacherId)?.name||"",y=l.teacherImage||teachers.find(I=>I._id===l.teacherId)?.imagePath||"",v=h?`<div class="course-card-teacher">${y?`<img src="${resolveImg(y)}" alt="" onerror="this.style.display='none'">`:'<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(h)}</span></div>`:"",x=l.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${l.videoCount} محاضرة</span>`:"",S=formatCardDate(l.createdAt),b=String(l.description||"").trim();let E;return u||i||s?E=`<a href="${f}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> الدخول للكورس</a>`:E=`<a href="${g}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">الاشتراك في الكورس</a>`,`
        <div class="course-card course-card-featured" onclick="location.href='${f}'">
            <div class="course-thumb-wrap">
                <span class="${p}">${m}</span>
                <img src="${resolveImg(l.imagePath||l.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(l.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(l)}</div>
                <h3 class="course-title">${escapeCardHtml(l.title)}</h3>
                ${v}
                ${b?`<p class="course-description">${escapeCardHtml(b)}</p>`:""}
                <div class="course-info-row">
                    ${x}
                    ${S?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${S}</span>`:""}
                </div>
                <div class="course-price course-price-prominent">${m}</div>
                <div class="course-btns">${E}</div>
            </div>
        </div>`}).join("")}async function watchVideo(t){const e=JSON.parse(localStorage.getItem("currentUser"));if(!e){alert("يرجى تسجيل الدخول أولاً"),window.location.href="login";return}let n=(window._allVideos||[]).find(i=>String(i._id)===String(t));if(!n)try{const i=await fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),u=i.ok?await i.json():[];Array.isArray(u)&&(window._allVideos=u,n=u.find(f=>String(f._id)===String(t)))}catch(i){console.warn("Could not load video details before activation:",i)}const o=(e.subscribedVideos||[]).some(i=>String(typeof i=="object"?i.videoId?._id||i.videoId||i._id||"":i)===String(t)),r=e.role==="admin"||e.phone==="01556448880"||e.phone==="01234567890",a=(e.subscribedCourses||[]).map(i=>String(typeof i=="string"?i:i.courseId||i._id||""));if(n?.courseId){if(!r&&!a.includes(String(n.courseId))){window.location.href=`course-view?id=${encodeURIComponent(n.courseId)}&activate=1`;return}if(!r){window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`;return}}if(o||r){window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(n&&(n.price===null||n.price===void 0||Number(n.price)===0))try{const i=await fetch(`${API_URL}/api/users/${e._id}/subscribe-free`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:t})}),u=await i.json();if(i.ok&&u.success){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({title:"تم الاشتراك بنجاح!",text:"تمت إضافة المحاضرة إلى حسابك ويمكنك مشاهدتها الآن.",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(!u.requiresCode){await Swal.fire({title:"تعذّر الاشتراك",text:u.message||"حدث خطأ أثناء الاشتراك المجاني.",icon:"error"});return}}catch(i){console.error("Free subscription error:",i),await Swal.fire({title:"تعذّر الاتصال",text:"تعذّر تسجيل الاشتراك المجاني الآن.",icon:"error"});return}try{const u=await(await fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:null,videoId:t,studentId:e._id})})).json();if(u.success&&u.alreadySubscribed){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}}catch{}const c=n&&!n.courseId&&Number(n.price)>0?Math.max(1,Math.ceil(Number(n.price)*2)):0,l=await Swal.fire({title:"تفعيل المحاضرة",text:c?`أدخل كود الشحن أو افتح المحاضرة مقابل ${c} نقطة من محفظة المحتوى. رصيدك الحالي ${Number(e.contentPoints)||0} نقطة.`:"أدخل كود الشحن للاشتراك في هذه المحاضرة وتفعيلها دائماً في بروفايلك:",input:"text",inputPlaceholder:"أدخل الكود هنا",icon:"info",showCancelButton:!0,showDenyButton:c>0,confirmButtonText:"تفعيل الآن",denyButtonText:c>0?`فتح بالنقاط (${c})`:void 0,cancelButtonText:"إلغاء",confirmButtonColor:"#2ca772",cancelButtonColor:"#e74c3c",inputValidator:i=>{if(!i)return"يرجى إدخال الكود!"}});if(l.isDenied&&c>0){if(!(await Swal.fire({title:"فتح المحاضرة بالنقاط؟",text:`سيتم خصم ${c} نقطة من محفظة المحتوى، ولن تتغير نقاط Play & Study.`,icon:"question",showCancelButton:!0,confirmButtonText:"تأكيد وفتح",cancelButtonText:"إلغاء"})).isConfirmed)return;try{const u=await fetch(`${API_URL}/api/videos/${encodeURIComponent(t)}/buy-points`,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({})}),f=await u.json();if(!u.ok||!f.success){await Swal.fire({icon:"error",title:"تعذّر فتح المحاضرة",text:f.message||"حاول مرة أخرى."});return}e.contentPoints=f.contentPoints,e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.map(String).includes(String(t))||e.subscribedVideos.push(String(t)),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({icon:"success",title:"تم فتح المحاضرة",text:`رصيد نقاط المحتوى المتبقي: ${f.contentPoints} نقطة.`}),window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`}catch(u){console.error("Video points purchase error:",u),await Swal.fire({icon:"error",title:"تعذر الاتصال",text:"لم نتمكن من إتمام العملية. حاول مرة أخرى."})}return}const d=l.value;!l.isConfirmed||!d||(Swal.fire({title:"جاري التحقق...",text:"يرجى الانتظار بينما نتحقق من الكود",allowOutsideClick:!1,didOpen:()=>{Swal.showLoading()}}),fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:d.trim().toUpperCase(),videoId:t,studentId:e._id})}).then(i=>i.json()).then(i=>{i.success?(e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),Swal.fire({title:"عملية ناجحة!",text:"🎉 تم الاشتراك في المحاضرة بنجاح وتم تفعيلها في بروفايلك!",icon:"success",confirmButtonText:"ابدأ المشاهدة",confirmButtonColor:"#2ca772"}).then(()=>{const u=i.code?i.code.code:"ALREADY_SUBSCRIBED";window.location.href=`watch?videoId=${t}&code=${u}`})):Swal.fire({title:"خطأ في الكود",text:i.message,icon:"error",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}).catch(i=>{console.error(i),Swal.fire({title:"خطأ في الاتصال",text:"حدث خطأ في الاتصال بالسيرفر. يرجى المحاولة لاحقاً",icon:"warning",confirmButtonText:"حسناً",confirmButtonColor:"#e74c3c"})}))}window.subscribeVideo=function(t){return watchVideo(t)};function renderTeachers(){const t=document.getElementById("teachersGrid");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser")||"null"),n=getCatalogueGrade(e),o=e?.role==="student",r=o&&e.educationType==="university";let a=teachers.filter(c=>{const l=["teacher","professor","company"].includes(c.providerType)?c.providerType:"teacher";return o?r?l==="professor"||l==="company":l!=="teacher"?!1:!n||!Array.isArray(c.grades)||c.grades.length===0||c.grades.includes(n):!0});if(a.length===0){t.innerHTML=`
            <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); width: 100%;">
                <i class="fas fa-user-friends" style="font-size: 2.4rem; margin-bottom: 12px; color: var(--primary); opacity: 0.6;"></i>
                <p style="margin: 0; font-size: 1rem; font-weight: 700;">${r?"لا يوجد محاضرون جامعيون أو جهات تدريبية متاحة حالياً.":"لا يوجد معلمون مسجلون لمرحلتك الدراسية حالياً."}</p>
            </div>
        `;return}const s=a.map(c=>{const l=`teacher-profile?id=${encodeURIComponent(c._id)}`,d=escapeCardHtml(resolveImg(c.imagePath||c.image)||"imges/man.png"),i=escapeCardHtml(c.name||"مدرس EDGE"),u=escapeCardHtml(c.subjectAr||"مدرس المادة");return`
            <a href="${escapeCardHtml(l)}" class="teacher-card" aria-label="عرض صفحة ${i}">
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
        `}).join("");t.innerHTML=s,window.scrollTeachers=function(c){const l=t.querySelector(".teacher-card"),d=parseFloat(getComputedStyle(t).columnGap)||18,i=(l?.getBoundingClientRect().width||270)+d;t.scrollBy({left:c*i,behavior:"smooth"})}}function displayAdminTeachers(){const t=document.getElementById("teachers-list-admin");if(t){if(t.innerHTML="<h4>المعلمون المضافون</h4>",teachers.length===0){t.innerHTML+="<p>لا يوجد معلمون.</p>";return}teachers.forEach(e=>{t.innerHTML+=`

            <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px;">

                <strong>${e.name}</strong> - ${e.subjectAr}

                <button onclick="deleteTeacher('${e._id}')" class="btn-red" style="float:left; padding:5px 10px;">حذف</button>

            </div>`})}}function handleAddTeacher(t){t.preventDefault();const e=document.getElementById("teacher-name").value,n=document.getElementById("teacher-subject").value,o=document.getElementById("teacher-bio").value,r=document.querySelectorAll('input[name="teacher-grades-check"]:checked'),a=Array.from(r).map(d=>d.value);if(a.length===0){alert("❌ يرجى اختيار صف دراسي واحد على الأقل للمعلم");return}const s=a.join(","),c=document.getElementById("teacher-image").files[0],l=new FormData;l.append("name",e),l.append("subjectAr",n),l.append("bio",o),l.append("grades",s),c&&l.append("image",c),fetch(`${API_URL}/api/teachers`,{method:"POST",body:l}).then(d=>d.json()).then(d=>{d.success?(alert("تم إضافة المعلم بنجاح"),t.target.reset(),loadDataFromDB().then(()=>displayAdminTeachers())):alert("خطأ في إضافة المعلم: "+(d.message||""))}).catch(d=>{console.error(d),alert("❌ خطأ في الاتصال بقاعدة البيانات. تأكد من تشغيل الخادم")})}function deleteTeacher(t){confirm("سيُحذف المعلم نهائيًا فقط إذا لم يكن مرتبطًا بمحتوى أو سجلات طلاب. يمكنك إخفاؤه بدلًا من ذلك. هل تريد المتابعة؟")&&fetch(`${API_URL}/api/teachers/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayAdminTeachers()):alert(e.message||"تعذّر حذف المعلم.")})}window.goToTeacherPage=function(t){window.location.href=`teacher-profile?id=${t}`};function renderSubjects(){const t=document.getElementById("subjectsWrapper"),e=document.getElementById("paginationDots");if(!t)return;Array.isArray(teachers)||(teachers=[]);let n=null;try{n=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}const o=getCatalogueGrade(n);let r=teachers;o&&(r=teachers.filter(d=>!d.grades||!Array.isArray(d.grades)||d.grades.length===0?!0:d.grades.some(i=>{if(!i)return!1;const u=i.trim();return u===o||o.includes(u)||u.includes(o)})));const a={};r.forEach(d=>{String(d.subjectAr||"").split("|").map(i=>i.trim()).filter(Boolean).forEach(i=>{a[i]=(a[i]||0)+1})});const s=Object.keys(a);if(s.length===0){const d=o?`لا توجد مواد أو معلمون مضافون حالياً لمرحلة (${o}).<br><a href="subjects.html?grade=all" style="color:var(--primary-red); font-weight:700; text-decoration:underline; display:inline-block; margin-top:10px;">استعراض جميع المواد لجميع المراحل</a>`:"لا توجد مواد دراسية مضافة حالياً. يرجى إضافة معلم مادة أولاً.";t.innerHTML=`<p style="color: var(--gray); text-align: center; width: 100%; padding: 25px 15px; font-size: 1rem;">${d}</p>`,e&&(e.innerHTML="");return}const c={الرياضيات:"fa-calculator",رياضيات:"fa-calculator","رياضيات وتفاضل":"fa-square-root-variable","تفاضل وتكامل":"fa-infinity",العلوم:"fa-flask",علوم:"fa-flask","اللغة العربية":"fa-book-open",عربي:"fa-book-open",الفيزياء:"fa-atom",فيزياء:"fa-atom",الكيمياء:"fa-vials",كيمياء:"fa-vials","اللغة الإنجليزية":"fa-language",انجليزي:"fa-language","اللغة الفرنسية":"fa-comments","اللغة الألمانية":"fa-language","اللغة الإيطالية":"fa-language",الأحياء:"fa-dna",أحياء:"fa-dna","أحياء وجيولوجيا":"fa-dna",جيولوجيا:"fa-mountain",برمجه:"fa-laptop-code",برمجة:"fa-laptop-code","حاسب آلي":"fa-computer",معلوماتية:"fa-laptop-code",تاريخ:"fa-landmark",التاريخ:"fa-landmark",جغرافيا:"fa-earth-africa",الجغرافيا:"fa-earth-africa",فلسفة:"fa-brain","الفلسفة والمنطق":"fa-brain",منطق:"fa-lightbulb","علم نفس":"fa-users-line","علم النفس والاجتماع":"fa-users-line",فرنساوي:"fa-comments"};t.innerHTML=s.map(d=>{const i=a[d],u=i===1?"معلم واحد":i===2?"معلمان":`${i} معلمين`,f=(courses||[]).filter(p=>{const h=teachers.find(x=>String(x._id)===String(p.teacherId)),y=String(p.teacherSubject||h?.subjectAr||"").split("|").map(x=>x.trim());return(["university","professional"].includes(p.audienceType)||!o||!Array.isArray(p.grades)||!p.grades.length||p.grades.includes(o))&&isAudienceVisibleToUser(p,n)&&y.includes(d)}).length,g=c[d]||"fa-book",m=`subjects?subject=${encodeURIComponent(d)}${o?`&grade=${encodeURIComponent(o)}`:""}`;return`

            <div class="subject-card" onclick="window.location.href='${m}'" style="cursor: pointer;" title="استعراض معلمي ${d}">

                <div class="subject-icon-container"><i class="fas ${g}"></i></div>
                <div class="subject-card-content">
                    <h3>${escapeCardHtml(d)}</h3>
                    <div class="subject-stats" aria-label="إحصاءات المادة">
                        <span><strong>${i}</strong><small>${u}</small></span>
                        <span><strong>${f}</strong><small>${f===1?"كورس":"كورسات"}</small></span>
                    </div>
                    <a href="${m}" class="edge-button edge-button--primary subject-view-btn" onclick="event.stopPropagation();">
                        <span>عرض الكل</span>
                        <i class="fas fa-arrow-left" aria-hidden="true"></i>
                    </a>
                </div>

            </div>

        `}).join(""),e&&(e.innerHTML=s.map((d,i)=>`<span class="dot ${i===0?"active":""}" onclick="scrollToIndex(${i})"></span>`).join("")),t.dataset.activeSubjectIndex="0";let l;t.onscroll=()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{const d=t.getBoundingClientRect().left+t.clientWidth/2,i=Array.from(t.querySelectorAll(".subject-card"));let u=0,f=1/0;i.forEach((g,m)=>{const p=g.getBoundingClientRect(),h=Math.abs(p.left+p.width/2-d);h<f&&(f=h,u=m)}),t.dataset.activeSubjectIndex=String(u),document.querySelectorAll("#paginationDots .dot").forEach((g,m)=>g.classList.toggle("active",m===u))})}}window.scrollSubjects=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card"));if(!n.length)return;const o=Number(e.dataset.activeSubjectIndex||0),r=Math.max(0,Math.min(n.length-1,o+Number(t||0)));window.scrollToIndex(r)},window.scrollToIndex=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),r=n[o];if(!r)return;e.dataset.activeSubjectIndex=String(o),document.querySelectorAll("#paginationDots .dot").forEach((c,l)=>{c.classList.toggle("active",l===o),c.setAttribute("aria-current",l===o?"true":"false")});const a=r.offsetLeft+r.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:a-s,behavior:"smooth"})};async function loadFullProfile(){let t=JSON.parse(localStorage.getItem("currentUser"));if(!t){window.location.href="login";return}try{const B=await fetch(`${API_URL}/api/users/${encodeURIComponent(t._id)}`,walletRequestOptions({cache:"no-store"})),C=B.ok?await B.json():null;C?.success&&C.user&&(t=Object.assign({},t,C.user),localStorage.setItem("currentUser",JSON.stringify(t)))}catch(B){console.warn("Could not refresh student profile from server:",B)}const e=`${t.username||"student"}@edgeacademy.edu`,n=`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(e)}&color=111827&bgcolor=ffffff&margin=10`,o=document.getElementById("student-qr-img"),r=document.getElementById("student-qr-img-tab"),a=document.getElementById("modal-qr-img"),s=document.getElementById("student-qr-code-val"),c=document.getElementById("student-qr-code-val-tab"),l=document.getElementById("modal-qr-code-val");o&&(o.src=n),r&&(r.src=n),a&&(a.src=n),s&&(s.textContent=e),c&&(c.textContent=e),l&&(l.textContent=e);const d=`${t.firstName||""} ${t.secondName||""} ${t.thirdName||""} ${t.lastName||""}`.replace(/\s+/g," ").trim()||"طالب المنصة",i=t.educationType==="university"?`طالب جامعي${t.university?` · ${t.university}`:""}`:t.grade||"غير محدد",u=document.getElementById("id-card-student-name"),f=document.getElementById("id-card-student-grade"),g=document.getElementById("id-card-student-phone");u&&(u.textContent=d),f&&(f.textContent=t.educationType==="university"?t.university||"طالب جامعي":i),g&&(g.textContent=t.phone||"غير مسجل");const m=document.getElementById("sideUserName"),p=document.getElementById("sideUserGrade"),h=document.getElementById("u-name"),y=document.getElementById("u-phone"),v=document.getElementById("u-email"),x=document.getElementById("u-grade"),S=document.getElementById("u-content-points");if(m&&(m.textContent=t.firstName||""),p&&(p.textContent=i),h&&(h.textContent=d),y&&(y.textContent=t.phone||""),v&&(t.email&&!t.email.includes("@masar.edu")?v.textContent=t.email:v.textContent=e),x&&(x.textContent=i),S&&(S.textContent=`${Math.max(0,Number(t.contentPoints)||0)} نقطة`),t.profileImage){const B=document.getElementById("profileImg");B&&(B.src=t.profileImage)}const b=document.getElementById("avatarInput");b&&!b.dataset.listenerAdded&&(b.dataset.listenerAdded="true",b.addEventListener("change",async B=>{const C=B.target.files[0];if(!C)return;const N=new FormData;N.append("avatar",C);try{const A=document.getElementById("profileImg");A&&(A.style.opacity="0.5");const M=await(await fetch(`${API_URL}/api/users/${t._id}/avatar`,{method:"POST",body:N})).json();if(M.success&&M.imagePath){t.profileImage=M.imagePath,localStorage.setItem("currentUser",JSON.stringify(t)),A&&(A.src=M.imagePath,A.style.opacity="1");const P=document.querySelector(".navbar-avatar");P&&(P.src=M.imagePath),alert("✅ تم تحديث الصورة الشخصية بنجاح!")}else alert("❌ خطأ: "+(M.message||"فشل رفع الصورة")),A&&(A.style.opacity="1")}catch(A){console.error(A),alert("❌ خطأ في الاتصال بالخادم لرفع الصورة");const q=document.getElementById("profileImg");q&&(q.style.opacity="1")}}));let I=new Set((t.watchedVideos||[]).map(B=>String(typeof B=="object"?B.videoId?._id||B.videoId||"":B)).filter(Boolean)).size,T=0,w=0;try{const C=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();if(C.success&&C.results&&C.results.length>0){T=C.results.length;const N=C.results.reduce((A,q)=>A+(q.percentage||0),0);w=Math.round(N/T),typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview(C.results)}else typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([])}catch(B){typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([]),console.error("Error loading stats:",B)}const $=document.getElementById("v-count"),k=document.getElementById("e-count"),L=document.getElementById("g-count");$&&$.setAttribute("data-target",I),k&&k.setAttribute("data-target",T),L&&L.setAttribute("data-target",w),runCircularProgress()}window.downloadStudentQR=async function(){const t=document.getElementById("student-qr-img")||document.getElementById("student-qr-img-tab");if(!t||!t.src){typeof Swal<"u"?Swal.fire("تنبيه","رمز QR غير متوفر حالياً، يرجى إعادة تحميل الصفحة.","warning"):alert("رمز QR غير متوفر حالياً");return}let e=null;try{e=JSON.parse(localStorage.getItem("currentUser")||"{}")}catch{}const n=e.username||e.firstName||"student";try{const r=await(await fetch(t.src)).blob(),a=window.URL.createObjectURL(r),s=document.createElement("a");s.href=a,s.download=`EDGE-QR-${n}.png`,document.body.appendChild(s),s.click(),document.body.removeChild(s),window.URL.revokeObjectURL(a),typeof Swal<"u"&&Swal.fire({icon:"success",title:"تم تنزيل كارت الحضور! ✅",text:"تم حفظ رمز QR بنجاح على جهازك لتسجيل حضورك في الحصص والسنتر.",timer:2500,showConfirmButton:!1})}catch{const r=document.createElement("a");r.href=t.src,r.target="_blank",r.download=`EDGE-QR-${n}.png`,r.click()}},window.openQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="flex")},window.closeQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="none")};function runCircularProgress(){const t=document.querySelectorAll(".stat-progress-item"),e=283;t.forEach(n=>{const o=n.querySelector(".counter"),r=n.querySelector(".progress"),a=+o.getAttribute("data-target");let s=0;const c=()=>{const i=a/40;s<a?(s+=i,o.innerText=Math.ceil(s),setTimeout(c,35)):o.innerText=a};c();let l=100;n.querySelector(".blue")&&(l=40),n.querySelector(".pink")&&(l=20);const d=e-a/l*e;r.style.strokeDashoffset=isNaN(d)?e:d})}window.switchTab=function(t,e){document.querySelectorAll(".profile-pane").forEach(r=>{r.classList.remove("active"),r.style.display="none"}),document.querySelectorAll(".side-item").forEach(r=>r.classList.remove("active"));const n=document.getElementById(t);n&&(n.style.display="block",setTimeout(()=>n.classList.add("active"),10),t==="tab-user"&&runCircularProgress(),t==="tab-teachers"&&renderFollowedTeachers(),(t==="tab-my-courses"||t==="tab-subs")&&renderSubscribedVideos(),t==="tab-results"&&loadStudentResults(),t==="tab-wallet"&&loadStudentWallet(),t==="tab-invoices"&&loadStudentInvoices());const o=document.querySelector('.side-item[onclick*="'+t+'"]');if(o){o.classList.add("active");const r=document.getElementById("mobileActiveTabTitle"),a=document.getElementById("mobileActiveTabIcon");if(r&&(r.textContent=o.textContent.trim()),a){const s=o.querySelector("i");s&&(a.className=s.className)}}typeof window.toggleProfileSidebar=="function"&&window.toggleProfileSidebar(!1)},window.toggleProfileSidebar=function(t){const e=document.getElementById("royalSidebar")||document.querySelector(".royal-sidebar"),n=document.getElementById("sidebarBackdrop"),o=document.getElementById("profileSidebarToggleBtn");if(!e||window.innerWidth>992)return;const r=t!==void 0?t:!e.classList.contains("open");r?(e.classList.add("open"),n?.classList.add("show"),document.body.style.overflow="hidden"):(e.classList.remove("open"),n?.classList.remove("show"),document.body.style.overflow=""),o?.setAttribute("aria-expanded",String(r))},document.addEventListener("DOMContentLoaded",()=>{if(document.querySelector(".profile-pane")){loadFullProfile();const t=document.querySelector(".side-item.active"),n=new URLSearchParams(window.location.search).get("tab")==="wallet"&&document.getElementById("tab-wallet")?"tab-wallet":"tab-user",o=document.querySelector('.side-item[onclick*="'+n+'"]')||t;o&&switchTab(n,o)}});function walletRequestOptions(t={}){const e=localStorage.getItem("token")||sessionStorage.getItem("token")||"",n=new Headers(t.headers||{});return e&&n.set("Authorization",`Bearer ${e}`),{...t,credentials:"same-origin",headers:n}}function walletEscapeHtml(t){const e=document.createElement("span");return e.textContent=String(t??""),e.innerHTML}function formatWalletAmount(t){return new Intl.NumberFormat("ar-EG",{minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(t)||0)}async function loadStudentInvoices(){const t=document.getElementById("student-invoices-list");if(t){t.innerHTML='<tr><td colspan="4" style="text-align:center; padding:30px">جاري تحميل الفواتير...</td></tr>';try{const e=await fetch(`${API_URL}/api/wallet/invoices`,walletRequestOptions({cache:"no-store"})),n=await e.json();if(!e.ok||!n.success)throw new Error(n.message||"تعذر تحميل سجل الفواتير.");const o=Array.isArray(n.invoices)?n.invoices:[];t.innerHTML=o.length?o.map(r=>{const a=new Date(r.createdAt),s=Number.isFinite(a.getTime())?a.toLocaleDateString("ar-EG"):"—",c=String(r.id||"").slice(-8).toUpperCase();return`<tr>
                <td>${walletEscapeHtml(s)}</td>
                <td>${walletEscapeHtml(r.description||"شراء كورس")}${c?`<small style="display:block;opacity:.7">رقم العملية: ${walletEscapeHtml(c)}</small>`:""}</td>
                <td>−${formatWalletAmount(r.amount)} ج.م</td>
                <td><span class="wallet-status approved">مدفوعة</span></td>
            </tr>`}).join(""):'<tr><td colspan="4" style="text-align:center; padding:30px">لا توجد فواتير شراء حتى الآن.</td></tr>'}catch(e){console.error("Failed to load student invoices:",e),t.innerHTML='<tr><td colspan="4" style="text-align:center; padding:30px">تعذر تحميل الفواتير. حدّث الصفحة وحاول مرة أخرى.</td></tr>'}}}function setWalletMessage(t,e=""){const n=document.getElementById("wallet-message");n&&(n.textContent=t,n.className=`wallet-message${e?` ${e}`:""}`)}async function loadStudentWallet(){const t=document.getElementById("wallet-deposits-list");if(t)try{const[e,n]=await Promise.all([fetch(`${API_URL}/api/wallet/summary`,walletRequestOptions()),fetch(`${API_URL}/api/wallet/deposits`,walletRequestOptions())]),[o,r]=await Promise.all([e.json(),n.json()]);if(!e.ok||!o.success)throw new Error(o.message||"تعذر تحميل رصيد المحفظة.");if(!n.ok||!r.success)throw new Error(r.message||"تعذر تحميل طلبات الشحن.");const a=Number(o.balance)||0,s=document.getElementById("wallet-balance"),c=document.getElementById("wallet-pending-count");s&&(s.textContent=formatWalletAmount(a)),c&&(c.textContent=String(Number(o.pendingRequests)||0));const l=document.getElementById("navbarWalletBalance");l&&(l.textContent=a.toLocaleString("ar-EG"));const d={pending:"قيد المراجعة",approved:"مقبول",rejected:"مرفوض"},i={wallet:"محفظة إلكترونية",instapay:"InstaPay"},u=r.deposits||[];t.innerHTML=u.length?u.map(m=>`
            <tr>
                <td>${walletEscapeHtml(new Date(m.createdAt).toLocaleDateString("ar-EG"))}</td>
                <td>${formatWalletAmount(m.amount)} ج.م</td>
                <td>${i[m.method]||"—"}</td>
                <td><span class="wallet-status ${walletEscapeHtml(m.status)}">${d[m.status]||"غير معروف"}</span>
                    ${m.adminNote?`<div class="wallet-notice">${walletEscapeHtml(m.adminNote)}</div>`:""}
                </td>
            </tr>`).join(""):'<tr><td colspan="4">لا توجد طلبات شحن حتى الآن.</td></tr>';const f=document.getElementById("wallet-transactions-list"),g=o.transactions||[];f&&(f.innerHTML=g.length?g.map(m=>`
                <tr>
                    <td>${walletEscapeHtml(new Date(m.createdAt).toLocaleDateString("ar-EG"))}</td>
                    <td>${walletEscapeHtml(m.description)}</td>
                    <td>${m.direction==="debit"?"−":"+"}${formatWalletAmount(m.amount)} ج.م</td>
                    <td>${formatWalletAmount(m.balanceAfter)} ج.م</td>
                </tr>`).join(""):'<tr><td colspan="4">لا توجد حركات على المحفظة بعد.</td></tr>')}catch(e){console.error("Failed to load student wallet:",e),t.innerHTML='<tr><td colspan="4">تعذر تحميل البيانات. حدّث الصفحة وحاول مرة أخرى.</td></tr>';const n=document.getElementById("wallet-transactions-list");n&&(n.innerHTML='<tr><td colspan="4">تعذر تحميل سجل الحركة.</td></tr>'),setWalletMessage(e.message||"تعذر تحميل المحفظة.","error")}}window.copyWalletValue=async function(t){try{await navigator.clipboard.writeText(t),setWalletMessage("تم نسخ بيانات التحويل.","success")}catch{setWalletMessage("تعذر النسخ تلقائياً؛ يمكنك تحديد البيانات ونسخها يدوياً.","error")}},document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("wallet-deposit-form");t&&t.addEventListener("submit",async e=>{e.preventDefault();const n=t.querySelector('button[type="submit"]'),r=t.elements.namedItem("proof")?.files?.[0];if(!r)return setWalletMessage("اختر صورة إيصال التحويل أولاً.","error");if(r.size>3*1024*1024)return setWalletMessage("حجم الصورة أكبر من 3 ميجابايت.","error");const a=new FormData(t);n&&(n.disabled=!0),setWalletMessage("جارٍ إرسال طلب الشحن...");try{const s=await fetch(`${API_URL}/api/wallet/deposits`,walletRequestOptions({method:"POST",body:a})),c=await s.json();if(!s.ok||!c.success)throw new Error(c.message||"تعذر إرسال الطلب.");t.reset(),setWalletMessage(c.message||"تم إرسال طلب الشحن للمراجعة.","success"),await loadStudentWallet()}catch(s){console.error("Failed to submit wallet deposit:",s),setWalletMessage(s.message||"تعذر إرسال طلب الشحن. حاول مرة أخرى.","error")}finally{n&&(n.disabled=!1)}})});let _studentExamResults=[];async function loadStudentResults(){const t=JSON.parse(localStorage.getItem("currentUser"));if(!t)return;const e=document.getElementById("resSub"),n=document.getElementById("resTeach"),o=document.getElementById("student-results-tbody"),r=document.getElementById("student-results-table-wrapper"),a=document.getElementById("student-results-empty");if(o){o.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">جاري تحميل ورقة النتائج...</td></tr>',r&&(r.style.display="block"),a&&(a.style.display="none");try{const c=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();c.success&&c.results.length>0?(_studentExamResults=c.results,e&&e.options.length<=1&&(e.innerHTML='<option value="">كل المواد الدراسية</option>',[...new Set(c.results.map(d=>d.subject).filter(Boolean))].forEach(d=>e.innerHTML+=`<option value="${d}">${d}</option>`)),n&&n.options.length<=1&&(n.innerHTML='<option value="">كل المعلمين</option>',[...new Set(c.results.map(d=>d.teacherName).filter(Boolean))].forEach(d=>n.innerHTML+=`<option value="${d}">${d}</option>`)),filterStudentResults()):(r&&(r.style.display="none"),a&&(a.style.display="block",a.querySelector("p").textContent="لم تقم بإجراء أي امتحانات حتى الآن على المنصة"))}catch{o.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">خطأ في استدعاء النتائج من الخادم</td></tr>'}}}window.renderRecentExamsPreview=function(t){const e=document.getElementById("recent-exams-preview-container");if(!e)return;if(!t||t.length===0){e.innerHTML=`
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
            ${n.map(o=>{const r=Number(o.percentage||0);let a="rgba(34, 197, 94, 0.15)",s="#22c55e",c="ممتاز 🌟";r<50?(a="rgba(239, 68, 68, 0.15)",s="#ef4444",c="بحاجة لمراجعة ⚠️"):r<65?(a="rgba(249, 115, 22, 0.15)",s="#f97316",c="مقبول"):r<85&&(a="rgba(234, 179, 8, 0.15)",s="#eab308",c="جيد جداً 👍");const l=o.submittedAt?new Date(o.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",year:"numeric"}):"مؤخراً";return`
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${o.subject||"مادة دراسية"}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${l}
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
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${a}; color:${s};">
                                    ${r}% · ${c}
                                </span>
                            </div>
                        </div>
                    </div>
                `}).join("")}
        </div>
    `},window.filterStudentResults=function(){const t=document.getElementById("resSub").value,e=document.getElementById("resTeach").value,n=document.getElementById("student-results-tbody"),o=document.getElementById("student-results-table-wrapper"),r=document.getElementById("student-results-empty");if(!n)return;let a=[..._studentExamResults];if(t&&(a=a.filter(s=>s.subject===t)),e&&(a=a.filter(s=>s.teacherName===e)),a.length===0){o&&(o.style.display="none"),r&&(r.style.display="block",r.querySelector("p").textContent="لا توجد نتائج مطابقة للمادة أو المدرس المختارين");return}o&&(o.style.display="block"),r&&(r.style.display="none"),n.innerHTML=a.map(s=>{const c=s.isGraded?"تم التصحيح ✓":"⏳ قيد مراجعة المقالي",l=s.isGraded?"var(--primary-green)":"#dda852";return`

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

                <td style="color:${l}; font-weight:700;">${c}</td>

                <td>${new Date(s.submittedAt).toLocaleDateString("ar-EG")}</td>

            </tr>

        `}).join("")};async function renderFollowedTeachers(){const t=document.getElementById("tab-teachers");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser"));if(!e||!e.followedTeachers||e.followedTeachers.length===0){t.innerHTML=`

            <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}try{const r=(await(await fetch(`${API_URL}/api/teachers`)).json()).filter(s=>e.followedTeachers.includes(s._id));if(r.length===0){t.innerHTML=`

                <div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>لا تتابع أي مدرس حالياً.</p></div>`;return}let a='<div class="glass-section-title"><h3>المدرسين المتابعين</h3></div>';a+='<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">',r.forEach(s=>{a+=`

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${s.imagePath||"imges/1.png"}" alt="${s.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${s.name}</h3>

                    <p class="teacher-subject">${s.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${s._id}')" style="margin-top: 10px; width: 100%;">تصفح البروفايل</button>

                </div>`}),a+="</div>",t.innerHTML=a}catch(n){console.error(n)}}function renderActiveStudentSubscriptions(t,e,n){const o=document.getElementById("student-active-subscriptions");if(!o)return;const r=(t.subscribedCourses||[]).map(d=>typeof d=="string"?{courseId:d}:d).filter(d=>d&&(d.courseId||d._id)),a=new Set(r.map(d=>String(d.courseId||d._id))),s=new Map(e.map(d=>[String(d._id),d])),c=r.map(d=>{const i=String(d.courseId||d._id),u=s.get(i),f=u?.title||"كورس مشترك به (غير متاح حالياً)",g=new Date(d.purchasedAt),m=Number.isFinite(g.getTime())?g.toLocaleDateString("ar-EG"):"—",p=d.codeUsed==="WALLET_BALANCE"?"مدفوع من المحفظة":d.codeUsed==="FREE_OPEN"?"اشتراك مجاني":"اشتراك نشط",h=u?`<a href="course-view?id=${encodeURIComponent(String(u._id))}">فتح الكورس</a>`:"—";return`<tr>
            <td>كورس</td>
            <td>${walletEscapeHtml(f)}</td>
            <td>${walletEscapeHtml(m)}</td>
            <td>${walletEscapeHtml(p)}</td>
            <td>${h}</td>
        </tr>`});(t.subscribedVideos||[]).map(d=>typeof d=="string"?{videoId:d}:d).filter(d=>d&&(d.videoId||d._id)).forEach(d=>{const i=String(d.videoId?._id||d.videoId||d._id),u=n.find(h=>String(h._id)===i);if(u?.courseId&&a.has(String(u.courseId)))return;const f=d.purchasedAt||d.activatedAt||d.createdAt,g=f?new Date(f):null,m=g&&Number.isFinite(g.getTime())?g.toLocaleDateString("ar-EG"):"—",p=u?`<button type="button" class="edge-button edge-button--primary" onclick="watchVideo('${String(u._id)}')">فتح المحاضرة</button>`:"—";c.push(`<tr>
            <td>محاضرة</td>
            <td>${walletEscapeHtml(u?.title||"محاضرة مفعّلة (غير متاحة حالياً)")}</td>
            <td>${walletEscapeHtml(m)}</td>
            <td>اشتراك نشط</td>
            <td>${p}</td>
        </tr>`)}),o.innerHTML=c.length?`
        <div class="table-responsive">
            <table class="royal-table">
                <thead><tr><th>النوع</th><th>المحتوى</th><th>تاريخ التفعيل</th><th>الحالة</th><th>الإجراء</th></tr></thead>
                <tbody>${c.join("")}</tbody>
            </table>
        </div>`:'<div class="empty-state-royal"><i class="fas fa-calendar-alt"></i><p>لا توجد اشتراكات نشطة حالياً.</p></div>'}async function renderSubscribedVideos(){const t=document.getElementById("tab-my-courses"),e=document.getElementById("student-learning-library")||t;if(!e)return;const n=document.getElementById("student-active-subscriptions"),o=s=>{e.innerHTML=`<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(s)}</p></div>`},r=s=>{n&&(n.innerHTML=`<div class="empty-state-royal"><i class="fas fa-circle-info"></i><p>${escapeCardHtml(s)}</p></div>`)};let a;try{a=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{a=null}if(!a?._id){o("سجّل الدخول لعرض مكتبتك التعليمية."),r("سجّل الدخول لعرض اشتراكاتك.");return}o("جاري تحميل الكورسات والمحاضرات..."),r("جاري تحميل الاشتراكات...");try{const[s,c,l]=await Promise.all([fetch(`${API_URL}/api/users/${encodeURIComponent(a._id)}`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/videos`,walletRequestOptions({cache:"no-store"})),fetch(`${API_URL}/api/courses`,walletRequestOptions({cache:"no-store"}))]);if(!s.ok||!c.ok||!l.ok)throw new Error("تعذر جلب بيانات الاشتراكات من الخادم.");const[d,i,u]=await Promise.all([s.json(),c.json(),l.json()]);if(!d?.success||!d.user)throw new Error(d?.message||"تعذر تحميل بيانات حسابك.");a=Object.assign({},a,d.user),localStorage.setItem("currentUser",JSON.stringify(a));const f=document.getElementById("u-content-points");f&&(f.textContent=`${Math.max(0,Number(a.contentPoints)||0)} نقطة`);const g=(a.subscribedCourses||[]).map(w=>typeof w=="string"?{courseId:w}:w).filter(w=>w&&(w.courseId||w._id)),m=new Set(g.map(w=>String(w.courseId||w._id))),p=new Set((a.subscribedVideos||[]).map(w=>String(typeof w=="string"?w:w.videoId?._id||w.videoId||w._id||"")).filter(Boolean)),h=new Set((a.watchedVideos||[]).map(w=>String(typeof w=="string"?w:w.videoId?._id||w.videoId||"")).filter(Boolean)),y=Array.isArray(u)?u:[],v=Array.isArray(i)?i:[];window._allVideos=v;const x=y.filter(w=>m.has(String(w._id))),S=v.filter(w=>p.has(String(w._id))||h.has(String(w._id)));renderActiveStudentSubscriptions(a,y,v);const b=`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;margin-bottom:18px;border:1px solid var(--p-border);border-radius:14px;background:var(--p-bg);">
            <strong><i class="fas fa-wallet" aria-hidden="true"></i> رصيد فتح المحتوى: ${Math.max(0,Number(a.contentPoints)||0)} نقطة</strong>
            <small style="opacity:.75">منفصل عن نقاط Play & Study</small>
        </div>`,E=x.map(w=>{const $=resolveImg(w.imagePath)||"imges/st.jpg";return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml($)}" class="course-thumb" alt="${escapeCardHtml(w.title||"كورس")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">كورس مشترك فيه</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(w.title||"كورس")}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(w.teacherName||(w.providerType==="company"?"محتوى شركة":"كورس تعليمي"))}</p>
                    <a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(w._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">فتح الكورس</a>
                </div>
            </article>`}).join(""),I=S.map(w=>{const $=resolveImg(w.imagePath)||"imges/st.jpg",k=h.has(String(w._id));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml($)}" class="course-thumb" alt="${escapeCardHtml(w.title||"محاضرة")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">${k?"تمت مشاهدتها":"مفعّلة في حسابك"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(w.title||"محاضرة")}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(w._id)}')" style="width:100%;margin-top:12px">مشاهدة المحاضرة</button>
                </div>
            </article>`}).join(""),T=E+I;e.innerHTML=`${b}${T?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${T}</div>`:'<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>لم تشترك في كورس أو محاضرة بعد.</p></div>'}`}catch(s){console.error("Failed to load student course library:",s),o("تعذر تحميل مكتبتك الآن. حدّث الصفحة وحاول مرة أخرى."),r("تعذر تحميل الاشتراكات. حدّث الصفحة وحاول مرة أخرى.")}}function handleGenerateCodes(t){t.preventDefault();const e=t.target,n=e.querySelector("select").value,o=parseInt(e.querySelector('input[name="count"]').value),r=parseInt(e.querySelector('input[name="price"]').value);if(!n){alert("❌ يرجى اختيار فيديو");return}const a=videos.find(c=>c._id===n),s=a?a.title:"فيديو";fetch(`${API_URL}/api/codes/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:n,videoTitle:s,count:o,value:r})}).then(c=>c.json()).then(c=>{c.success?(alert("✅ تم توليد "+c.codes.length+" أكواد بنجاح!"),e.reset(),loadDataFromDB().then(()=>{displayCodes(),exportCodes(n)})):alert("✅ تم توليد "+c.codes.length+" أكواد بنجاح!")}).catch(c=>{alert("❌ خطأ في الاتصال بقاعدة البيانات"),console.error(c)})}function toggleCode(t){const e=codes.find(n=>n._id===t);e&&fetch(`${API_URL}/api/codes/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({used:!e.used})}).then(n=>n.json()).then(n=>{n.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+n.message)}).catch(n=>console.error(n))}function deleteCode(t){confirm("هل أنت متأكد من حذف هذا الكود؟")&&fetch(`${API_URL}/api/codes/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayCodes()):alert("❌ خطأ: "+e.message)}).catch(e=>console.error(e))}function clearAllCodes(){confirm("هل أنت متأكد من مسح جميع الأكواد؟")&&fetch(`${API_URL}/api/codes`,{method:"DELETE"}).then(t=>t.json()).then(t=>{t.success&&loadDataFromDB().then(()=>{displayCodes(),alert("✅ تم مسح جميع الأكواد")})}).catch(t=>console.error(t))}function displayCodes(){const t=document.getElementById("codes-list");if(!t)return;t.innerHTML='<h3 id="codes">الأكواد <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">مسح جميع الأكواد</button></h3>';const e=codes.filter(o=>o.used||o.views>0),n=codes.filter(o=>!(o.used||o.views>0));e.length>0&&(t.innerHTML+="<h4>الأكواد المفعلة</h4>",e.forEach(o=>{t.innerHTML+=`<div class="code-item">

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

            </div>`})),e.length===0&&n.length===0&&(t.innerHTML+="<p>لا توجد أكواد.</p>")}function exportCodes(t){const e=codes.filter(a=>a.videoId===t);if(!e||e.length===0){alert("لا توجد أكواد لهذا الفيديو لتصديرها.");return}let n="data:text/csv;charset=utf-8,\uFEFF";n+=`الكود,القيمة,الفيديو,الحالة,المشاهدات
`,e.forEach(a=>{const s=a.used?"مستعمل":"غير مستعمل";n+=`${a.code},${a.value},"${a.videoTitle}",${s},${a.views}/1
`});const o=encodeURI(n),r=document.createElement("a");r.setAttribute("href",o),r.setAttribute("download",`codes_${Date.now()}.csv`),document.body.appendChild(r),r.click(),document.body.removeChild(r)}function setPrice(t){const e=videos.find(n=>n._id===t);if(e){const n=document.getElementById("code-price");n&&(n.value=e.price)}}function populateVideoSelect(){const t=document.querySelector("#generate-codes select");t&&(t.innerHTML='<option value="">-- اختر فيديو --</option>',videos.forEach(e=>{t.innerHTML+=`<option value="${e._id}">${e.title}</option>`}))}function checkCenterCode(){const t=document.getElementById("centerCode"),e=document.getElementById("codePreview");if(!t||!e)return;const n=t.value.trim().toUpperCase();if(!n){alert("❌ يرجى إدخال الكود");return}const o=JSON.parse(localStorage.getItem("currentUser"));if(!o){alert("❌ يجب تسجيل الدخول أولاً"),window.location.href="login",window.location.href="login";return}fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:n,videoId:null,studentId:o._id})}).then(r=>r.json()).then(r=>{if(r.success){const a=r.code;e.style.display="block",e.innerHTML=`

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">✅ كود صحيح!</h4>

                    <p><strong>الفيديو:</strong> ${a.videoTitle||"â€”"}</p>

                    <p><strong>المشاهدات المتبقية:</strong> ${1-(a.views||0)} / 1</p>

                    <p><strong>القيمة:</strong> ${a.value||0} ج.م</p>

                    <button onclick="window.location.href = 'watch?videoId=${a.videoId}&code=${a.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        مشاهدة الفيديو الآن

                    </button>

                </div>`}else e.style.display="block",e.innerHTML=`<p style="color:red; padding:16px;">âŒ ${r.message||"كود غير صحيح"}</p>`}).catch(()=>{e.style.display="block",e.innerHTML='<p style="color:red; padding:16px;">âŒ خطأ في الاتصال بالسيرفر</p>'})}function showWelcomeNotification(t){if(!document.getElementById("welcomeToastStyles")){const n=document.createElement("style");n.id="welcomeToastStyles",n.textContent=`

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

    `,document.body.appendChild(t),window.dismissMobileSuggestion=()=>{const e=document.getElementById("mobileSuggestionBanner");e&&(e.style.transition="all 0.3s ease",e.style.opacity="0",e.style.transform="translateY(20px)",setTimeout(()=>e.remove(),300)),sessionStorage.setItem("dismissedMobileSuggestion","true")},setTimeout(()=>{window.dismissMobileSuggestion?.()},2e3)}window.toggleUserMenu=()=>{const t=document.getElementById("userMenu");t&&t.classList.toggle("show")},window.toggleMobileMenu=()=>{const t=document.getElementById("mobileNavMenu");if(t){t.classList.toggle("active");const e=t.classList.contains("active");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(o=>{o.setAttribute("aria-expanded",String(e))});const n=document.querySelector(".hamburger-btn i");n&&(n.className=e?"fas fa-times":"fas fa-bars")}};function initMobileBottomNav(){const e=document.querySelector("header")?.querySelector(".header-center"),n=document.getElementById("mobileNavMenu");if(!e||!n||document.querySelector(".mobile-bottom-nav"))return;const o=[...e.querySelectorAll("a[href]")],r=new Map(o.map(p=>[p.getAttribute("href").replace(/^\/+|\/$/g,""),p])),a=r.get("")||r.get("index"),s=r.get("courses"),c=r.get("teachers"),l=document.querySelector('#mobileAuthUser a[href="profile"], #mobileAuthUser a[href="/profile"]')||n.querySelector('a[href="profile"], a[href="/profile"]');if(!a||!s||!c||!l)return;const d=window.location.pathname.replace(/\/$/,""),u=e.querySelector("a.nav-link-item.active")?.getAttribute("href")?.replace(/^\/+|\/$/g,"")||"",f={home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>',courses:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H21v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z"/><path d="M5 4.5v17M9 6h8M9 10h8"/></svg>',teachers:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 11a4 4 0 0 0 0-8M21 21v-2a4 4 0 0 0-3-3.87"/></svg>',profile:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'},g=[{key:"home",link:a,label:"الرئيسية"},{key:"courses",link:s,label:"الكورسات"},{key:"teachers",link:c,label:"المعلمين"},{key:"profile",link:l,label:"حسابي"}],m=document.createElement("nav");m.className="mobile-bottom-nav",m.setAttribute("aria-label","التنقل الرئيسي"),m.innerHTML=g.map(p=>{const h=p.link.getAttribute("href"),y=p.key==="home"?!u&&(d===""||d==="/"):u===p.key||d.endsWith(`/${p.key}`)||d.endsWith(`/${p.key}.html`);return`<a class="mobile-bottom-link${y?" active":""}" href="${h}"${y?' aria-current="page"':""}>${f[p.key]}<span>${p.label}</span></a>`}).join("")+`<button class="mobile-bottom-link mobile-more-button" type="button" aria-expanded="false" aria-controls="mobileNavMenu">${f.more}<span>المزيد</span></button>`,document.body.classList.add("mobile-bottom-nav-enabled"),document.querySelector(".site-footer")&&document.body.classList.add("mobile-bottom-nav-has-footer"),document.body.appendChild(m),m.querySelector(".mobile-more-button")?.addEventListener("click",()=>window.toggleMobileMenu())}function updateMobileMenuAuth(){let t=null;try{t=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{localStorage.removeItem("currentUser")}const e=document.getElementById("mobileAuthGuest"),n=document.getElementById("mobileAuthUser");!e||!n||(t?(e.style.display="none",n.style.display="flex"):(e.style.display="flex",n.style.display="none"))}document.addEventListener("DOMContentLoaded",()=>{initMobileBottomNav(),updateMobileMenuAuth(),document.querySelectorAll("#mobileNavMenu a, #mobileNavMenu button").forEach(t=>{t.addEventListener("click",()=>{const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")})})});const platformTranslations={"الطلبة غير المفعلين":"Inactive Students","المبيعات الشهرية — آخر 6 أشهر":"Monthly Sales — Last 6 Months","نظرة عامة على المنصة":"Platform Overview","أكثر الطلبة تفاعلاً (بالمحاضرات)":"Most Interactive Students (Lectures)","أكثر الطلبة تفاعلاً":"Most Interactive Students","ملخص المبيعات":"Sales Summary","إجمالي المبيعات":"Total Sales","أكثر 3 سنوات دراسية تسجيلاً":"Top 3 Registered Grades","أكثر 10 محافظات تسجيلاً":"Top 10 Registered Governorates","الطلبة النشطون":"Active Students","آخر المحاضرات المضافة":"Recently Added Lectures","آخر المدرسين المضافين":"Recently Added Teachers","آخر الطلبة المسجلين":"Recently Registered Students","كل المعاملات":"All Transactions","عرض التفاصيل":"View Details",الحسابات:"Accounts","تقارير الماليّات":"Financial Reports","اشتروا اشتراكات":"Purchased Subscriptions","مسجلين فقط":"Registered Only",عملية:"Transactions",الباكدجات:"Packages",السناتر:"Centers","تاريخ الانشاء":"Creation Date","غير مفعل":"Inactive",مفعل:"Active","من تاريخ":"From Date","إلى تاريخ":"To Date","المبيعات والإحصائيات":"Sales & Analytics","المحاضرات المشاهدة":"Lectures Watched",الرئيسية:"Home",المعلمين:"Teachers","المواد الدراسية":"Subjects",الكورسات:"Courses",الامتحانات:"Exams","صفحة الادمن":"Admin Portal","تسجيل الدخول":"Log In","سجل الآن":"Sign Up",الطالب:"Student",البروفايل:"Profile","الملف الشخصي":"Profile","الرصيد:":"Balance:","تسجيل خروج":"Log Out","تبديل المظهر":"Theme","وضع النهار":"Light Mode","وضع الظلام":"Dark Mode","تبديل اللغة":"Switch Language","أسئلة شائعة":"Frequently Asked Questions","عندك سؤال؟":"Have a question?","إحنا جاوبنا عليه":"We have answers","جمعنالك أهم الأسئلة عن EDGE Academy عشان تلاقي المعلومة بسهولة.":"We gathered common questions about EDGE Academy so you can find answers easily.","إزاي أقدر أشترك في الكورسات؟":"How can I subscribe to courses?","افتح صفحة الكورس لمعرفة السعر والتفاصيل وطريقة الاشتراك والتفعيل المتاحة له.":"Open the course page to see its price, details, and available subscription and activation options.","المنصة بتغطي مراحل دراسية إيه؟":"Which grade levels does the platform cover?","تضم المنصة محتوى للصفوف الثلاثة الإعدادية والصفوف الثلاثة الثانوية، حسب الكورسات المتاحة لكل صف.":"The platform includes content for all three preparatory and secondary grades, depending on available courses.","هل هلاقي امتحانات لكل مادة؟":"Are there exams for every subject?","تظهر الامتحانات المتاحة في صفحة الامتحانات، وبتختلف حسب المرحلة والمادة الموجودة على المنصة.":"Available exams appear on the exams page and vary by grade and subject.","ينفع أعيد الامتحان أو أراجع إجاباتي؟":"Can I retake an exam or review my answers?","عدد المحاولات وإمكانية مراجعة الإجابات بيتحددوا في إعدادات كل امتحان، وهتلاقي التفاصيل قبل ما تبدأ.":"Attempts and answer review depend on each exam’s settings. You can check the details before starting.","هل في شهادات بعد إنهاء الكورسات أو الامتحانات؟":"Are certificates available after courses or exams?","لو المحتوى بيقدم شهادة، هتلاقي تفاصيلها موضحة في صفحة الكورس أو الامتحان.":"If a course or exam offers a certificate, its details will appear on that page.","مميزات المنصة":"Platform Features","ليه تختار":"Why choose","كل اللي تحتاجه عشان تتابع دراستك وتوصل لمحتواك بسهولة.":"Everything you need to follow your studies and reach your learning content easily.","نخبة المدرسين":"Top Teachers","تعرّف على المدرسين وتخصصاتهم وافتح صفحة كل مدرس لمحتواه.":"Explore teachers and their subjects, then open each teacher’s page to view their content.","كورسات منظمة":"Organized Courses","تصفح الكورسات والمحاضرات حسب المادة والصف الدراسي.":"Browse courses and lessons by subject and grade.","امتحانات ومراجعة":"Exams and Review","اعرف الامتحانات المتاحة وراجع نتيجتك من حسابك.":"Find available exams and review your results from your account.","وصول سهل":"Easy Access","استخدم المنصة من الموبايل أو الكمبيوتر وتابع دراستك من مكانك.":"Use the platform on your phone or computer and study from anywhere.","معاك خطوة بخطوة":"With you, step by step","صفحة المدرس":"Teacher Page","سجّل في الأكاديمية":"Register at the Academy","خليك من أوائل الطلاب الي يجربوا منظومة تعلم Sherbeni Academy - أذكى تجمع بين أفضل المدرسين، أدوات AI للمذاكرة، ألعاب تعليمية، دعم أكاديمي،":"Be among the first students to experience the Sherbeni Academy learning ecosystem — combining top teachers, AI study tools, educational games, academic support,","تقارير لأولياء الأمور":"parent reports","ومتابعة حقيقية للتقدم.":"and genuine progress tracking.","املأ بياناتك، وفريقنا هيتواصل معاك بكل تفاصيل التسجيل والخطوات القادمة عند فتح باب التسجيل المبكر.":"Fill in your details, and our team will contact you with all registration details and next steps once early registration opens.","أفضل المدرسين":"Top Teachers","نخبة من أقوى المدرسين في جميع المواد":"Elite teachers across all subjects","أدوات AI للمذاكرة":"AI Study Tools","مذاكرة أذكى وتنظيم الوقت بسهولة":"Smarter studying & effortless time management","ألعاب تعليمية":"Educational Games","تعلم ممتع من خلال ألعاب تفاعلية":"Fun learning through interactive games","دعم أكاديمي":"Academic Support","دعم ومتابعة مستمرة للطالب":"Continuous guidance and student care","متابعة الأداء":"Performance Tracking","تقارير دورية توضح مستوى التقدم":"Periodic reports detailing student growth","متابعة حقيقية للتقدم":"Real Progress Tracking","خطط تطوير شخصية لكل طالب":"Personalized development plans for each student","الخطوة الأولى":"Step 1","الخطوة الثانية":"Step 2","الخطوة الثالثة":"Step 3",شخصي:"Personal",أكاديمي:"Academic",السابق:"Back",التالي:"Next","إنشاء الحساب":"Create Account","إنشاء حساب جديد":"Create New Account","هل لديك حساب بالفعل؟":"Already have an account?","قم بتسجيل الدخول من هنا":"Log in here","الاسم الأول*":"First Name*","الاسم الثاني*":"Second Name*","الاسم الثالث*":"Third Name*","الاسم الأخير*":"Last Name*","الرقم القومي* (14 رقم)":"National ID* (14 digits)","تاريخ الميلاد*":"Date of Birth*","رقم الهاتف*":"Phone Number*","رقم هاتف ولي الأمر*":"Parent Phone Number*","المحافظة*":"Governorate*","الصف الدراسي*":"Grade*","الشعبة*":"Track*","اللغة الثانية*":"Second Language*","اسم المستخدم*":"Username*","كلمة المرور":"Password","كلمة المرور*":"Password*","تأكيد كلمة المرور*":"Confirm Password*","أولاً: أكمل بياناتك الشخصية":"First: complete your personal details","ثانياً: أكمل البيانات الدراسية الخاصة بك":"Second: complete your academic details","ثالثاً: أنشئ كلمة مرور قوية":"Third: create a strong password","اختر محافظتك":"Choose your governorate",القاهرة:"Cairo",الجيزة:"Giza",الإسكندرية:"Alexandria",الدقهلية:"Dakahlia",البحيرة:"Beheira",الشرقية:"Sharqia",القليوبية:"Qalyubia",الغربية:"Gharbia",المنوفية:"Monufia","كفر الشيخ":"Kafr El Sheikh",دمياط:"Damietta",بورسعيد:"Port Said",الإسماعيلية:"Ismailia",السويس:"Suez","شمال سيناء":"North Sinai","جنوب سيناء":"South Sinai",الفيوم:"Fayoum","بني سويف":"Beni Suef",المنيا:"Minya",أسيوط:"Asyut",سوهاج:"Sohag",قنا:"Qena",الأقصر:"Luxor",أسوان:"Aswan","البحر الأحمر":"Red Sea","الوادي الجديد":"New Valley",مطروح:"Matrouh","اختر الصف الدراسي":"Choose your grade","الصف الأول الإعدادي":"1st Prep","الصف الثاني الإعدادي":"2nd Prep","الصف الثالث الإعدادي":"3rd Prep","الصف الأول الثانوي":"1st Secondary","الصف الثاني الثانوي":"2nd Secondary","الصف الثالث الثانوي":"3rd Secondary","الأول الثانوي":"1st Secondary","الثاني الثانوي":"2nd Secondary","الثالث الثانوي":"3rd Secondary","اختر الشعبة":"Choose your track","علمي علوم":"Science","علمي رياضة":"Math",أدبي:"Literary","اختر اللغة الثانية":"Choose a second language",إنجليزي:"English",فرنسي:"French",إيطالي:"Italian",ألماني:"German","أهلاً تاني، جاهز للمذاكرة؟":"Welcome back, ready to study?","ادخل رقم هاتفك وكلمة المرور المسجل بهم من قبل.":"Enter your registered phone number and password.",تذكرني:"Remember me","نسيت كلمة المرور؟":"Forgot password?","ليس لديك حساب؟":"Don't have an account?","مرحباً بك مرة أخرى":"Welcome Back","ادخل بياناتك لتواصل رحلتك التعليمية مع EDGE Academy.":"Enter your details to continue learning with EDGE Academy.","محتوى متميز":"Premium Content","متابعة مستمرة":"Continuous Follow-up","لوحة المعلم":"Teacher Dashboard","نظرة عامة والنسب":"Overview & Rates","أماكن وسناتر الطلاب":"Student Centers & Locations","الحصص والفيديوهات":"Lessons & Videos","الامتحانات والنتائج":"Exams & Results","أسئلة واستفسارات الطلاب":"Student Inquiries","تسجيل الخروج":"Log Out",خروج:"Log Out","المادة الدراسية":"Subject","حساب المعلم":"Teacher Account",المعلم:"Teacher","مرحباً بك أستاذنا ✨":"Welcome, Teacher ✨","متابعة تفاعلية لحضور الطلاب والسناتر والامتحانات والمشاهدات":"Interactive tracking of student attendance, centers, exams, and views","معدل نشاط الطلاب":"Student Activity Rate","الطلاب الفعّالين (المتفاعلين)":"Active Students","إجمالي المسجلين:":"Total Enrolled:","مرات الحضور المسجلة بالسناتر":"Center Attendance Logs","نسبة الحضور التقديرية":"Estimated Attendance Rate","إجمالي نتائج واختبارات الطلاب":"Total Exam Results","متوسط درجات الطلاب":"Average Student Score","إجمالي مشاهدات الحصص والدروس":"Total Lesson Views","عدد الفيديوهات المرفوعة":"Uploaded Videos Count","مؤشر توزيع ونسب حضور الطلاب بالأماكن والسناتر":"Student Attendance & Center Breakdown","مخطط دائري يوضح نسبة الطلاب الحاضرين في كل سنتر ومحافظة بلون مميز":"A circular chart displaying attendance percentage per center and governorate with distinct colors","حسب السناتر":"By Centers","حسب المحافظات":"By Governorates","لوحة شرف الأوائل (المتفوقين دراسياً)":"Honor Board (Top Performers)","أعلى الطلاب الحاصلين على درجات متفوقة مع إمكانية التهنئة المباشرة":"Top scoring students with direct congratulations","إجمالي المسجلين بالحضور:":"Total Attendance Records:","اسم الطالب":"Student Name","السنتر / المقر":"Center / Venue",اليوم:"Day",الميعاد:"Time","الصف الدراسي":"Grade","وقت التسجيل":"Record Time","هاتف الطالب":"Student Phone","تواصل واتساب":"WhatsApp Chat","إجمالي الفيديوهات:":"Total Videos:",الامتحان:"Exam",المحافظة:"Governorate","النسبة المئوية":"Percentage",التقدير:"Rating",الهاتف:"Phone",مراسلة:"Chat","جميع الامتحانات":"All Exams","تصدير Excel":"Export Excel","الأسئلة الواردة:":"Received Questions:","رد عبر واتساب":"Reply via WhatsApp","طالب مسجل":"Enrolled Student","حاضر بالسناتر":"Attended at Centers","طالب مشاهد":"Student Viewer","طالب حاضر":"Attended Student","لا توجد بيانات":"No data available","لا توجد بيانات حضور مسجلة بالسناتر حالياً":"No attendance records logged in centers yet","لا يوجد طلاب مسجلين بعد":"No students enrolled yet","لا توجد تسجيلات حضور بعد":"No attendance logs yet",ممتاز:"Excellent","جيد جداً":"Very Good",جيد:"Good",مقبول:"Pass",راسب:"Fail","تهنئة واتساب":"WhatsApp Greeting","الرقم غير مسجل":"Number not registered",مؤخراً:"Recently","لا توجد نتائج مطابقة لبحثك.":"No results matching your search.","لا توجد أسئلة من الطلاب حالياً.":"No student inquiries currently.","لا توجد درجات امتحانات كافية بعد لإظهار لوحة الشرف.":"No exam grades yet to display the honor board.","لا توجد نتائج لتصديرها":"No results to export","المُعلمين المتميزين":"Outstanding Teachers","تعلم من أفضل الأساتذة المتخصصين لتصل لأعلى الدرجات":"Learn from the best specialist teachers to reach top grades","تصفح الجميع":"Browse All","الكورسات التعليمية المتاحة":"Available Educational Courses","عرض جميع الكورسات":"View All Courses","تواصل معنا: 01556448880":"Contact us: 01556448880","تابعنا على السوشيال ميديا":"Follow us on social media","🏠 الرئيسية":"🏠 Home","📚 المواد الدراسية":"📚 Subjects","🎥 الكورسات":"🎥 Courses","📝 الامتحانات":"📝 Exams","👤 البروفايل":"👤 Profile","🚪 تسجيل خروج":"🚪 Log Out","👑 صفحة الادمن":"👑 Admin Portal","💰 الرصيد:":"💰 Balance:","مكتبة الكورسات":"Courses Library","اختر كورسك وابدأ رحلة التعلم":"Choose your course and start your learning journey","فلتر المدرس:":"Teacher Filter:",الكل:"All","ابحث عن كورس...":"Search for a course...","لا توجد كورسات متاحة حالياً.":"No courses available currently.","لا توجد كورسات تطابق بحثك.":"No courses match your search.","ملف المستخدم":"User Profile","كارت الحضور (QR)":"Attendance Card (QR)","شحن كود سنتر":"Recharge Center Code",كورساتي:"My Courses",الفواتير:"Invoices",الاشتراكات:"Subscriptions","المعلومات الشخصية":"Personal Information","الاسم:":"Name:","الهاتف:":"Phone:","البريد:":"Email:","الصف الدراسي:":"Grade:","كارت الحضور الذكي (QR Code)":"Smart Attendance Card (QR Code)","باركود الطالب الرسمي":"Official Student Barcode","مخصص لحضور السنتر":"Dedicated for Center Attendance","كارت الطالب لتسجيل الحضور وتفعيل الحصص":"Student Card for Attendance & Lesson Activation","كود البريد:":"QR Code:","جاري توليد الرمز...":"Generating code...","تنزيل كارت QR (حفظ الصورة)":"Download QR Card (Save Image)","عرض مكبر للشاشة":"Full Screen View","إحصائيات التعلم":"Learning Statistics","فيديو تمت مشاهدته":"Video Watched","امتحان مكتمل":"Exam Completed","متوسط النتائج":"Average Results","المدرسين المتابعين":"Followed Teachers","لا تتابع أي مدرس حالياً.":"You are not following any teacher currently.","شحن كود السنتر":"Recharge Center Code","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code",تحقق:"Verify","مكتبة كورساتي":"My Courses Library","كل المواد":"All Subjects","كل المدرسين":"All Teachers","لا توجد كورسات مشتراة حالياً.":"No purchased courses currently.","سجل الفواتير":"Invoices Record",التاريخ:"Date",البيان:"Description",المبلغ:"Amount",الحالة:"Status","لا يوجد سجلات":"No records","الاشتراكات النشطة":"Active Subscriptions","لا يوجد اشتراكات شهرية حالياً.":"No monthly subscriptions currently.","📊 نتائج الاختبارات المنجزة":"📊 Completed Exam Results","كل المواد الدراسية":"All Subjects","كل المعلمين":"All Teachers","لا توجد نتائج امتحانات متطابقة مع التصفية الحالية":"No exam results match the current filter","اسم الامتحان":"Exam Name","الدرجة الكلية":"Total Score","حالة التصحيح":"Grading Status","تاريخ حل الامتحان":"Exam Date","طالب EDGE Academy":"EDGE Academy Student","جميع معلمي منصة EDGE Academy":"All EDGE Academy Teachers","جاري تحميل المعلمين...":"Loading teachers...","جاري تحميل المحاضرات المخصصة لمرحلتك...":"Loading lectures tailored to your level...","المحاضرات المتاحة لك مع هذا المعلم":"Available Lectures with this Teacher","لا يوجد معلمون مضافون حالياً.":"No teachers added currently.","تصفح الكورسات والبروفايل":"Browse Courses & Profile",متابعة:"Follow","متابعة المعلم":"Follow Teacher","إلغاء المتابعة":"Unfollow","جاري التحميل...":"Loading...","حدث خطأ في الاتصال بالخادم.":"Server connection error.",تأكيد:"Confirm",إلغاء:"Cancel",حفظ:"Save",تم:"Done",نعم:"Yes","المواد الدراسية ونخبة المعلمين":"Subjects & Top Teachers","اختر المادة لعرض المعلمين المتخصصين فيها، أو تصفح جميع المواد ومدرسيها مصنفين لكل مرحلة":"Select a subject to view its specialist teachers, or browse all subjects and their teachers sorted by level","المادة الدراسية:":"Subject:","جميع المواد":"All Subjects",لا:"No","جميع الحقوق محفوظة. تطوير":"All rights reserved. Developed by","جميع الحقوق محفوظة":"All rights reserved"," صفحة الادمن":" Admin Portal"},platformPlaceholders={"بحث باسم الطالب أو الهاتف...":"Search by student name or phone...","ابحث باسم الطالب أو السنتر...":"Search by student name or center...","ابحث باسم الفيديو أو الحصة...":"Search by lesson or video title...","ابحث باسم الطالب أو رقم الهاتف...":"Search by student name or phone...","ابحث في أسئلة الطلاب...":"Search student questions...","رقم الهاتف":"Phone number","كلمة السر":"Password","مثال: زياد":"Example: Zeyad","مثال: أشرف":"Example: Ashraf","ادخل رقم الهاتف":"Enter phone number","ادخل رقم هاتف ولي الأمر":"Enter parent phone number","ادخل الرقم القومي المكون من 14 رقم":"Enter 14-digit National ID","اختر محافظتك":"Choose your governorate","اختر الصف الدراسي":"Choose your grade","اختر الشعبة":"Choose your track","اختر اللغة الثانية":"Choose a second language","مثال: ziyad.ashraf":"Example: ziyad.ashraf","أدخل كلمة المرور قوية":"Enter a strong password","أدخل الكود المكون من 12 رقم":"Enter the 12-digit code","ابحث عن كورس...":"Search for a course...","أعد إدخال كلمة المرور":"Re-enter your password"},GLOBE_SVG_ICON='<svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';function setPlatformLanguage(t){const e=t==="en";localStorage.setItem("platformLanguage",e?"en":"ar"),document.documentElement.lang=e?"en":"ar",document.documentElement.dir=e?"ltr":"rtl",document.documentElement.setAttribute("dir",e?"ltr":"rtl"),document.body?.classList.toggle("lang-en",e),document.title.includes("حساب جديد")||document.title.includes("New Account")?document.title=e?"New Account | EDGE Academy":"حساب جديد | EDGE Academy":(document.title.includes("تسجيل الدخول")||document.title.includes("Log In"))&&(document.title=e?"Log In | EDGE Academy":"تسجيل الدخول | EDGE Academy");const n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){return a.parentElement?.closest("script, style, select, pre, code")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),o=[];for(;n.nextNode();)o.push(n.currentNode);o.forEach(a=>{Object.prototype.hasOwnProperty.call(a,"__arabicText")||(a.__arabicText=a.nodeValue);const s=a.__arabicText,c=s.trim();if(!e){a.nodeValue=s;return}let l=platformTranslations[c];if(l){a.nodeValue=s.replace(c,l);return}const d=c.match(/^((?:[^\u0600-\u06FF])*)([\u0600-\u06FF][\s\S]*)$/u);if(d){const i=d[1],u=d[2].trim(),f=platformTranslations[u];f&&(a.nodeValue=s.replace(c,i+f))}}),document.querySelectorAll("select option").forEach(a=>{a.dataset.arText||(a.dataset.arText=a.textContent);const s=a.dataset.arText.trim();a.textContent=e&&platformTranslations[s]||a.dataset.arText}),document.querySelectorAll("[placeholder]").forEach(a=>{a.dataset.arPlaceholder||(a.dataset.arPlaceholder=a.getAttribute("placeholder")||"");const s=a.dataset.arPlaceholder.trim();a.placeholder=e&&(platformPlaceholders[s]||platformTranslations[s])||s}),document.querySelectorAll(".language-switcher").forEach(a=>{a.innerHTML=e?`<span>عربي</span>${GLOBE_SVG_ICON}`:`<span>EN</span>${GLOBE_SVG_ICON}`,a.setAttribute("aria-label",e?"تبديل إلى العربية":"Switch to English"),a.title=a.getAttribute("aria-label")});const r=document.getElementById("register-step-title");if(r&&typeof currentStep<"u"){const a=e?["Step 1","Step 2","Step 3"]:["الخطوة الأولى","الخطوة الثانية","الخطوة الثالثة"];r.textContent=a[currentStep-1]||(e?"Create Account":"إنشاء الحساب")}window.dispatchEvent(new CustomEvent("platformLanguageChanged",{detail:{language:e?"en":"ar",dir:e?"ltr":"rtl"}}))}function initLanguageSwitcher(){const t=document.querySelector("header .header-right"),e=document.querySelector("header .header-brand"),n=document.querySelector(".platform-header-inner")||document.querySelector(".watch-topbar-actions")||document.querySelector(".masar-nav-actions")||document.querySelector("header .header-left");let o=document.querySelector(".language-switcher");if(!o)o=document.createElement("button"),o.type="button",o.className="language-switcher",o.setAttribute("aria-label","تبديل اللغة"),o.title="Switch Language",t?t.appendChild(o):e?e.insertAdjacentElement("afterend",o):n&&n.insertBefore(o,n.querySelector(".theme-capsule")||n.firstChild);else{const r=o.parentElement;r&&r.classList.contains("header-left")&&(t?t.appendChild(o):e&&e.insertAdjacentElement("afterend",o))}document.querySelectorAll(".language-switcher").forEach(r=>{r.dataset.langBound||(r.dataset.langBound="true",r.addEventListener("click",a=>{a.preventDefault();const s=localStorage.getItem("platformLanguage")||"ar";setPlatformLanguage(s==="en"?"ar":"en")}))}),setPlatformLanguage(localStorage.getItem("platformLanguage")||"ar")}window.addEventListener("keydown",t=>{if(t.key!=="Escape")return;const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")}),window.addEventListener("click",t=>{if(!t.target.closest("#userDropdownArea")){const e=document.getElementById("userMenu");e&&e.classList.remove("show")}if(!t.target.closest(".hamburger-btn")&&!t.target.closest(".mobile-more-button")&&!t.target.closest("#mobileNavMenu")){const e=document.getElementById("mobileNavMenu");if(e){e.classList.remove("active");const n=document.querySelector(".hamburger-btn");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false"));const o=document.querySelector(".hamburger-btn i");o&&(o.className="fas fa-bars")}}});
