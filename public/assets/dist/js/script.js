(function(){if(document.querySelector("script[data-edge-site-appearance]"))return;const e=document.createElement("script"),n=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;e.src=`${n}/site-appearance.js?v=20261205-v5`,e.async=!0,e.dataset.edgeSiteAppearance="true",(document.head||document.documentElement).appendChild(e)})(),(function(){const e=`${window.location.origin}${window.location.pathname.includes("/masar")?"/masar":""}`;let n=null,o=0,r=Date.now(),a=null;const s=120*1e3,c=()=>/\/(watch|exams|admin|teacher-dashboard|assistant-dashboard)(?:\.html)?$/i.test(window.location.pathname),l=()=>{const i=document.activeElement;return!!(i&&/^(INPUT|TEXTAREA|SELECT)$/.test(i.tagName))};async function u(){const i=Date.now();a||i-o<s||(o=i,a=(async()=>{try{i-r>=s&&window.EdgeSiteAppearance?.refresh&&(r=i,window.EdgeSiteAppearance.refresh().catch(()=>{}));const d=await fetch(`${e}/api/app-version`,{cache:"no-store"});if(!d.ok)return;const m=await d.json();if(!m?.version)return;if(!n){n=m.version;return}m.version!==n&&!c()&&!l()&&window.location.reload()}catch{}finally{a=null}})(),await a)}document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&u()}),window.addEventListener("focus",u),window.addEventListener("load",()=>{setTimeout(u,1200)}),setInterval(()=>{document.visibilityState==="visible"&&u()},s)})(),localStorage.removeItem("apiUrl");const API_URL=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":"");function resolveImg(t){return t?t.startsWith("http")?t.includes("res.cloudinary.com/")&&t.includes("/image/upload/")&&!t.includes("f_auto")?t.replace("/image/upload/","/image/upload/f_auto,q_auto/"):t:t.startsWith("/uploads/")?API_URL+t:t:""}function escapeCardHtml(t){return String(t??"").replace(/[&<>'"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[e])}function formatGradeLabel(t){const e=String(t||"").trim(),n=e.replace(/[إأآ]/g,"\u0627").replace(/ى/g,"\u064A").toLowerCase(),o={\u0627\u0644\u0627\u0648\u0644:"1",\u0627\u0644\u062B\u0627\u0646\u064A:"2",\u0627\u0644\u062B\u0627\u0644\u062B:"3",first:"1",second:"2",third:"3"},r=n.match(/[١1]/)?.[0]?"1":n.match(/[٢2]/)?.[0]?"2":n.match(/[٣3]/)?.[0]?"3":Object.entries(o).find(([a])=>n.includes(a))?.[1];return r&&(n.includes("\u0627\u0639\u062F\u0627\u062F")||n.includes("prep"))?`${r}\u0639`:r&&(n.includes("\u062B\u0627\u0646\u0648")||n.includes("secondary"))?`${r}\u062B`:e}function formatCardDate(t){if(!t)return"";const e=new Date(t);return Number.isNaN(e.getTime())?"":e.toLocaleDateString("ar-EG",{day:"numeric",month:"short",year:"numeric"})}function cardGradesMarkup(t){const e=Array.isArray(t)?t.filter(Boolean):[];return e.length?e.slice(0,3).map(n=>`<span class="course-grade-pill"><i class="fas fa-graduation-cap"></i> ${escapeCardHtml(formatGradeLabel(n))}</span>`).join(""):'<span class="course-grade-pill is-all"><i class="fas fa-graduation-cap"></i> \u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644</span>'}function cardAudienceMarkup(t){if(t?.audienceType==="university")return`<span class="course-grade-pill"><i class="fas fa-university"></i> ${escapeCardHtml(t.university||"\u0645\u062D\u062A\u0648\u0649 \u062C\u0627\u0645\u0639\u064A")}</span>`;if(t?.audienceType==="professional"){const e=[t.organization,t.specialty,t.university].filter(Boolean);return`<span class="course-grade-pill"><i class="fas fa-briefcase"></i> ${escapeCardHtml(e.join(" \xB7 ")||"\u062A\u062F\u0631\u064A\u0628 \u0645\u0647\u0646\u064A")}</span>`}return cardGradesMarkup(t?.grades)}function getStudentGrade(t){return t?.role!=="student"||t.educationType==="university"||!t.grade?null:String(t.grade).trim()}function getStoredCurrentUser(){try{const t=localStorage.getItem("currentUser");if(!t)return null;const e=JSON.parse(t);return e&&typeof e=="object"?e:null}catch{return localStorage.removeItem("currentUser"),null}}function getCatalogueGrade(t){const e=getStudentGrade(t);return e||(t?null:String(localStorage.getItem("edge_guest_grade_filter")||"").trim()||null)}function isAudienceVisibleToUser(t,e){if(!e)return!0;const n=t?.providerType==="professor"?"university":t?.providerType==="company"?"professional":t?.audienceType||"school";return e?.role==="student"&&e.educationType==="university"&&n==="school"?!1:!["university","professional"].includes(n)||["admin","teacher","assistant"].includes(e.role)?!0:e.role!=="student"||e.educationType!=="university"?!1:t.university?String(t.university).trim().toLocaleLowerCase()===String(e.university||"").trim().toLocaleLowerCase():!0}function initGuestGradeFilters(t){const e=Array.from(document.querySelectorAll("[data-guest-grade-filter]"));if(!e.length)return;const n=!t,o=n&&localStorage.getItem("edge_guest_grade_filter")||"";e.forEach(r=>{r.hidden=!n;const a=r.querySelector("select");a&&(a.value=o)})}window.setGuestGradeFilter=function(t){JSON.parse(localStorage.getItem("currentUser")||"null")||(t?localStorage.setItem("edge_guest_grade_filter",t):localStorage.removeItem("edge_guest_grade_filter"),initGuestGradeFilters(null),renderTeachers(),renderSubjects(),renderVideos(),renderCoursesLibrary())};let videos=[];window._allVideos=videos;let courses=[];window._allCourses=courses;let codes=[],teachers=[],users=[],violations=[],currentHeroSlideIdx=0,heroSliderTimer=null;document.addEventListener("DOMContentLoaded",()=>{const t=getStoredCurrentUser();if(updateNavbarAuth(t),initGuestGradeFilters(t),loadDataFromDB(),loadHomeBanners(),t&&!localStorage.getItem("masar_device_id")){const n="dev_"+Math.random().toString(36).substring(2,15)+Math.random().toString(36).substring(2,15);localStorage.setItem("masar_device_id",n)}if(initTheme(),initLanguageSwitcher(),initArabicNameInputs(),initAuthCanvas(),t&&t._id&&(initHeartbeat(),initRealtimeSync(t)),t){const n="welcomeShown_"+(t._id||t.phone||"guest");sessionStorage.getItem(n)||(showWelcomeNotification(t.firstName||t.name||"\u0637\u0627\u0644\u0628"),sessionStorage.setItem(n,"true"))}initMasarChatbot(t);const e=document.getElementById("registrationForm");if(e){showStep(1),initSearchableGovernorateSelect();const n=document.getElementById("schoolStageSelect");n&&onSchoolStageChange(n.value);const o=e.querySelector('input[name="educationType"]:checked')?.value||"school";onEducationTypeChange(o);const r=document.getElementById("gradeSelect");r&&(r.addEventListener("change",updateSectionVisibility),updateSectionVisibility())}document.getElementById("violations-list")&&loadViolationsFromDB(),document.querySelectorAll('.site-footer a[href="#"], .site-footer button.lang-btn, header button.lang-btn, .footer-nav a[href="#"]').forEach(n=>{n.addEventListener("click",o=>{o.preventDefault(),Swal.fire({title:"\u0645\u064A\u0632\u0629 \u062A\u062C\u0631\u064A\u0628\u064A\u0629",text:"\u0647\u0630\u0647 \u0627\u0644\u0645\u064A\u0632\u0629 \u063A\u064A\u0631 \u0645\u0641\u0639\u0644\u0629 \u062D\u0627\u0644\u064A\u0627\u064B \u0641\u064A \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u062A\u062C\u0631\u064A\u0628\u064A\u0629 \u0644\u0645\u0646\u0635\u0629 EDGE Academy \u0648\u0633\u064A\u062A\u0645 \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0642\u0631\u064A\u0628\u0627\u064B!",icon:"info",confirmButtonText:"\u062D\u0633\u0646\u0627\u064B",confirmButtonColor:"#65fc5f"})})}),showMobileDeviceSuggestion(),initSmartNavbar()});function initAuthCanvas(){const t=document.getElementById("authCanvas");if(!t)return;const e=t.getContext("2d");function n(){t.width=t.offsetWidth,t.height=t.offsetHeight}n(),window.addEventListener("resize",n);const o=[],r=80,a="rgba(217, 154, 38,",s="rgba(99, 179, 237,";class c{constructor(){this.reset(!0)}reset(g=!1){this.x=Math.random()*t.width,this.y=g?Math.random()*t.height:t.height+10,this.z=Math.random()*2+.5,this.size=(Math.random()*2.5+.5)*this.z,this.speedY=(Math.random()*.4+.15)*this.z,this.speedX=(Math.random()-.5)*.3*this.z,this.opacity=(Math.random()*.5+.2)*this.z,this.color=Math.random()>.5?a:s,this.twinkle=Math.random()*Math.PI*2,this.twinkleSpeed=Math.random()*.04+.01}update(){this.y-=this.speedY,this.x+=this.speedX,this.twinkle+=this.twinkleSpeed,this.currentOpacity=this.opacity*(.6+.4*Math.sin(this.twinkle)),(this.y<-10||this.x<-10||this.x>t.width+10)&&this.reset()}draw(){e.beginPath(),e.arc(this.x,this.y,this.size,0,Math.PI*2),e.fillStyle=`${this.color}${this.currentOpacity})`,e.fill()}}class l{constructor(g){this.isH=g,this.progress=Math.random(),this.speed=Math.random()*.003+.001,this.pos=Math.random()}update(){this.progress+=this.speed,this.progress>1&&(this.progress=0)}draw(){const g=t.width,b=t.height,y=g/2,w=b*.45,E=this.isH?b:g,v=this.pos;if(e.beginPath(),this.isH){const p=v*b,x=Math.abs(p-w)/b;e.moveTo(0,p),e.lineTo(g,p),e.strokeStyle=`rgba(217, 154, 38, ${.03+x*.05})`,e.lineWidth=.4+x*.4}else{const p=v*g,x=Math.abs(p-y)/g;e.moveTo(p,0),e.lineTo(y+(p-y)*.2,w),e.strokeStyle=`rgba(99, 179, 237, ${.03+x*.04})`,e.lineWidth=.3+x*.3}e.stroke()}}class u{constructor(){this.x=Math.random()*t.width,this.y=Math.random()*t.height,this.r=Math.random()*60+30,this.phase=Math.random()*Math.PI*2,this.speed=Math.random()*.005+.002,this.ax=(Math.random()-.5)*40,this.ay=(Math.random()-.5)*40}update(){this.phase+=this.speed}draw(){const g=this.x+Math.sin(this.phase)*this.ax,b=this.y+Math.cos(this.phase*.7)*this.ay,y=e.createRadialGradient(g-this.r*.3,b-this.r*.3,0,g,b,this.r);y.addColorStop(0,"rgba(217, 154, 38, 0.12)"),y.addColorStop(.5,"rgba(99, 179, 237, 0.05)"),y.addColorStop(1,"rgba(217, 154, 38, 0)"),e.beginPath(),e.arc(g,b,this.r,0,Math.PI*2),e.fillStyle=y,e.fill(),e.beginPath(),e.arc(g,b,this.r,0,Math.PI*2),e.strokeStyle="rgba(217, 154, 38, 0.12)",e.lineWidth=1,e.stroke()}}for(let f=0;f<r;f++)o.push(new c);const i=Array.from({length:12},()=>new l(!0)),d=Array.from({length:10},()=>new l(!1)),m=Array.from({length:4},()=>new u);function h(){e.clearRect(0,0,t.width,t.height),i.forEach(f=>{f.update(),f.draw()}),d.forEach(f=>{f.update(),f.draw()}),m.forEach(f=>{f.update(),f.draw()}),o.forEach(f=>{f.update(),f.draw()}),requestAnimationFrame(h)}h()}async function loadDataFromDB(){const t=i=>{try{const d=JSON.parse(localStorage.getItem(i)||"[]");return Array.isArray(d)?d:[]}catch{return[]}},e=(i,d,m)=>{if(i.status!=="fulfilled")return m;const h=i.value;return Array.isArray(h)?h:Array.isArray(h?.[d])?h[d]:Array.isArray(h?.data)?h.data:m},n=window.location.pathname.replace(/\/$/,"").toLowerCase(),o=/(?:^|\/)admin(?:\.html)?$/.test(n),r=!!(document.getElementById("latest-videos")||document.getElementById("codes-list")||document.querySelector("#generate-codes select")||o),a=!!(document.getElementById("teachersGrid")||document.getElementById("subjectsWrapper")||o),s=!!(document.getElementById("latest-videos")||document.getElementById("coursesGrid")),c=!!document.getElementById("codes-list"),l={};r&&(l.videos=fetchJsonWithTimeout(`${API_URL}/api/videos`)),a&&(l.teachers=fetchJsonWithTimeout(`${API_URL}/api/teachers`)),s&&(l.courses=fetchJsonWithTimeout(`${API_URL}/api/courses`)),c&&(l.codes=fetchJsonWithTimeout(`${API_URL}/api/codes`)),(await Promise.allSettled(Object.entries(l).map(async([i,d])=>{const m=await d;i==="videos"?(videos=e({status:"fulfilled",value:m},"videos",t("videos")),window._allVideos=videos,renderVideos(),document.getElementById("codes-list")&&populateVideoSelect()):i==="teachers"?(teachers=e({status:"fulfilled",value:m},"teachers",teachers),renderTeachers(),renderSubjects()):i==="courses"?(courses=e({status:"fulfilled",value:m},"courses",courses),window._allCourses=courses,renderVideos(),renderCoursesLibrary()):i==="codes"&&(codes=e({status:"fulfilled",value:m},"codes",t("codes")),displayCodes())}))).some(i=>i.status==="rejected")&&(console.warn("Some catalogue data could not be loaded; rendering available data."),document.getElementById("latest-videos")&&!courses.length&&!videos.length&&renderVideos(),document.getElementById("coursesGrid")&&!courses.length&&renderCoursesLibrary())}async function fetchJsonWithTimeout(t,e=15e3){const n=new AbortController,o=setTimeout(()=>n.abort(),e);try{const r=await fetch(t,{signal:n.signal,credentials:"same-origin"});if(!r.ok)throw new Error(`Request failed (${r.status}): ${t}`);return await r.json()}finally{clearTimeout(o)}}function initTheme(){const t=document.querySelectorAll(".theme-switcher");t.length>0&&(t.forEach(e=>{e.addEventListener("click",()=>{applyTheme(e.dataset.theme)})}),applyTheme(getInitialTheme()))}function applyTheme(t){document.body.classList.toggle("dark-mode",t==="dark"),localStorage.setItem("theme",t),document.querySelectorAll(".theme-switcher").forEach(n=>{n.classList.toggle("active",n.dataset.theme===t)})}function getInitialTheme(){const t=localStorage.getItem("theme");return t==="dark"||t==="light"?t:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function updateNavbarAuth(t){const e=document.querySelector(".home-intro-cta");e&&(e.hidden=!!t);const n=document.getElementById("authActions"),o=document.getElementById("userDropdownArea"),r=document.getElementById("navUserName"),a=document.getElementById("userPoints"),s=document.getElementById("mobileAuthGuest"),c=document.getElementById("mobileAuthUser"),l=document.getElementById("mobileUserPoints"),u=document.getElementById("adminPortalNavBtn"),i=document.getElementById("adminMenuLink"),d=document.getElementById("mobileAdminLink"),m=document.getElementById("adminHeroBadge"),h=t&&(t.role==="admin"||t.phone==="01556448880"||t.phone==="01234567890"||t.isAdmin===!0);u&&(u.style.display=h?"inline-flex":"none"),i&&(i.style.display=h?"flex":"none"),d&&(d.style.display=h?"block":"none"),m&&(m.style.display=h?"block":"none"),t?(n&&(n.style.display="none"),s&&(s.style.display="none"),c&&(c.style.display="flex"),o&&(o.style.display="block",r&&(r.textContent=t.firstName||t.name||(h?"\u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0646\u0635\u0629":"\u0637\u0627\u0644\u0628")),a&&(a.textContent=t.balance!==void 0?t.balance:0)),l&&(l.textContent=t.balance!==void 0?t.balance:0),(t.role==="teacher"||t.isTeacherAccount||t.teacherId)&&(document.querySelectorAll('a[href="profile"], a[href="/profile"], #userMenu a[href="profile"], #mobileAuthUser a[href="profile"], #mobileNavMenu a[href="profile"]').forEach(function(f){f.href="teacher-dashboard",f.innerHTML="\u{1F4CA} \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645"}),document.querySelectorAll('#mobileAuthUser a[href="profile"]').forEach(function(f){f.href="teacher-dashboard",f.innerHTML="\u{1F4CA} \u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645"}),document.querySelectorAll("#userMenu .balance-item").forEach(function(f){f.style.display="none"}))):(n&&(n.style.display="flex"),s&&(s.style.display="flex"),c&&(c.style.display="none"),o&&(o.style.display="none"))}function initSmartNavbar(){const t=window.location.pathname.endsWith("index.html")||window.location.pathname==="/"||window.location.pathname.endsWith("/"),e=[{id:"teachersGrid",selector:'[href*="teachersGrid"]'},{id:"subjectsWrapper",selector:'[href*="subjectsWrapper"]'},{id:"latest-videos-section",selector:'[href*="latest-videos-section"]'}];if(document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach(n=>{n.addEventListener("click",function(o){const a=this.getAttribute("href").match(/#(.+)$/);if(!a)return;const s=a[1];if(t){o.preventDefault();const c=document.getElementById(s);if(c){const l=document.querySelector("header")?.offsetHeight||70,u=c.getBoundingClientRect().top+window.scrollY-l-20;window.scrollTo({top:u,behavior:"smooth"}),setNavActive(this)}}else o.preventDefault(),window.location.href="/"})}),t){const n=document.querySelectorAll(".nav-link-item, .mobile-nav-link"),o=new IntersectionObserver(r=>{r.forEach(a=>{if(a.isIntersecting){const s=a.target.id;n.forEach(c=>{(c.getAttribute("href")||"").includes(s)&&setNavActive(c)})}})},{rootMargin:"-30% 0px -60% 0px",threshold:0});e.forEach(r=>{const a=document.getElementById(r.id);a&&o.observe(a)}),window.addEventListener("scroll",()=>{window.scrollY<100&&n.forEach(r=>{const a=r.getAttribute("href")||"";(a==="index.html"||a==="/"||a==="./")&&setNavActive(r)})},{passive:!0})}}function setNavActive(t){const e=t.getAttribute("href")||"",n=t.classList.contains("nav-link-item"),o=t.classList.contains("mobile-nav-link");n&&document.querySelectorAll(".nav-link-item").forEach(a=>a.classList.remove("active")),o&&document.querySelectorAll(".mobile-nav-link").forEach(a=>a.classList.remove("active")),t.classList.add("active");const r=e.split("#")[1]||"";r&&document.querySelectorAll(`.nav-link-item[href*="${r}"], .mobile-nav-link[href*="${r}"]`).forEach(a=>{a.classList.add("active")})}function initHeartbeat(){const t=()=>{if(document.visibilityState!=="visible")return;const e=localStorage.getItem("masar_device_id")||"";fetch(`${API_URL}/api/users/ping`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deviceId:e})}).then(async n=>{n.status===403&&(alert("\u274C \u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0631\u0628\u0637 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0623\u0648 \u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0645\u0646 \u062C\u0647\u0627\u0632 \u0622\u062E\u0631. \u0633\u064A\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C\u0643 \u0627\u0644\u0622\u0646."),localStorage.removeItem("currentUser"),window.location.href="login")}).catch(()=>{})};t(),setInterval(t,60*1e3)}function initRealtimeSync(t){if(t.role==="admin"||t.role==="teacher")return;let e=!1;const n=async()=>{if(!(document.visibilityState!=="visible"||e)){e=!0;try{const o=await fetch(`${API_URL}/api/users/${t._id}`);if(!o.ok)return;const r=await o.json();if(!r.success||!r.user)return;const a=r.user,s=JSON.parse(localStorage.getItem("currentUser"));if(!s)return;let c=!1;const l=b=>(b||[]).map(y=>String(typeof y=="string"?y:y.videoId?._id||y.videoId||y.courseId||y._id||"")).filter(Boolean).sort(),u=JSON.stringify(l(a.subscribedVideos)),i=JSON.stringify(l(s.subscribedVideos)),d=JSON.stringify(l(a.watchedVideos)),m=JSON.stringify(l(s.watchedVideos)),h=JSON.stringify(l(a.subscribedCourses)),f=JSON.stringify(l(s.subscribedCourses)),g=u!==i||d!==m||h!==f;if((g||Number(a.contentPoints||0)!==Number(s.contentPoints||0))&&(c=!0),a.balance!==s.balance&&(c=!0),a.isBlocked!==s.isBlocked){if(a.isBlocked){localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="login";return}c=!0}if(c){const b=Object.assign({},s,a);localStorage.setItem("currentUser",JSON.stringify(b));const y=document.getElementById("userPoints"),w=document.getElementById("mobileUserPoints"),E=document.getElementById("u-content-points");if(E&&(E.textContent=`${Math.max(0,Number(a.contentPoints)||0)} \u0646\u0642\u0637\u0629`),y&&(y.textContent=a.balance!==void 0?a.balance:0),w&&(w.textContent=a.balance!==void 0?a.balance:0),g){const v=await fetch(`${API_URL}/api/videos`);v.ok&&(videos=await v.json()),renderVideos();const p=document.getElementById("student-learning-library"),x=document.getElementById("tab-my-courses");p&&x?.classList.contains("active")&&renderSubscribedVideos()}}}catch{}finally{e=!1}}};setTimeout(n,2e3),setInterval(n,60*1e3)}function showLoginFeedback(t,e="error"){const n=document.getElementById("loginFeedback");n&&(n.textContent=t,n.className=`login-feedback is-${e}`,n.hidden=!1)}function handleLogin(t){t.preventDefault();const e=document.getElementById("loginPhone").value.trim(),n=document.getElementById("loginPassword").value.trim();if(!e||!n)return showLoginFeedback("\u0645\u0646 \u0641\u0636\u0644\u0643 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0623\u0648\u0644\u0627\u064B."),!1;function o(){const s=navigator.userAgent;let c="\u062C\u0647\u0627\u0632 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641";s.match(/Android/i)?c="\u0623\u0646\u062F\u0631\u0648\u064A\u062F":s.match(/iPhone|iPad|iPod/i)?c="\u0622\u064A\u0641\u0648\u0646/\u0622\u064A\u0628\u0627\u062F":s.match(/Windows/i)?c="\u0648\u064A\u0646\u062F\u0648\u0632":s.match(/Macintosh/i)?c="\u0645\u0627\u0643":s.match(/Linux/i)&&(c="\u0644\u064A\u0646\u0643\u0633");let l="\u0645\u062A\u0635\u0641\u062D \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641";return s.match(/Chrome|CriOS/i)?l="\u0643\u0631\u0648\u0645":s.match(/Safari/i)&&!s.match(/Chrome/i)?l="\u0633\u0641\u0627\u0631\u064A":s.match(/Firefox/i)?l="\u0641\u0627\u064A\u0631\u0641\u0648\u0643\u0633":s.match(/Edge/i)&&(l="\u0625\u064A\u062F\u062C"),`${c} (${l})`}const r=localStorage.getItem("masar_device_id")||"",a=o();return fetch(`${API_URL}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({phone:e,password:n,deviceId:r,deviceName:a})}).then(async s=>{const c=await s.json();if(!s.ok)throw new Error(c.message||"\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629");return c}).then(s=>{s.success?(s.deviceId&&localStorage.setItem("masar_device_id",s.deviceId),localStorage.setItem("currentUser",JSON.stringify(s.user)),s.user.role==="admin"?(showLoginFeedback("\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0646\u0635\u0629\u060C \u062C\u0627\u0631\u064A \u0641\u062A\u062D \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645...","success"),window.location.href="admin"):s.user.role==="teacher"||s.user.isTeacherAccount?window.location.href="teacher-dashboard":s.user.role==="assistant"||s.user.role==="teacher"?window.location.href="assistant-hub":(showLoginFeedback("\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u0646\u062C\u0627\u062D\u060C \u0623\u0647\u0644\u0627\u064B \u0628\u0643!","success"),window.location.href="/")):showLoginFeedback(s.message||"\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629")}).catch(s=>{console.error("Login error:",s),showLoginFeedback(s.message||"\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645\u060C \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.")}),!1}function handleLogout(){fetch(`${API_URL}/api/logout`,{method:"POST",credentials:"same-origin"}).catch(()=>{}),localStorage.removeItem("currentUser"),sessionStorage.clear(),window.location.href="/"}function togglePasswordVisibility(t){const e=t.previousElementSibling,n=e.getAttribute("type")==="password";e.setAttribute("type",n?"text":"password"),t.textContent=n?"\u{1F648}":"\u{1F441}\uFE0F"}let currentStep=1;function showStep(t){const e=document.getElementById("registrationForm");if(!e)return;document.querySelectorAll(".form-step").forEach(d=>{d.classList.remove("active")}),e.querySelector(`.form-step[data-step="${t}"]`).classList.add("active"),document.querySelectorAll(".step").forEach(d=>{d.classList.toggle("active",parseInt(d.dataset.step)===t)});const n=localStorage.getItem("platformLanguage")==="en",o=Math.round(t/3*100),r=document.getElementById("register-progress-bar"),a=document.getElementById("register-progress-value"),s=document.getElementById("register-step-title"),c=n?["Step 1","Step 2","Step 3"]:["\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629"];r&&(r.style.width=`${o}%`),a&&(a.textContent=`${o}%`),s&&(s.textContent=c[t-1]||(n?"Create Account":"\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628"));const l=document.getElementById("prevBtn"),u=document.getElementById("nextBtn"),i=document.getElementById("submitBtn");l&&(l.style.display=t>1?"block":"none"),u&&(u.style.display=t<3?"block":"none"),i&&(i.style.display=t===3?"block":"none")}function nextStep(){validateStep(currentStep)&&(currentStep++,currentStep>3&&(currentStep=3),showStep(currentStep),window.scrollTo(0,0))}function previousStep(){currentStep--,currentStep<1&&(currentStep=1),showStep(currentStep),window.scrollTo(0,0)}function validateStep(t){const e=document.getElementById("registrationForm"),o=e.querySelector(`.form-step[data-step="${t}"]`).querySelectorAll("input[required], select[required]"),r=e.querySelector('input[name="educationType"]:checked'),a=r&&r.value==="university";if(t===1){if(!validateArabicNameFields(e))return!1;const s=e.querySelector('input[name="phone"]').value.trim(),c=(e.querySelector('input[name="parentPhone"]')?.value||"").trim(),l=/^01[0125]\d{8}$/;if(!l.test(s))return alert("\u274C \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D. \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0643\u0648\u0646 \u0645\u0646 11 \u0631\u0642\u0645\u0627\u064B \u0648\u064A\u0628\u062F\u0623 \u0628\u0640 010 \u0623\u0648 011 \u0623\u0648 012 \u0623\u0648 015"),!1;if(a){if(c&&!l.test(c))return alert("\u274C \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D (\u0623\u0648 \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u0627\u064B \u0644\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646)"),!1}else{if(!l.test(c))return alert("\u274C \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D. \u064A\u062C\u0628 \u0623\u0646 \u064A\u062A\u0643\u0648\u0646 \u0645\u0646 11 \u0631\u0642\u0645\u0627\u064B \u0648\u064A\u0628\u062F\u0623 \u0628\u0640 010 \u0623\u0648 011 \u0623\u0648 012 \u0623\u0648 015"),!1;if(s===c)return alert("\u274C \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0627\u0644\u0637\u0627\u0644\u0628 \u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0643\u0648\u0646 \u0645\u062A\u0637\u0627\u0628\u0642\u0627\u064B \u0645\u0639 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631"),!1}}if(t===2){if(!e.querySelector('select[name="governorate"]')?.value)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629"),document.getElementById("governorateTrigger")?.focus(),document.getElementById("governorateDropdown")?.removeAttribute("hidden"),document.getElementById("governorateTrigger")?.setAttribute("aria-expanded","true"),!1;if(a){const c=e.querySelector('select[name="university"]')?.value,l=e.querySelector('input[name="otherUniversity"]')?.value.trim();if(!c)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u0629"),!1;if(c==="\u0623\u062E\u0631\u0649"&&!l)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0643\u062A\u0627\u0628\u0629 \u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629"),e.querySelector('input[name="otherUniversity"]')?.focus(),!1}else{const c=e.querySelector('select[name="schoolStage"]');if(!c?.value)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"),c?.focus(),!1;const l=e.querySelector('select[name="grade"]');if(!l||!l.value)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"),!1}}for(let s of o)if(!(a&&s.name==="parentPhone")&&!(a&&s.closest("#schoolFieldsContainer"))&&!(!a&&s.closest("#universityFieldsContainer"))&&!(s.disabled||s.getClientRects().length===0)&&!s.value)return alert("\u274C \u0627\u0644\u0631\u062C\u0627\u0621 \u0645\u0644\u0621 \u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0644 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629"),!1;if(t===3){const s=e.querySelector('input[name="password"]').value,c=e.querySelector('input[name="confirmPassword"]').value;if(s!==c)return alert("\u274C \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0648\u062A\u0623\u0643\u064A\u062F\u0647\u0627 \u063A\u064A\u0631 \u0645\u062A\u0637\u0627\u0628\u0642\u064A\u0646"),!1;if(s.length<6)return alert("\u274C \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u064A\u062C\u0628 \u0623\u0646 \u062A\u0643\u0648\u0646 6 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644"),!1}return!0}function validateArabicNameFields(t){const e=[...t.querySelectorAll("[data-arabic-name]")],n=/^[\u0621-\u063A\u0641-\u064A\u0670\u0649\s]+$/;for(const o of e){const r=o.value.trim().replace(/\s+/g," ");o.value=r;const a=r.split(" ").filter(Boolean),s=!!r&&n.test(r)&&(a.length===3||a.length===4)&&a.every(c=>c.length>=2);if(o.classList.toggle("input-language-error",!s&&!!r),o.setAttribute("aria-invalid",String(!s&&!!r)),!s)return alert("\u274C \u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0645\u0646 \u062B\u0644\u0627\u062B \u0623\u0648 \u0623\u0631\u0628\u0639 \u0643\u0644\u0645\u0627\u062A\u060C \u0628\u062F\u0648\u0646 \u0623\u0631\u0642\u0627\u0645 \u0623\u0648 \u062D\u0631\u0648\u0641 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629."),o.focus(),!1}return!0}function initArabicNameInputs(){document.querySelectorAll("[data-arabic-name]").forEach(t=>{t.addEventListener("input",()=>{const e=/[^\u0621-\u063A\u0641-\u064A\u0670\u0649\s]/.test(t.value),n=t.value.trim().split(/\s+/).filter(Boolean).length>4,o=e||n;t.classList.toggle("input-language-error",o),t.setAttribute("aria-invalid",String(o)),t.title=e?"\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0641\u0642\u0637":n?"\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A \u0623\u0648 \u0627\u0644\u0631\u0628\u0627\u0639\u064A":""})})}function initSearchableGovernorateSelect(){const t=document.getElementById("governoratePicker"),e=document.getElementById("governorateSelect"),n=document.getElementById("governorateTrigger"),o=document.getElementById("governorateSelectedLabel"),r=document.getElementById("governorateDropdown"),a=document.getElementById("governorateSearch"),s=document.getElementById("governorateOptions");if(!t||!e||!n||!o||!r||!a||!s)return;const c=d=>String(d||"").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").toLocaleLowerCase("ar").trim(),l=[...e.options].filter(d=>d.value),u=d=>{const m=c(d),h=l.filter(f=>c(f.textContent).includes(m));if(s.replaceChildren(),!h.length){const f=document.createElement("div");f.className="search-select-empty",f.textContent="\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u062D\u0627\u0641\u0638\u0629 \u0628\u0647\u0630\u0627 \u0627\u0644\u0627\u0633\u0645",s.appendChild(f);return}h.forEach(f=>{const g=document.createElement("button");g.type="button",g.className="search-select-option",g.setAttribute("role","option"),g.setAttribute("aria-selected",String(e.value===f.value)),g.textContent=f.textContent,g.addEventListener("click",()=>{e.value=f.value,o.textContent=f.textContent,n.setAttribute("aria-label",f.textContent),e.dispatchEvent(new Event("change",{bubbles:!0})),i()}),s.appendChild(g)})},i=()=>{r.hidden=!0,n.setAttribute("aria-expanded","false")};n.addEventListener("click",()=>{const d=r.hidden;r.hidden=!d,n.setAttribute("aria-expanded",String(d)),d&&(a.value="",u(""))}),a.addEventListener("input",()=>u(a.value)),a.addEventListener("keydown",d=>{d.key==="Escape"&&(i(),n.focus()),d.key==="ArrowDown"&&s.querySelector(".search-select-option")?.focus()}),e.addEventListener("change",()=>{const d=l.find(m=>m.value===e.value);o.textContent=d?.textContent||"\u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643",n.setAttribute("aria-label",d?.textContent||"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629")}),document.addEventListener("click",d=>{t.contains(d.target)||i()}),u("")}function onSchoolStageChange(t){const e=document.getElementById("gradeSelect"),n=document.getElementById("schoolGradeRow"),o=document.getElementById("schoolStageSelect");if(!e||!n||!o)return;const a={prep:["\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A"],secondary:["\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A"]}[t]||[];e.replaceChildren(new Option("\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A","")),a.forEach(s=>e.add(new Option(s,s))),e.value="",e.disabled=!a.length,e.required=!!a.length,n.style.display=a.length?"":"none",o.setAttribute("aria-invalid","false"),updateSectionVisibility()}function onEducationTypeChange(t){const e=t==="university",n=document.getElementById("eduCardSchool"),o=document.getElementById("eduCardUniversity"),r=document.getElementById("schoolFieldsContainer"),a=document.getElementById("universityFieldsContainer"),s=document.getElementById("gradeSelect"),c=document.getElementById("schoolStageSelect"),l=document.querySelector('#sectionGroup select[name="section"]'),u=document.querySelector('select[name="secondLanguage"]'),i=document.getElementById("parentPhoneInput"),d=document.getElementById("parentPhoneLabel"),m=document.getElementById("parentPhoneHelp");n&&o&&(n.classList.toggle("active",!e),o.classList.toggle("active",e)),r&&a&&(r.style.display=e?"none":"block",a.style.display=e?"block":"none"),c&&(c.required=!e),s&&(s.required=!e&&!!c?.value,s.disabled=e||!c?.value),l&&(l.required=!e),u&&(u.required=!e);const h=document.getElementById("universitySelect");if(h&&(h.required=e),e)updateOtherUniversityRow();else{const f=document.getElementById("otherUniversityInput");f&&(f.required=!1)}updateSectionVisibility(),i&&d&&(i.required=!e,d.textContent=e?"\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A \u0644\u0644\u062C\u0627\u0645\u0639\u064A\u064A\u0646)":"\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631*",m&&(m.style.display=e?"block":"none"))}function updateOtherUniversityRow(){const t=document.getElementById("universitySelect")?.value,e=document.getElementById("otherUniversityRow"),n=document.getElementById("otherUniversityGroup"),o=document.getElementById("otherUniversityInput"),r=t==="\u0623\u062E\u0631\u0649";n&&(n.style.display=r?"block":"none"),o&&(o.required=r),e&&(e.style.display=r?"":"none")}function onUniversityChange(t){updateOtherUniversityRow(),t==="\u0623\u062E\u0631\u0649"&&document.getElementById("otherUniversityInput")?.focus()}function onApplicantTypeChange(t){const e=t==="teacher",n=t==="professor",o=t==="company";["chipProviderTeacher","chipProviderProfessor","chipProviderCompany"].forEach(y=>{const w=document.getElementById(y);w&&w.classList.remove("active")}),e&&document.getElementById("chipProviderTeacher")?.classList.add("active"),n&&document.getElementById("chipProviderProfessor")?.classList.add("active"),o&&document.getElementById("chipProviderCompany")?.classList.add("active");const r=document.getElementById("professorFieldsGroup"),a=document.getElementById("companyFieldsGroup"),s=document.getElementById("teacherSubjectGroup"),c=document.getElementById("customSpecialtyGroup"),l=document.getElementById("teacherGradeFieldset"),u=document.getElementById("higherGradeFieldset"),i=document.getElementById("applicantNameLabel"),d=document.getElementById("applicantNameHelp"),m=document.getElementById("applicantPhotoLabel"),h=document.getElementById("applicantPhotoHelp"),f=document.getElementById("customSpecialtyLabel"),g=document.getElementById("customSpecialtyInput"),b=document.getElementById("higherGradeLegend");r&&(r.style.display=n?"block":"none"),a&&(a.style.display=o?"block":"none"),s&&(s.style.display=e?"block":"none"),c&&(c.style.display=e?"none":"block"),l&&(l.style.display=e?"block":"none"),u&&(u.style.display=e?"none":"block"),e?(i&&(i.textContent="\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0631\u0628\u0627\u0639\u064A *"),d&&(d.textContent="\u064A\u0645\u0643\u0646 \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629."),m&&(m.textContent="\u0635\u0648\u0631\u0629 \u0634\u062E\u0635\u064A\u0629 \u0648\u0627\u0636\u062D\u0629 *"),h&&(h.textContent="\u0635\u0648\u0631\u0629 \u062D\u062F\u064A\u062B\u0629 \u0648\u0648\u0627\u0636\u062D\u0629 \u0644\u0644\u0648\u062C\u0647. \u062A\u064F\u0631\u0633\u0644 \u0644\u0644\u0625\u062F\u0627\u0631\u0629 \u0641\u0642\u0637 \u0648\u0644\u0646 \u062A\u0638\u0647\u0631 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.")):n?(i&&(i.textContent="\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A (\u062B\u0644\u0627\u062B\u064A \u0623\u0648 \u0631\u0628\u0627\u0639\u064A) *"),d&&(d.textContent="\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A \u0643\u0645\u0627 \u064A\u0638\u0647\u0631 \u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062C\u0627\u0645\u0639\u0629."),m&&(m.textContent="\u0635\u0648\u0631\u0629 \u0634\u062E\u0635\u064A\u0629 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 *"),h&&(h.textContent="\u0635\u0648\u0631\u0629 \u0631\u0633\u0645\u064A\u0629 \u0644\u0627\u0626\u0642\u0629 \u0644\u0639\u0636\u0648 \u0647\u064A\u0626\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0633."),f&&(f.textContent="\u0627\u0644\u0645\u0642\u0631\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u064A \u0623\u0648 \u0627\u0644\u062A\u062E\u0635\u0635 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A *"),g&&(g.placeholder="\u0645\u062B\u0627\u0644: \u0647\u064A\u0627\u0643\u0644 \u0628\u064A\u0627\u0646\u0627\u062A \u0648\u062E\u0648\u0627\u0631\u0632\u0645\u064A\u0627\u062A\u060C \u062A\u0634\u0631\u064A\u062D \u0648\u0628\u0627\u062B\u0648\u0644\u0648\u062C\u064A\u060C \u0641\u064A\u0632\u064A\u0627\u0621 \u062C\u0648\u0627\u0645\u062F..."),b&&(b.textContent="\u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629 *")):o&&(i&&(i.textContent="\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u0624\u0648\u0644 / \u0627\u0644\u0645\u0641\u0648\u0636 \u0644\u0644\u0634\u0631\u0643\u0629 *"),d&&(d.textContent="\u0627\u0633\u0645 \u0627\u0644\u0634\u062E\u0635 \u0627\u0644\u0645\u0645\u062B\u0644 \u0644\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062F\u0631\u064A\u0628\u064A."),m&&(m.textContent="\u0634\u0639\u0627\u0631 \u0627\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0645\u0631\u0643\u0632 (Logo) *"),h&&(h.textContent="\u0627\u0631\u0641\u0639 \u0644\u0648\u062C\u0648 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u062C\u0648\u062F\u0629 \u0648\u0627\u0636\u062D\u0629 (PNG/JPG)."),f&&(f.textContent="\u0645\u062C\u0627\u0644 \u0648\u062A\u062E\u0635\u0635 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u062A\u062F\u0631\u064A\u0628 *"),g&&(g.placeholder="\u0645\u062B\u0627\u0644: \u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0628\u0631\u0645\u062C\u064A\u0627\u062A \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0644\u063A\u0627\u062A \u0648\u062A\u0631\u062C\u0645\u0629\u060C \u0625\u062F\u0627\u0631\u0629 \u0623\u0639\u0645\u0627\u0644..."),b&&(b.textContent="\u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629 \u0644\u0644\u0643\u0648\u0631\u0633\u0627\u062A *"))}function setRegistrationType(t,e){const n=t==="teacher",o=document.getElementById("registrationForm"),r=document.getElementById("teacherApplicationForm"),a=document.querySelector(".register-progress"),s=document.querySelector(".steps-indicator"),c=document.querySelector(".form-subtitle");!o||!r||(o.hidden=n,r.hidden=!n,a&&(a.hidden=n),s&&(s.hidden=n),c&&(c.textContent=n?"\u0627\u0646\u0636\u0645 \u0643\u0634\u0631\u064A\u0643 \u062A\u0639\u0644\u064A\u0645\u064A \u0641\u064A \u0627\u0644\u0645\u0646\u0635\u0629":"\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F"),document.querySelectorAll(".registration-type").forEach(l=>{const u=l===e;l.classList.toggle("active",u),l.setAttribute("aria-selected",String(u))}))}function showRegistrationMessage(t,e="success"){return window.Swal?window.Swal.fire({icon:e,title:e==="success"?"\u062A\u0645 \u0628\u0646\u062C\u0627\u062D":"\u062A\u0639\u0630\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644",text:t,confirmButtonText:"\u062D\u0633\u0646\u064B\u0627"}):(alert(t),Promise.resolve())}async function handleTeacherApplication(t){t.preventDefault();const e=t.currentTarget,n=e.querySelector('input[name="applicantType"]:checked'),o=n?n.value:"teacher",r=o==="teacher",a=o==="professor",s=o==="company",c=e.elements.fullName.value.trim().replace(/\s+/g," ");let l="",u="",i="",d="",m=[];r?(l=e.elements.subject?.value||"",m=Array.from(e.querySelectorAll('#teacherGradeFieldset input[name="teacherGrades"]:checked')).map(p=>p.value)):a?(i=e.elements.profTitle?.value||"\u062F\u0643\u062A\u0648\u0631",u=e.elements.profOrganization?.value.trim()||"",l=e.elements.customSpecialty?.value.trim()||"",m=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(p=>p.value),m.length||(m=["\u062C\u0645\u064A\u0639 \u0627\u0644\u0641\u0631\u0642 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629"])):s&&(i="\u0634\u0631\u0643\u0629 / \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629",u=e.elements.companyName?.value.trim()||c,d=e.elements.companyWebsite?.value.trim()||"",l=e.elements.customSpecialty?.value.trim()||"",m=Array.from(e.querySelectorAll('#higherGradeFieldset input[name="teacherGrades"]:checked')).map(p=>p.value),m.length||(m=["\u0645\u0633\u0627\u0631\u0627\u062A \u0645\u0647\u0646\u064A\u0629","\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0633\u062A\u0648\u064A\u0627\u062A"]));const h=e.elements.phone.value.trim(),f=e.elements.whatsapp.value.trim(),g=e.elements.email.value.trim().toLowerCase(),b=e.elements.photo.files[0],y=/^01[0125]\d{8}$/,w=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/,E=/^[A-Za-z\u0621-\u063A\u0641-\u064A\u0670\u0649\s.'-]+$/u,v=e.querySelector('button[type="submit"]');if(!E.test(c))return showRegistrationMessage("\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0628\u062D\u0631\u0648\u0641 \u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0635\u062D\u064A\u062D\u0629.","error"),e.elements.fullName.focus(),!1;if(r&&c.split(" ").filter(Boolean).length<4)return showRegistrationMessage("\u0627\u0643\u062A\u0628 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0631\u0628\u0627\u0639\u064A \u0628\u062D\u0631\u0648\u0641 \u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0641\u0642\u0637.","error"),e.elements.fullName.focus(),!1;if(a&&(!u||!l))return showRegistrationMessage("\u0627\u0644\u0631\u062C\u0627\u0621 \u0643\u062A\u0627\u0628\u0629 \u0627\u0633\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0648\u0627\u0644\u0643\u0644\u064A\u0629 \u0648\u0627\u0644\u0645\u0642\u0631\u0631 \u0627\u0644\u062C\u0627\u0645\u0639\u064A.","error"),!1;if(s&&(!u||!l))return showRegistrationMessage("\u0627\u0644\u0631\u062C\u0627\u0621 \u0643\u062A\u0627\u0628\u0629 \u0627\u0633\u0645 \u0627\u0644\u0634\u0631\u0643\u0629 \u0623\u0648 \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629 \u0648\u0645\u062C\u0627\u0644 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A.","error"),!1;if(r&&(!l||!m.length))return showRegistrationMessage("\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644.","error"),!1;if(!y.test(h)||!y.test(f))return showRegistrationMessage("\u0623\u062F\u062E\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0635\u0631\u064A\u064A\u0646 \u0635\u062D\u064A\u062D\u064A\u0646.","error"),!1;if(!w.test(g))return showRegistrationMessage("\u0627\u0643\u062A\u0628 \u0628\u0631\u064A\u062F\u0627\u064B \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0627\u064B \u0635\u062D\u064A\u062D\u0627\u064B \u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644.","error"),e.elements.email.focus(),!1;if(!b||!["image/jpeg","image/png","image/webp"].includes(b.type))return showRegistrationMessage("\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0623\u0648 \u0634\u0639\u0627\u0631 \u0648\u0627\u0636\u062D \u0628\u0635\u064A\u063A\u0629 JPG \u0623\u0648 PNG \u0623\u0648 WEBP.","error"),!1;if(b.size>8*1024*1024)return showRegistrationMessage("\u062D\u062C\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u064A\u062C\u0628 \u0623\u0644\u0627 \u064A\u062A\u062C\u0627\u0648\u0632 8 \u0645\u064A\u062C\u0627\u0628\u0627\u064A\u062A.","error"),!1;try{v&&(v.disabled=!0,v.dataset.originalText=v.innerHTML,v.innerHTML='<i class="ti ti-loader-2"></i> \u062C\u0627\u0631\u064D \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628...');const p=new FormData;p.append("applicantType",o),p.append("fullName",c),p.append("subject",l),p.append("organization",u),p.append("title",i),p.append("website",d),m.forEach(A=>p.append("grades",A)),p.append("phone",h),p.append("whatsapp",f),p.append("email",g),p.append("photo",b);const x=await fetch(`${API_URL}/api/teacher-applications`,{method:"POST",body:p}),S=await x.json().catch(()=>({}));if(!x.ok||!S.success)throw new Error(S.message||"\u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645.");e.reset(),await showRegistrationMessage(S.message,"success"),setRegistrationType("student",document.querySelector(".registration-type"))}catch(p){showRegistrationMessage(p.message||"\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.","error")}finally{v&&(v.disabled=!1,v.innerHTML=v.dataset.originalText||'<i class="ti ti-send"></i> \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645')}return!1}function handleRegister(t){if(t.preventDefault(),!validateStep(1)||!validateStep(2)||!validateStep(3))return!1;const e=t.target,n=e.querySelector('input[name="educationType"]:checked'),o=n?n.value:"school",r=o==="university",a=e.querySelector('input[name="username"]').value,s=e.querySelector('input[name="password"]').value,c=e.querySelector('input[name="fullName"]').value.trim().replace(/\s+/g," "),l=c.split(" ").filter(Boolean),[u,i,d,m]=l.length===3?[l[0],"","",l.slice(1).join(" ")]:l,h=e.querySelector('input[name="birthDate"]').value,f=e.querySelector('input[name="phone"]').value,g=e.querySelector('input[name="parentPhone"]')?.value||"",b=e.querySelector('input[name="nationalId"]').value,y=e.querySelector('select[name="governorate"]').value;let w="",E="",v="",p="";r?(p=e.querySelector('select[name="university"]')?.value||"",p==="\u0623\u062E\u0631\u0649"&&(p=e.querySelector('input[name="otherUniversity"]')?.value.trim()||"\u0623\u062E\u0631\u0649"),w="\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A"):(w=e.querySelector('select[name="grade"]')?.value||"",E=e.querySelector('select[name="section"]')?.value||"",v=e.querySelector('select[name="secondLanguage"]')?.value||"");const x={username:a,fullName:c,firstName:u,secondName:i,thirdName:d,lastName:m,birthDate:h,phone:f,parentPhone:g,nationalId:b,governorate:y,grade:w,section:E,secondLanguage:v,password:s,educationType:o,university:p};return fetch(`${API_URL}/api/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x)}).then(S=>S.json()).then(S=>{S.success?(alert("\u2705 \u062A\u0645 \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628 \u0628\u0646\u062C\u0627\u062D!"),localStorage.setItem("currentUser",JSON.stringify(S.user)),window.location.href="/"):alert("\u274C \u062E\u0637\u0623: "+S.message)}).catch(S=>{alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"),console.error(S)}),!1}function updateSectionVisibility(){const t=document.getElementById("gradeSelect"),e=document.getElementById("sectionGroup"),n=e?e.querySelector('select[name="section"]'):null;if(!t||!e||!n)return;const o=document.querySelector('select[name="secondLanguage"]'),r=document.getElementById("secondLanguageGroup");if(document.querySelector('input[name="educationType"]:checked')?.value==="university"){n.required=!1,o&&(o.required=!1);return}if(!t.value){e.style.display="none",n.required=!1,n.value="",r&&(r.style.display="none"),o&&(o.required=!1,o.value="");return}r&&(r.style.display=""),o&&(o.required=!0),["\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A","\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A"].includes(t.value)?(e.style.display="none",n.required=!1,n.value=""):(e.style.display="block",n.required=!0)}document.addEventListener("DOMContentLoaded",()=>{const t=document.getElementById("nationalId"),e=document.getElementById("birthDate");!t||!e||t.addEventListener("input",n=>{let o=n.target.value;if(o=o.replace(/[٠-٩]/g,r=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(r)),o=o.replace(/\D/g,""),n.target.value=o,o.length===14){const r=o[0],a=o.substring(1,3),s=o.substring(3,5),c=o.substring(5,7);let l="";if(r==="2")l="19"+a;else if(r==="3")l="20"+a;else{alert("\u274C \u0631\u0642\u0645 \u0642\u0648\u0645\u064A \u063A\u064A\u0631 \u0635\u062D\u064A\u062D (\u0627\u0644\u0642\u0631\u0646 \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 2 \u0623\u0648 3)");return}e.value=`${l}-${s}-${c}`}else e.value=""})});function initMasarChatbot(t){if(document.getElementById("masarChatbotBtn"))return;const e=window.location.pathname.toLowerCase();if(e.includes("/admin")||e.includes("/watch"))return;if(!document.getElementById("masarChatbotStyles")){const d=document.createElement("style");d.id="masarChatbotStyles",d.textContent=`
            /* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
               \u{1F916} \u0631\u0648\u0628\u0648\u062A EDGE \u2014 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A \u0627\u0644\u0639\u0627\u0626\u0645
            \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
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

            /* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
               \u{1F4AC} \u0646\u0627\u0641\u0630\u0629 \u0627\u0644\u0634\u0627\u062A \u0628\u0648\u062A \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A
            \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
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
        `,document.head.appendChild(d)}const n=document.createElement("div");n.className="masar-chatbot-btn",n.id="masarChatbotBtn",n.setAttribute("title","\u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A EDGE"),n.innerHTML=`
        <div class="edge-robot-bubble" id="edgeRobotBubble">\u0645\u0633\u0627\u0639\u062F EDGE \u0627\u0644\u0630\u0643\u064A \u{1F4AC}</div>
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
    `;const o=document.createElement("div");o.className="masar-chatbot-window",o.id="masarChatbotWindow";const r=t?t.firstName:"\u0637\u0627\u0644\u0628\u0646\u0627 \u0627\u0644\u0639\u0632\u064A\u0632",a=String(r).replace(/[<>]/g,"");window.masarChatHistory=[],o.innerHTML=`
        <div class="chatbot-header">
            <div class="chatbot-header-info">
                <div class="chatbot-avatar-mini">\u{1F916}</div>
                <div>
                    <h4 style="margin:0; font-size:0.95rem; font-weight:800;">\u0631\u0648\u0628\u0648\u062A EDGE \u2014 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A</h4>
                    <span style="font-size:0.72rem; opacity:0.85;"><span class="chatbot-status"></span>\u062C\u0627\u0647\u0632 \u0644\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u0648\u0631\u0627\u064B</span>
                </div>
            </div>
            <button class="chatbot-close-btn" id="chatbotCloseBtn" title="\u0625\u063A\u0644\u0627\u0642">\u2715</button>
        </div>
        <div class="chatbot-messages" id="chatbotMessages">
            <div class="chat-msg bot">
                \u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 <b>${a}</b> \u0641\u064A \u0645\u0646\u0635\u0629 EDGE Academy! \u{1F916}\u2728<br>
                \u0623\u0646\u0627 <b>\u0631\u0648\u0628\u0648\u062A EDGE</b>\u060C \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A \u0641\u064A \u0627\u0644\u0645\u0646\u0635\u0629.. \u0627\u0633\u0623\u0644\u0646\u064A \u0639\u0646 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\u060C \u0634\u062D\u0646 \u0627\u0644\u0623\u0643\u0648\u0627\u062F\u060C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u060C \u0623\u0648 \u0623\u064A \u0634\u064A\u0621 \u062A\u062D\u062A\u0627\u062C\u0647!
                <div class="chatbot-faq-container">
                    <span class="faq-pill" onclick="sendFaqRequest('\u0643\u064A\u0641 \u0623\u0634\u062D\u0646 \u0643\u0648\u062F\u061F')">\u{1F4B3} \u0643\u064A\u0641 \u0623\u0634\u062D\u0646 \u0643\u0648\u062F\u061F</span>
                    <span class="faq-pill" onclick="sendFaqRequest('\u0643\u064A\u0641 \u0623\u062F\u062E\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u061F')">\u{1F4DD} \u0643\u064A\u0641 \u0623\u062F\u062E\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u061F</span>
                    <span class="faq-pill" onclick="sendFaqRequest('\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0627 \u062A\u0639\u0645\u0644')">\u{1F3AC} \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0644\u0627 \u062A\u0639\u0645\u0644</span>
                    <span class="faq-pill" onclick="sendFaqRequest('\u0631\u0642\u0645 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A')">\u{1F4DE} \u0631\u0642\u0645 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A</span>
                </div>
            </div>
        </div>
        <form class="chatbot-input-area" id="chatbotForm">
            <input type="text" id="chatbotInput" placeholder="\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0647\u0646\u0627 \u0644\u0631\u0648\u0628\u0648\u062A EDGE..." autocomplete="off">
            <button type="button" id="chatbotSendBtn">\u0625\u0631\u0633\u0627\u0644</button>
        </form>
    `,document.body.appendChild(n),document.body.appendChild(o),n.addEventListener("click",d=>{d.stopPropagation();const m=o.classList.toggle("active"),h=document.getElementById("edgeRobotBubble");h&&(h.textContent=m?"\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u2715":"\u0645\u0633\u0627\u0639\u062F EDGE \u0627\u0644\u0630\u0643\u064A \u{1F4AC}"),m&&setTimeout(()=>{const f=document.getElementById("chatbotInput");f&&f.focus()},100)});const s=document.getElementById("chatbotCloseBtn");s&&s.addEventListener("click",d=>{d.stopPropagation(),o.classList.remove("active");const m=document.getElementById("edgeRobotBubble");m&&(m.textContent="\u0645\u0633\u0627\u0639\u062F EDGE \u0627\u0644\u0630\u0643\u064A \u{1F4AC}")});const c=o.querySelector("#chatbotForm"),l=o.querySelector("#chatbotInput"),u=o.querySelector("#chatbotSendBtn");function i(d){if(d&&(d.preventDefault&&d.preventDefault(),d.stopPropagation&&d.stopPropagation()),!l)return;const m=String(l.value||"").trim();m&&(l.value="",sendBotMessage(m))}c&&c.addEventListener("submit",i),u&&u.addEventListener("click",i),l&&l.addEventListener("keydown",d=>{d.key==="Enter"&&(d.preventDefault(),i(d))}),document.addEventListener("click",d=>{if(o.classList.contains("active")&&!o.contains(d.target)&&!n.contains(d.target)){o.classList.remove("active");const m=document.getElementById("edgeRobotBubble");m&&(m.textContent="\u0645\u0633\u0627\u0639\u062F EDGE \u0627\u0644\u0630\u0643\u064A \u{1F4AC}")}})}window.sendFaqRequest=function(t){typeof sendBotMessage=="function"&&sendBotMessage(t)},window.handleBotSendMessage=function(t){t&&t.preventDefault&&t.preventDefault();const e=document.getElementById("chatbotInput");if(!e)return;const n=String(e.value||"").trim();n&&(e.value="",sendBotMessage(n))};async function sendBotMessage(t){const e=document.getElementById("chatbotInput"),n=document.getElementById("chatbotSendBtn")||document.querySelector("#chatbotForm button");if(!t)return;appendChatMessage(t,"user"),window.masarChatHistory=[...window.masarChatHistory||[],{role:"user",content:t}].slice(-10);const o=appendChatMessage("\u0631\u0648\u0628\u0648\u062A EDGE \u064A\u0641\u0643\u0631... \u{1F916}","bot typing"),r=String(t).trim().toLowerCase();if(/^(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم|صباح الخير|مساء الخير|هلا|هاي|hi|hello)$/.test(r)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 \u0628\u0637\u0644! \u{1F44B} \u0623\u0646\u0627 \u0631\u0648\u0628\u0648\u062A EDGE\u060C \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A \u0641\u064A \u0645\u0646\u0635\u0629 EDGE Academy.. \u0623\u0646\u0627 \u0647\u0646\u0627 \u0644\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u064A \u0623\u064A \u0633\u0624\u0627\u0644 \u0639\u0646 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\u060C \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A\u060C \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u060C \u0648\u0634\u062D\u0646 \u0627\u0644\u0623\u0643\u0648\u0627\u062F!","bot")},200);return}if(/^(شكرا|شكراً|تسلم|الله يخليك|تمام)$/.test(r)){setTimeout(()=>{o&&o.parentNode&&o.remove(),appendChatMessage("\u0627\u0644\u0639\u0641\u0648 \u064A\u0627 \u0628\u0637\u0644! \u{1F680}\u2728 \u0623\u0646\u0627 \u0641\u064A \u062E\u062F\u0645\u062A\u0643 \u062F\u0627\u064A\u0645\u0627\u064B \u0648\u0623\u062A\u0645\u0646\u0649 \u0644\u0643 \u062F\u0631\u062C\u0627\u062A \u0645\u0645\u062A\u0627\u0632\u0629 \u0648\u0627\u0644\u062A\u0641\u0648\u0642 \u062F\u0627\u0626\u0645\u0627\u064B.","bot")},200);return}e&&(e.disabled=!0),n&&(n.disabled=!0);const a=new AbortController,s=setTimeout(()=>a.abort(),3e4);try{const c=await fetch(`${API_URL}/api/chat`,{method:"POST",signal:a.signal,credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,history:window.masarChatHistory.slice(0,-1)})});clearTimeout(s);const l=await c.json().catch(()=>({}));o&&o.parentNode&&o.remove(),c.ok&&l&&l.success&&l.reply?(appendChatMessage(l.reply,"bot"),window.masarChatHistory=[...window.masarChatHistory,{role:"assistant",content:l.reply}].slice(-10)):appendChatMessage(getLocalChatFallback(t),"bot")}catch{clearTimeout(s),o&&o.parentNode&&o.remove(),appendChatMessage(getLocalChatFallback(t),"bot")}finally{e&&(e.disabled=!1,e.focus()),n&&(n.disabled=!1)}}function getLocalChatFallback(t){const e=String(t||"").toLowerCase();return/(ازيك|عامل ايه|شخبارك|أهلاً|اهلا|مرحبا|سلام عليكم|السلام عليكم)/.test(e)?"\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 \u0628\u0637\u0644! \u{1F44B} \u0623\u0646\u0627 \u0631\u0648\u0628\u0648\u062A EDGE\u060C \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A \u0641\u064A \u0645\u0646\u0635\u0629 EDGE Academy.. \u0627\u0633\u0623\u0644\u0646\u064A \u0639\u0646 \u0623\u064A \u062D\u0627\u062C\u0629 \u062A\u062D\u062A\u0627\u062C\u0647\u0627!":/(نكت|نكتة|اضحك|ضحكني)/.test(e)?"\u0645\u0631\u0629 \u0637\u0627\u0644\u0628 \u0642\u0627\u0644 \u0644\u0644\u0645\u062F\u0631\u0633: \u064A\u0646\u0641\u0639 \u0623\u062A\u0639\u0644\u0645 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u0623\u0630\u0627\u0643\u0631\u061F \u0642\u0627\u0644\u0647: \u064A\u0646\u0641\u0639\u060C \u0628\u0633 \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0645\u0634 \u0647\u062A\u062A\u0639\u0644\u0645 \u0645\u0639\u0627\u0643 \u{1F604}":/(كود|شحن|تفعيل)/.test(e)?"\u0644\u062A\u0641\u0639\u064A\u0644 \u0643\u0648\u062F \u0645\u062D\u0627\u0636\u0631\u0629\u060C \u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u062B\u0645 \u0627\u062E\u062A\u064E\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0648\u0623\u062F\u062E\u0644 \u0643\u0648\u062F \u0627\u0644\u0634\u062D\u0646 \u0641\u064A \u0627\u0644\u062D\u0642\u0644 \u0627\u0644\u0645\u062E\u0635\u0635.":/(امتحان|اختبار|درجات)/.test(e)?"\u0647\u062A\u0644\u0627\u0642\u064A \u0643\u0627\u0641\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0642\u0633\u0645 \xAB\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\xBB \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0639\u0644\u0648\u064A\u0629.":/(دعم|فني|تواصل|واتس)/.test(e)?"\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0639\u0628\u0631 \u0632\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0645\u0648\u062C\u0648\u062F \u0623\u0633\u0641\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629.":"\u0623\u0646\u0627 \u0631\u0648\u0628\u0648\u062A EDGE\u060C \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A! \u062C\u0627\u0647\u0632 \u0644\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0645\u0646\u0635\u0629\u060C \u0627\u0633\u0623\u0644\u0646\u064A \u0641\u064A \u0623\u064A \u0648\u0642\u062A \u{1F916}\u2728"}function appendChatMessage(t,e){const n=document.getElementById("chatbotMessages");if(!n)return;const o=document.createElement("div");return o.className=`chat-msg ${e}`,o.innerHTML=String(t||"").replace(/\n/g,"<br>"),n.appendChild(o),n.scrollTop=n.scrollHeight,o}function getBotRuleResponse(t){const e=t.toLowerCase().trim();return e.includes("\u0643\u0648\u062F")||e.includes("\u0634\u062D\u0646")||e.includes("\u0627\u0634\u062D\u0646")||e.includes("\u062A\u0641\u0639\u064A\u0644")?`\u0644\u0634\u062D\u0646 \u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0633\u0646\u062A\u0631 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0628\u062D\u0633\u0627\u0628\u0643\u060C \u064A\u0631\u062C\u0649 \u0627\u062A\u0651\u0628\u0627\u0639 \u0627\u0644\u0622\u062A\u064A [16]:

        <br>1. \u0627\u0630\u0647\u0628 \u0644\u0635\u0641\u062D\u0629 <b>\u062D\u0633\u0627\u0628\u064A</b> \u0627\u0644\u0634\u062E\u0635\u064A [16].

        <br>2. \u0627\u062E\u062A\u0631 \u062E\u0627\u0646\u0629 <b>\u0634\u062D\u0646 \u0643\u0648\u062F \u0633\u0646\u062A\u0631</b> \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062C\u0627\u0646\u0628\u064A\u0629 [16].

        <br>3. \u0642\u0645 \u0628\u0644\u0635\u0642 \u0627\u0644\u0643\u0648\u062F \u0648\u0627\u0636\u063A\u0637 <b>\u062A\u062D\u0642\u0642</b> \u0644\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633 \u0628\u062D\u0633\u0627\u0628\u0643 \u0644\u0644\u0623\u0628\u062F [16]!`:e.includes("\u0627\u0645\u062A\u062D\u0627\u0646")||e.includes("\u0627\u062E\u062A\u0628\u0627\u0631")||e.includes("\u062D\u0644")||e.includes("\u062F\u0631\u062C\u0627\u062A")?`\u0644\u062F\u062E\u0648\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0635\u0641\u0643 [2]:

        <br>1. \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0642\u0633\u0645 <b>\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A</b> \u0641\u064A \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0639\u0644\u0648\u064A\u0629 \u0644\u0644\u0645\u0648\u0642\u0639 [2].

        <br>2. \u0627\u062E\u062A\u0631 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0627\u0644\u0645\u062E\u0635\u0635 \u0644\u0645\u0627\u062F\u062A\u0643 \u0648\u0627\u0636\u063A\u0637 <b>\u0627\u0628\u062F\u0623 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646</b> [2].

        <br>\xE2\u0161\xA0\xEF\xB8\x8F \u062A\u0646\u0628\u064A\u0647 \u0647\u0627\u0645: \u0646\u0638\u0627\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0623\u0645\u0646 \u0628\u0627\u0644\u0643\u0627\u0645\u0644\u060C \u0644\u0630\u0627 \u064A\u0631\u062C\u0649 \u0639\u062F\u0645 \u0645\u063A\u0627\u062F\u0631\u0629 \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0623\u0648 \u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0644\u062A\u0628\u0648\u064A\u0628\u0627\u062A \u0623\u062E\u0631\u0649 \u0644\u062A\u0641\u0627\u062F\u064A \u063A\u0644\u0642 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0648\u062A\u0642\u062F\u064A\u0645\u0647 \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B \u0628\u062D\u0633\u0627\u0628\u0643 [2]!`:e.includes("\u0644\u0627 \u062A\u0639\u0645\u0644")||e.includes("\u0634\u063A\u0627\u0644")||e.includes("\u0645\u0634\u0643\u0644\u0629")||e.includes("\u0641\u064A\u062F\u064A\u0648")||e.includes("\u0635\u0648\u062A")||e.includes("\u064A\u0641\u062A\u062D")?`\u0625\u0630\u0627 \u0648\u0627\u062C\u0647\u062A\u0643 \u0645\u0634\u0643\u0644\u0629 \u0641\u064A \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A\u060C \u064A\u0631\u062C\u0649 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0622\u062A\u064A [11]:

        <br>1. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0641\u0639\u064A\u0644 \u0643\u0648\u062F \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u062D\u0633\u0627\u0628\u0643 \u0623\u0648\u0644\u0627\u064B [11].

        <br>2. \u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0634\u0628\u0643\u0629 \u0627\u0644\u0625\u0646\u062A\u0631\u0646\u062A \u0644\u062F\u064A\u0643 \u0648\u0639\u0645\u0644 \u062A\u062D\u062F\u064A\u062B (Refresh) \u0644\u0644\u0635\u0641\u062D\u0629 [11].

        <br>3. \u0646\u0646\u0635\u062D \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0645\u062A\u0635\u0641\u062D <b>Google Chrome</b> \u0644\u0636\u0645\u0627\u0646 \u0639\u0645\u0644 \u0645\u0634\u063A\u0644 \u0627\u0644\u062D\u0645\u0627\u064A\u0629 v3 \u0628\u0623\u0639\u0644\u0649 \u0643\u0641\u0627\u0621\u0629 [11].`:e.includes("\u062F\u0639\u0645")||e.includes("\u062A\u0648\u0627\u0635\u0644")||e.includes("\u0631\u0642\u0645")||e.includes("\u0627\u0644\u0645\u0634\u0631\u0641")||e.includes("\u0648\u0627\u062A\u0633")?`\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0645\u0639 \u0645\u0634\u0631\u0641\u064A \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A \u0644\u0645\u0646\u0635\u0629 EDGE Academy \u0639\u0628\u0631 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0631\u0642\u0645 [11]:

        <br><b style="color:#06d6a0; font-size:1.05rem;">01556448880</b> (\u0645\u0633\u0627\u0631 \u0645\u064A\u062F\u064A\u0627) [11].

        \u0646\u062D\u0646 \u0645\u062A\u0648\u0627\u062C\u062F\u0648\u0646 \u0644\u062E\u062F\u0645\u062A\u0643 \u0648\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u062F\u0627\u0626\u0645\u0627\u064B \u{1F49A}!`:'\u0639\u0630\u0631\u0627\u064B \u064A\u0627 \u0628\u0637\u0644\u060C \u0644\u0645 \u0623\u0641\u0647\u0645 \u0633\u0624\u0627\u0644\u0643 \u0628\u062F\u0642\u0629 \u{1F9E0}\x90. \u064A\u0645\u0643\u0646\u0643 \u062A\u062C\u0631\u0628\u0629 \u0627\u062E\u062A\u064A\u0627\u0631 \u0623\u062D\u062F \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062C\u0627\u0647\u0632\u0629 \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0639\u0644\u0648\u064A\u0629\u060C \u0623\u0648 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631 \u0645\u0639 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0641\u0646\u064A \u0644\u0644\u0645\u0646\u0635\u0629 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0645 <b style="color:#dda852;">01556448880</b> \u0648\u0633\u0646\u0642\u0648\u0645 \u0628\u062D\u0644 \u0645\u0634\u0643\u0644\u062A\u0643 \u0641\u0648\u0631\u0627\u064B [11]!'}async function loadHomeBanners(){const t=document.getElementById("heroSlidesTrack"),e=document.getElementById("heroPrev"),n=document.getElementById("heroNext"),o=document.getElementById("heroPagination"),r=document.getElementById("main-hero-area"),a=document.querySelector(".home-intro-scroll");if(!(!t||!r)){r.hidden=!0,a&&(a.hidden=!0),e&&(e.style.display="none"),n&&(n.style.display="none"),o&&o.replaceChildren();try{const s=await fetchJsonWithTimeout(`${API_URL}/api/banners`,5e3),c=s.success&&Array.isArray(s.banners)?s.banners:[];if(!c.length){t.replaceChildren();return}let l="",u="";c.forEach((i,d)=>{const m=d===0?"active":"",h=i.link?`style="cursor: pointer;" onclick="window.open('${i.link}', '_blank')"`:"",f=resolveImg(i.imagePath);l+=`
                <div class="hero-slide hero-slide--img ${m}" ${h} style="background-image: url('${f}'); position: absolute; inset: 0; transition: opacity 0.7s ease; opacity: ${d===0?"1":"0"}; background-size: cover !important; background-position: center center !important; background-repeat: no-repeat !important; width: 100% !important; height: 100% !important;">
                    ${i.title?`<div class="hero-banner-caption">${i.title}</div>`:""}
                </div>
            `,u+=`<span class="hp-dot ${d===0?"active":""}" onclick="goToHeroSlide(${d})"></span>`}),t.innerHTML=l,o&&(o.innerHTML=u),r.hidden=!1,a&&(a.hidden=!1),c.length>1&&(e&&(e.style.display="flex"),n&&(n.style.display="flex"),startAutoHeroSlider())}catch(s){console.error("Error loading home banners:",s)}}}window.heroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=(currentHeroSlideIdx+t+e.length)%e.length,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())},window.goToHeroSlide=function(t){const e=document.querySelectorAll(".hero-slide");e.length<=1||(e[currentHeroSlideIdx].classList.remove("active"),e[currentHeroSlideIdx].style.opacity="0",currentHeroSlideIdx=t,e[currentHeroSlideIdx].classList.add("active"),e[currentHeroSlideIdx].style.opacity="1",updateHeroDots(),resetHeroTimer())};function updateHeroDots(){document.querySelectorAll(".hp-dot").forEach((e,n)=>{e.classList.toggle("active",n===currentHeroSlideIdx)})}function startAutoHeroSlider(){heroSliderTimer&&clearInterval(heroSliderTimer),heroSliderTimer=setInterval(()=>{window.heroSlide(1)},5e3)}function resetHeroTimer(){heroSliderTimer&&(clearInterval(heroSliderTimer),startAutoHeroSlider())}async function loadViolationsFromDB(){if(document.getElementById("violations-list"))try{const n=await(await fetch(`${API_URL}/api/security/reports`)).json();n.success&&(violations=n.reports||[],displayViolations())}catch(e){console.error("Error fetching security reports:",e)}}function displayViolations(){const t=document.getElementById("violations-list");if(!t)return;if(t.innerHTML=`

        <h3 id="violations-section" style="margin-top: 35px; display: flex; justify-content: space-between; align-items: center; font-family: 'Cairo', sans-serif;">

            \u{1F6A8} \u0633\u062C\u0644 \u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0648\u0627\u0644\u0627\u062E\u062A\u0631\u0627\u0642 \u0627\u0644\u0645\u0631\u0635\u0648\u062F\u0629

            <button onclick="clearAllViolations()" class="btn-red" style="font-size: 0.8rem; padding: 7px 14px; background: #e74c3c; border: none; color: #fff; border-radius: 6px; cursor: pointer; font-family: inherit;">\u0645\u0633\u062D \u0627\u0644\u0633\u062C\u0644 \u0628\u0627\u0644\u0643\u0627\u0645\u0644</button>

        </h3>

    `,violations.length===0){t.innerHTML+=`

            <p style="color: var(--gray); padding: 20px; background: var(--surface-alt); border-radius: 12px; text-align: center; border: 1px dashed var(--border); font-family: 'Cairo', sans-serif;">

                \u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u062D\u0627\u0648\u0644\u0627\u062A \u062A\u0633\u062C\u064A\u0644 \u0634\u0627\u0634\u0629 \u0623\u0648 \u0627\u062E\u062A\u0631\u0627\u0642 \u0645\u0631\u0635\u0648\u062F\u0629 \u062D\u0627\u0644\u064A\u0627\u064B. \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0624\u0645\u0651\u0646\u0629 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 \u0648\u0645\u0633\u062A\u0642\u0631\u0629.

            </p>`;return}let e=`

        <div class="table-responsive" style="overflow-x: auto; margin-top: 15px;">

            <table style="width: 100%; border-collapse: collapse; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; text-align: right; font-family: 'Cairo', sans-serif; direction: rtl;">

                <thead>

                    <tr style="background: var(--surface-alt); border-bottom: 2px solid var(--border);">

                        <th style="padding: 14px; font-weight: 800;">\u0627\u0644\u0637\u0627\u0644\u0628 (\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0647\u0627\u062A\u0641)</th>

                        <th style="padding: 14px; font-weight: 800;">\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629</th>

                        <th style="padding: 14px; font-weight: 800;">\u0646\u0648\u0639 \u0627\u0644\u0627\u062E\u062A\u0631\u0627\u0642 \u0627\u0644\u0645\u0631\u0635\u0648\u062F</th>

                        <th style="padding: 14px; font-weight: 800;">\u0627\u0644\u062A\u0648\u0642\u064A\u062A</th>

                        <th style="padding: 14px; font-weight: 800;">\u062D\u062C\u0645 \u0627\u0644\u0634\u0627\u0634\u0629 \u0648\u0627\u0644\u062C\u0647\u0627\u0632</th>

                        <th style="padding: 14px; font-weight: 800; text-align: center;">\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0633\u0631\u064A\u0639\u0629</th>

                    </tr>

                </thead>

                <tbody>

    `;violations.forEach(n=>{const o=new Date(n.timestamp).toLocaleString("ar-EG");e+=`

            <tr style="border-bottom: 1px solid var(--border); transition: background 0.2s;">

                <td style="padding: 14px;">

                    <strong style="color: var(--text-dark);">${n.studentName||"\u0637\u0627\u0644\u0628 \u0645\u062C\u0647\u0648\u0644"}</strong>

                    <div style="font-size: 0.8rem; color: var(--gray); margin-top: 2px;">${n.studentPhone||"\xE2\u20AC\u201D"}</div>

                </td>

                <td style="padding: 14px; font-weight: 700; color: var(--text-dark);">${n.videoTitle||"\xE2\u20AC\u201D"}</td>

                <td style="padding: 14px;">

                    <span style="background: rgba(231,76,60,0.1); color: #e74c3c; padding: 4px 10px; border-radius: 30px; font-size: 0.78rem; font-weight: 800;">

                        ${n.reason||"\u0645\u062D\u0627\u0648\u0644\u0629 \u062A\u0635\u0648\u064A\u0631"}

                    </span>

                </td>

                <td style="padding: 14px; font-size: 0.85rem; color: var(--gray);">${o}</td>

                <td style="padding: 14px; font-size: 0.82rem; font-family: monospace; color: var(--gray);">${n.screenSize||"\xE2\u20AC\u201D"}</td>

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

                    ">\u{1F511} \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648</button>

                </td>

            </tr>

        `}),e+="</tbody></table></div>",t.innerHTML+=e}async function unlockStudentVideo(t,e,n){if(confirm("\u062A\u0623\u0643\u064A\u062F \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631 \u0648\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0633\u0645\u0627\u062D \u0628\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0644\u0647\u0630\u0627 \u0627\u0644\u0637\u0627\u0644\u0628\u061F")){n&&(n.disabled=!0,n.textContent="\u062C\u0627\u0631\u064A \u0627\u0644\u0641\u062A\u062D...");try{const r=await(await fetch(`${API_URL}/api/security/unlock`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentPhone:t,videoId:e})})).json();r.success?(alert("\u2705 \u062A\u0645 \u0641\u062A\u062D \u062D\u0638\u0631 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0628\u0646\u062C\u0627\u062D\u060C \u0628\u0625\u0645\u0643\u0627\u0646 \u0627\u0644\u0637\u0627\u0644\u0628 \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u0627\u0644\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0622\u0646!"),loadViolationsFromDB()):(alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631: "+(r.message||"\u0641\u0634\u0644\u062A \u0627\u0644\u0639\u0645\u0644\u064A\u0629")),n&&(n.disabled=!1,n.textContent="\u{1F511} \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648"))}catch{alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u062F\u0645"),n&&(n.disabled=!1,n.textContent="\u{1F511} \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u0638\u0631 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0641\u064A\u062F\u064A\u0648")}}}async function clearAllViolations(){if(confirm("\u062A\u0623\u0643\u064A\u062F \u0645\u0633\u062D \u0643\u0627\u0641\u0629 \u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0627\u062E\u062A\u0631\u0627\u0642\u0627\u062A \u0627\u0644\u0645\u0631\u0635\u0648\u062F\u0629 \u0646\u0647\u0627\u0626\u064A\u0627\u064B\u061F"))try{(await(await fetch(`${API_URL}/api/security/reports`,{method:"DELETE"})).json()).success&&(alert("\u2705 \u062A\u0645 \u0645\u0633\u062D \u0627\u0644\u0633\u062C\u0644 \u0627\u0644\u0623\u0645\u0646\u064A \u0628\u0646\u062C\u0627\u062D."),loadViolationsFromDB())}catch(t){console.error(t)}}function renderVideos(){const t=document.getElementById("latest-videos"),e=document.getElementById("latest-videos-section");if(!t)return;const n=JSON.parse(localStorage.getItem("currentUser")),o=getCatalogueGrade(n),r=(courses||[]).filter(i=>i.hidden||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),a=(videos||[]).filter(i=>i.courseId||i.hidden===!0||i.hidden==="true"||!isAudienceVisibleToUser(i,n)?!1:!["university","professional"].includes(i.audienceType)&&o&&i.grades&&i.grades.length>0?i.grades.includes(o):!0),s=[...r.map(i=>({...i,_isStandaloneVideo:!1})),...a.map(i=>({...i,_isStandaloneVideo:!0}))];if(s.length===0){e&&(e.style.display="block"),t.innerHTML='<p style="color: var(--gray); text-align: center; width: 100%; padding: 24px 0;">\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u0648\u0631\u0633\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u062D\u0627\u0644\u064A\u0627\u064B.</p>';return}e&&(e.style.display="block");const c=n?(n.subscribedCourses||[]).map(i=>typeof i=="string"?i:String(i.courseId||i._id||"")).filter(Boolean):[],l=n?(n.subscribedVideos||[]).map(i=>String(typeof i=="string"?i:i.videoId?._id||i.videoId||i._id||"")).filter(Boolean):[],u=n&&(n.role==="admin"||n.isAdmin===!0);t.innerHTML=s.map((i,d)=>{const m=String(i._id),h=i._isStandaloneVideo===!0,f=h?l.includes(m):c.includes(m),g=i.isFreeOpen===!0||i.isFreeOpen==null&&i.requiresCode!==!0&&(i.price==null||Number(i.price)===0),b=h?`watch?videoId=${m}&code=ALREADY_SUBSCRIBED`:`course-view?id=${m}`,y=h?`javascript:watchVideo('${m}')`:f?b:`course-view?id=${m}&activate=1`,w=g?"\u0645\u062C\u0627\u0646\u064A":i.price>0?`${i.price} \u062C\u0646\u064A\u0629`:"\u0645\u062C\u0627\u0646\u064A \u0628\u0643\u0648\u062F",E=g?"course-price-badge-overlay free":"course-price-badge-overlay",v=h?`<a href="javascript:watchVideo('${m}')" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">${f||g||u?"\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629":"\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629"}</a>`:`<a href="${b}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()">\u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633</a>`;let p;g?p=`<a href="${h?`javascript:watchVideo('${m}')`:b}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${h?f?"\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629":"\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0645\u062C\u0627\u0646\u0627\u064B":"\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0643\u0648\u0631\u0633 \u0645\u062C\u0627\u0646\u0627\u064B !"}
            </a>`:f||!h&&u?p=`<a href="${h?`javascript:watchVideo('${m}')`:b}" class="edge-button edge-button--primary btn-join btn-enrolled-green" onclick="event.stopPropagation()">
                <i class="fas fa-play"></i> ${h?"\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629":"\u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633"}
            </a>`:p=`<a href="${y}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">
                ${h?"\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 !":"\u0627\u0644\u0625\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633 !"}
            </a>`;const x=i.teacherName||teachers.find(T=>T._id===i.teacherId)?.name||"",S=i.teacherSubject||teachers.find(T=>T._id===i.teacherId)?.subjectAr||"",A=x?`<div class="course-card-teacher"><i class="fas fa-chalkboard-teacher"></i>${escapeCardHtml(x)}${S?` <span>\xB7 ${escapeCardHtml(S)}</span>`:""}</div>`:"",M=h?'<span class="course-content-count"><i class="fas fa-play-circle"></i> \u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0646\u0641\u0635\u0644\u0629</span>':i.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${i.videoCount} \u0645\u062D\u0627\u0636\u0631\u0629</span>`:"",$=formatCardDate(h&&i.startDate||i.createdAt),L=String(i.description||"").trim();return`
            <div class="course-card course-card-featured" data-course-index="${d}" onclick="${h?"":`location.href='${b}'`}">
                <div class="course-thumb-wrap">
                    <span class="${E}">${w}</span>
                    <img src="${resolveImg(i.imagePath||i.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(i.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                </div>
                <div class="course-body">
                    <div class="course-grade-row">${cardGradesMarkup(i.grades)}</div>
                    <h3 class="course-title">${escapeCardHtml(i.title)}</h3>
                    ${A}
                    ${L?`<p class="course-description">${escapeCardHtml(L)}</p>`:""}
                    <div class="course-info-row">
                        ${M}
                        ${$?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${$}</span>`:""}
                    </div>
                    <div class="course-price course-price-prominent">${w}</div>
                    <div class="course-btns">${g||f||u?v:p}</div>
                </div>
            </div>
        `}).join(""),setupLatestCourseCarousel(t)}window.scrollLatestCourses=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card"));if(!n.length)return;const o=Number(e.dataset.activeCourseIndex||0),r=Math.max(0,Math.min(n.length-1,o+Number(t||0)));scrollLatestCourseTo(r)};function setupLatestCourseCarousel(t){const e=document.getElementById("latestVideosDots"),n=Array.from(t.querySelectorAll(".course-card, .video-card"));if(!e)return;t.dataset.activeCourseIndex="0",e.innerHTML=n.map((r,a)=>`<button type="button" class="course-carousel-dot ${a===0?"active":""}" aria-label="\u0627\u0644\u0643\u0648\u0631\u0633 ${a+1}" onclick="scrollLatestCourseTo(${a})"></button>`).join("");let o;t.onscroll=()=>{cancelAnimationFrame(o),o=requestAnimationFrame(()=>{const r=t.getBoundingClientRect().left+t.clientWidth/2;let a=0,s=1/0;n.forEach((c,l)=>{const u=c.getBoundingClientRect(),i=Math.abs(u.left+u.width/2-r);i<s&&(s=i,a=l)}),setLatestCourseDot(a)})}}function setLatestCourseDot(t){const e=document.getElementById("latest-videos");e&&(e.dataset.activeCourseIndex=String(t)),document.querySelectorAll("#latestVideosDots .course-carousel-dot").forEach((n,o)=>{const r=o===t;n.classList.toggle("active",r),n.setAttribute("aria-current",r?"true":"false")})}window.scrollLatestCourseTo=function(t){const e=document.getElementById("latest-videos");if(!e)return;const n=Array.from(e.querySelectorAll(".course-card, .video-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),r=n[o];if(!r)return;setLatestCourseDot(o);const a=r.offsetLeft+r.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:a-s,behavior:"smooth"})};let _coursesLibraryData=[],_coursesLibraryTeacherFilter="all";function renderCoursesLibrary(){if(!document.getElementById("coursesGrid"))return;const e=JSON.parse(localStorage.getItem("currentUser")),n=getCatalogueGrade(e);_coursesLibraryData=(courses||[]).filter(o=>o.hidden||!isAudienceVisibleToUser(o,e)?!1:!["university","professional"].includes(o.audienceType)&&n&&o.grades&&o.grades.length>0?o.grades.includes(n):!0),_buildTeacherChips(),applyCoursesFilter()}function _buildTeacherChips(){const t=document.getElementById("teacherChips");if(!t)return;const e=new Map;_coursesLibraryData.forEach(r=>{r.teacherId&&!e.has(r.teacherId)&&e.set(r.teacherId,{id:r.teacherId,name:r.teacherName||teachers.find(a=>a._id===r.teacherId)?.name||"\u0645\u0639\u0644\u0645",image:r.teacherImage||teachers.find(a=>a._id===r.teacherId)?.imagePath||""})});const n=`<button class="filter-chip active" data-teacher-id="all" onclick="filterByTeacher('all', this)"><i class="fas fa-border-all"></i> \u0627\u0644\u0643\u0644</button>`,o=[...e.values()].map(r=>{const a=r.image?`<img src="${resolveImg(r.image)}" onerror="this.style.display='none'">`:"";return`<button class="filter-chip" data-teacher-id="${r.id}" onclick="filterByTeacher('${r.id}', this)">${a} ${r.name}</button>`}).join("");t.innerHTML=n+o}function filterByTeacher(t,e){_coursesLibraryTeacherFilter=t,document.querySelectorAll("#teacherChips .filter-chip").forEach(n=>n.classList.remove("active")),e&&e.classList.add("active"),applyCoursesFilter()}function applyCoursesFilter(){const t=document.getElementById("coursesGrid"),e=document.getElementById("coursesResultsInfo"),n=document.getElementById("coursesSearchInput");if(!t)return;const o=n?n.value.trim().toLowerCase():"",r=JSON.parse(localStorage.getItem("currentUser")),a=r?(r.subscribedCourses||[]).map(l=>String(l.courseId||l._id||"")).filter(Boolean):[],s=r&&(r.role==="admin"||r.isAdmin===!0);let c=_coursesLibraryData;if(_coursesLibraryTeacherFilter!=="all"&&(c=c.filter(l=>l.teacherId===_coursesLibraryTeacherFilter)),o&&(c=c.filter(l=>(l.title||"").toLowerCase().includes(o)||(l.teacherName||"").toLowerCase().includes(o)||(l.description||"").toLowerCase().includes(o))),e&&(e.innerHTML=c.length>0?`\u0639\u062F\u062F \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A: <span>${c.length}</span>`:"&nbsp;"),c.length===0){t.innerHTML='<div class="courses-empty"><i class="fas fa-search"></i><h3>\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C</h3><p>\u062C\u0631\u0628 \u0627\u0644\u0628\u062D\u062B \u0628\u0643\u0644\u0645\u0629 \u0645\u062E\u062A\u0644\u0641\u0629 \u0623\u0648 \u063A\u064A\u0651\u0631 \u0627\u0644\u0641\u0644\u062A\u0631</p></div>';return}t.innerHTML=c.map(l=>{const u=String(l._id),i=a.includes(u),d=l.isFreeOpen===!0||l.isFreeOpen==null&&l.requiresCode!==!0&&(l.price==null||Number(l.price)===0),m=`course-view?id=${u}`,h=i?m:`course-view?id=${u}&activate=1`,f=d?"\u0645\u062C\u0627\u0646\u064A":l.price>0?`${l.price} \u062C\u0646\u064A\u0629`:"\u0645\u062C\u0627\u0646\u064A \u0628\u0643\u0648\u062F",g=d?"course-price-badge-overlay free":"course-price-badge-overlay",b=l.teacherName||teachers.find(S=>S._id===l.teacherId)?.name||"",y=l.teacherImage||teachers.find(S=>S._id===l.teacherId)?.imagePath||"",w=b?`<div class="course-card-teacher">${y?`<img src="${resolveImg(y)}" alt="" onerror="this.style.display='none'">`:'<i class="fas fa-chalkboard-teacher"></i>'}<span>${escapeCardHtml(b)}</span></div>`:"",E=l.videoCount?`<span class="course-content-count"><i class="fas fa-video"></i> ${l.videoCount} \u0645\u062D\u0627\u0636\u0631\u0629</span>`:"",v=formatCardDate(l.createdAt),p=String(l.description||"").trim();let x;return d||i||s?x=`<a href="${m}" class="edge-button edge-button--secondary btn-enter" onclick="event.stopPropagation()"><i class="fas fa-play"></i> \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0643\u0648\u0631\u0633</a>`:x=`<a href="${h}" class="edge-button edge-button--primary btn-join" onclick="event.stopPropagation()">\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633</a>`,`
        <div class="course-card course-card-featured" onclick="location.href='${m}'">
            <div class="course-thumb-wrap">
                <span class="${g}">${f}</span>
                <img src="${resolveImg(l.imagePath||l.image)||"imges/st.jpg"}" class="course-thumb" alt="${escapeCardHtml(l.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
            </div>
            <div class="course-body">
                <div class="course-grade-row">${cardAudienceMarkup(l)}</div>
                <h3 class="course-title">${escapeCardHtml(l.title)}</h3>
                ${w}
                ${p?`<p class="course-description">${escapeCardHtml(p)}</p>`:""}
                <div class="course-info-row">
                    ${E}
                    ${v?`<span class="course-date"><i class="far fa-calendar-alt"></i> ${v}</span>`:""}
                </div>
                <div class="course-price course-price-prominent">${f}</div>
                <div class="course-btns">${x}</div>
            </div>
        </div>`}).join("")}async function watchVideo(t){const e=JSON.parse(localStorage.getItem("currentUser"));if(!e){alert("\u064A\u0631\u062C\u0649 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u0627\u064B"),window.location.href="login";return}let n=(window._allVideos||[]).find(i=>String(i._id)===String(t));if(!n)try{const i=await fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),d=i.ok?await i.json():[];Array.isArray(d)&&(window._allVideos=d,n=d.find(m=>String(m._id)===String(t)))}catch(i){console.warn("Could not load video details before activation:",i)}const o=(e.subscribedVideos||[]).some(i=>String(typeof i=="object"?i.videoId?._id||i.videoId||i._id||"":i)===String(t)),r=e.role==="admin"||e.phone==="01556448880"||e.phone==="01234567890",a=(e.subscribedCourses||[]).map(i=>String(typeof i=="string"?i:i.courseId||i._id||""));if(n?.courseId){if(!r&&!a.includes(String(n.courseId))){window.location.href=`course-view?id=${encodeURIComponent(n.courseId)}&activate=1`;return}if(!r){window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`;return}}if(o||r){window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(n&&(n.price===null||n.price===void 0||Number(n.price)===0))try{const i=await fetch(`${API_URL}/api/users/${e._id}/subscribe-free`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:t})}),d=await i.json();if(i.ok&&d.success){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({title:"\u062A\u0645 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0628\u0646\u062C\u0627\u062D!",text:"\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0625\u0644\u0649 \u062D\u0633\u0627\u0628\u0643 \u0648\u064A\u0645\u0643\u0646\u0643 \u0645\u0634\u0627\u0647\u062F\u062A\u0647\u0627 \u0627\u0644\u0622\u0646.",icon:"success",confirmButtonText:"\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629",confirmButtonColor:"#2ca772"}),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}if(!d.requiresCode){await Swal.fire({title:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643",text:d.message||"\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u062C\u0627\u0646\u064A.",icon:"error"});return}}catch(i){console.error("Free subscription error:",i),await Swal.fire({title:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644",text:"\u062A\u0639\u0630\u0651\u0631 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u062C\u0627\u0646\u064A \u0627\u0644\u0622\u0646.",icon:"error"});return}try{const d=await(await fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:null,videoId:t,studentId:e._id})})).json();if(d.success&&d.alreadySubscribed){e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),window.location.href=`watch?videoId=${t}&code=ALREADY_SUBSCRIBED`;return}}catch{}const c=n&&!n.courseId&&Number(n.price)>0?Math.max(1,Math.ceil(Number(n.price)*2)):0,l=await Swal.fire({title:"\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629",text:c?`\u0623\u062F\u062E\u0644 \u0643\u0648\u062F \u0627\u0644\u0634\u062D\u0646 \u0623\u0648 \u0627\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0645\u0642\u0627\u0628\u0644 ${c} \u0646\u0642\u0637\u0629 \u0645\u0646 \u0645\u062D\u0641\u0638\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649. \u0631\u0635\u064A\u062F\u0643 \u0627\u0644\u062D\u0627\u0644\u064A ${Number(e.contentPoints)||0} \u0646\u0642\u0637\u0629.`:"\u0623\u062F\u062E\u0644 \u0643\u0648\u062F \u0627\u0644\u0634\u062D\u0646 \u0644\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0648\u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u062F\u0627\u0626\u0645\u0627\u064B \u0641\u064A \u0628\u0631\u0648\u0641\u0627\u064A\u0644\u0643:",input:"text",inputPlaceholder:"\u0623\u062F\u062E\u0644 \u0627\u0644\u0643\u0648\u062F \u0647\u0646\u0627",icon:"info",showCancelButton:!0,showDenyButton:c>0,confirmButtonText:"\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0622\u0646",denyButtonText:c>0?`\u0641\u062A\u062D \u0628\u0627\u0644\u0646\u0642\u0627\u0637 (${c})`:void 0,cancelButtonText:"\u0625\u0644\u063A\u0627\u0621",confirmButtonColor:"#2ca772",cancelButtonColor:"#e74c3c",inputValidator:i=>{if(!i)return"\u064A\u0631\u062C\u0649 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0643\u0648\u062F!"}});if(l.isDenied&&c>0){if(!(await Swal.fire({title:"\u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u0627\u0644\u0646\u0642\u0627\u0637\u061F",text:`\u0633\u064A\u062A\u0645 \u062E\u0635\u0645 ${c} \u0646\u0642\u0637\u0629 \u0645\u0646 \u0645\u062D\u0641\u0638\u0629 \u0627\u0644\u0645\u062D\u062A\u0648\u0649\u060C \u0648\u0644\u0646 \u062A\u062A\u063A\u064A\u0631 \u0646\u0642\u0627\u0637 Play & Study.`,icon:"question",showCancelButton:!0,confirmButtonText:"\u062A\u0623\u0643\u064A\u062F \u0648\u0641\u062A\u062D",cancelButtonText:"\u0625\u0644\u063A\u0627\u0621"})).isConfirmed)return;try{const d=await fetch(`${API_URL}/api/videos/${encodeURIComponent(t)}/buy-points`,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({})}),m=await d.json();if(!d.ok||!m.success){await Swal.fire({icon:"error",title:"\u062A\u0639\u0630\u0651\u0631 \u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629",text:m.message||"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649."});return}e.contentPoints=m.contentPoints,e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.map(String).includes(String(t))||e.subscribedVideos.push(String(t)),localStorage.setItem("currentUser",JSON.stringify(e)),await Swal.fire({icon:"success",title:"\u062A\u0645 \u0641\u062A\u062D \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629",text:`\u0631\u0635\u064A\u062F \u0646\u0642\u0627\u0637 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u062A\u0628\u0642\u064A: ${m.contentPoints} \u0646\u0642\u0637\u0629.`}),window.location.href=`watch?videoId=${encodeURIComponent(t)}&code=ALREADY_SUBSCRIBED`}catch(d){console.error("Video points purchase error:",d),await Swal.fire({icon:"error",title:"\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644",text:"\u0644\u0645 \u0646\u062A\u0645\u0643\u0646 \u0645\u0646 \u0625\u062A\u0645\u0627\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649."})}return}const u=l.value;!l.isConfirmed||!u||(Swal.fire({title:"\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0642\u0642...",text:"\u064A\u0631\u062C\u0649 \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u064A\u0646\u0645\u0627 \u0646\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0643\u0648\u062F",allowOutsideClick:!1,didOpen:()=>{Swal.showLoading()}}),fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:u.trim().toUpperCase(),videoId:t,studentId:e._id})}).then(i=>i.json()).then(i=>{i.success?(e.subscribedVideos=e.subscribedVideos||[],e.subscribedVideos.includes(t)||(e.subscribedVideos.push(t),localStorage.setItem("currentUser",JSON.stringify(e))),Swal.fire({title:"\u0639\u0645\u0644\u064A\u0629 \u0646\u0627\u062C\u062D\u0629!",text:"\u{1F389} \u062A\u0645 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0641\u064A \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u0646\u062C\u0627\u062D \u0648\u062A\u0645 \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0641\u064A \u0628\u0631\u0648\u0641\u0627\u064A\u0644\u0643!",icon:"success",confirmButtonText:"\u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629",confirmButtonColor:"#2ca772"}).then(()=>{const d=i.code?i.code.code:"ALREADY_SUBSCRIBED";window.location.href=`watch?videoId=${t}&code=${d}`})):Swal.fire({title:"\u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0643\u0648\u062F",text:i.message,icon:"error",confirmButtonText:"\u062D\u0633\u0646\u0627\u064B",confirmButtonColor:"#e74c3c"})}).catch(i=>{console.error(i),Swal.fire({title:"\u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644",text:"\u062D\u062F\u062B \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0633\u064A\u0631\u0641\u0631. \u064A\u0631\u062C\u0649 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629 \u0644\u0627\u062D\u0642\u0627\u064B",icon:"warning",confirmButtonText:"\u062D\u0633\u0646\u0627\u064B",confirmButtonColor:"#e74c3c"})}))}window.subscribeVideo=function(t){return watchVideo(t)};function renderTeachers(){const t=document.getElementById("teachersGrid");if(!t)return;const e=JSON.parse(localStorage.getItem("currentUser")||"null"),n=getCatalogueGrade(e),o=e?.role==="student",r=o&&e.educationType==="university";let a=teachers.filter(c=>{const l=["teacher","professor","company"].includes(c.providerType)?c.providerType:"teacher";return o?r?l==="professor"||l==="company":l!=="teacher"?!1:!n||!Array.isArray(c.grades)||c.grades.length===0||c.grades.includes(n):!0});if(a.length===0){t.innerHTML=`
            <div style="text-align: center; padding: 40px 20px; color: var(--text-muted); width: 100%;">
                <i class="fas fa-user-friends" style="font-size: 2.4rem; margin-bottom: 12px; color: var(--primary); opacity: 0.6;"></i>
                <p style="margin: 0; font-size: 1rem; font-weight: 700;">${r?"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062D\u0627\u0636\u0631\u0648\u0646 \u062C\u0627\u0645\u0639\u064A\u0648\u0646 \u0623\u0648 \u062C\u0647\u0627\u062A \u062A\u062F\u0631\u064A\u0628\u064A\u0629 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.":"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0639\u0644\u0645\u0648\u0646 \u0645\u0633\u062C\u0644\u0648\u0646 \u0644\u0645\u0631\u062D\u0644\u062A\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u062D\u0627\u0644\u064A\u0627\u064B."}</p>
            </div>
        `;return}const s=a.map(c=>{const l=`teacher-profile?id=${encodeURIComponent(c._id)}`,u=escapeCardHtml(resolveImg(c.imagePath||c.image)||"imges/man.png"),i=escapeCardHtml(c.name||"\u0645\u062F\u0631\u0633 EDGE"),d=escapeCardHtml(c.subjectAr||"\u0645\u062F\u0631\u0633 \u0627\u0644\u0645\u0627\u062F\u0629");return`
            <a href="${escapeCardHtml(l)}" class="teacher-card" aria-label="\u0639\u0631\u0636 \u0635\u0641\u062D\u0629 ${i}">
                <div class="teacher-avatar-container">
                    <div class="teacher-avatar">
                        <img src="${u}" alt="${i}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/man.png';">
                    </div>
                </div>
                <div class="teacher-card-meta">
                    <div class="teacher-card-info">
                        <h3 class="teacher-name">${i}</h3>
                        <span class="teacher-subject">${d}</span>
                    </div>
                </div>
            </a>
        `}).join("");t.innerHTML=s,window.scrollTeachers=function(c){const l=t.querySelector(".teacher-card"),u=parseFloat(getComputedStyle(t).columnGap)||18,i=(l?.getBoundingClientRect().width||270)+u;t.scrollBy({left:c*i,behavior:"smooth"})}}function displayAdminTeachers(){const t=document.getElementById("teachers-list-admin");if(t){if(t.innerHTML="<h4>\u0627\u0644\u0645\u0639\u0644\u0645\u0648\u0646 \u0627\u0644\u0645\u0636\u0627\u0641\u0648\u0646</h4>",teachers.length===0){t.innerHTML+="<p>\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0639\u0644\u0645\u0648\u0646.</p>";return}teachers.forEach(e=>{t.innerHTML+=`

            <div style="border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px;">

                <strong>${e.name}</strong> - ${e.subjectAr}

                <button onclick="deleteTeacher('${e._id}')" class="btn-red" style="float:left; padding:5px 10px;">\u062D\u0630\u0641</button>

            </div>`})}}function handleAddTeacher(t){t.preventDefault();const e=document.getElementById("teacher-name").value,n=document.getElementById("teacher-subject").value,o=document.getElementById("teacher-bio").value,r=document.querySelectorAll('input[name="teacher-grades-check"]:checked'),a=Array.from(r).map(u=>u.value);if(a.length===0){alert("\u274C \u064A\u0631\u062C\u0649 \u0627\u062E\u062A\u064A\u0627\u0631 \u0635\u0641 \u062F\u0631\u0627\u0633\u064A \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0644\u0644\u0645\u0639\u0644\u0645");return}const s=a.join(","),c=document.getElementById("teacher-image").files[0],l=new FormData;l.append("name",e),l.append("subjectAr",n),l.append("bio",o),l.append("grades",s),c&&l.append("image",c),fetch(`${API_URL}/api/teachers`,{method:"POST",body:l}).then(u=>u.json()).then(u=>{u.success?(alert("\u062A\u0645 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0639\u0644\u0645 \u0628\u0646\u062C\u0627\u062D"),t.target.reset(),loadDataFromDB().then(()=>displayAdminTeachers())):alert("\u062E\u0637\u0623 \u0641\u064A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0639\u0644\u0645: "+(u.message||""))}).catch(u=>{console.error(u),alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A. \u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062E\u0627\u062F\u0645")})}function deleteTeacher(t){confirm("\u0633\u064A\u064F\u062D\u0630\u0641 \u0627\u0644\u0645\u0639\u0644\u0645 \u0646\u0647\u0627\u0626\u064A\u064B\u0627 \u0641\u0642\u0637 \u0625\u0630\u0627 \u0644\u0645 \u064A\u0643\u0646 \u0645\u0631\u062A\u0628\u0637\u064B\u0627 \u0628\u0645\u062D\u062A\u0648\u0649 \u0623\u0648 \u0633\u062C\u0644\u0627\u062A \u0637\u0644\u0627\u0628. \u064A\u0645\u0643\u0646\u0643 \u0625\u062E\u0641\u0627\u0624\u0647 \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 \u0630\u0644\u0643. \u0647\u0644 \u062A\u0631\u064A\u062F \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629\u061F")&&fetch(`${API_URL}/api/teachers/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayAdminTeachers()):alert(e.message||"\u062A\u0639\u0630\u0651\u0631 \u062D\u0630\u0641 \u0627\u0644\u0645\u0639\u0644\u0645.")})}window.goToTeacherPage=function(t){window.location.href=`teacher-profile?id=${t}`};function renderSubjects(){const t=document.getElementById("subjectsWrapper"),e=document.getElementById("paginationDots");if(!t)return;Array.isArray(teachers)||(teachers=[]);let n=null;try{n=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{}const o=getCatalogueGrade(n);let r=teachers;o&&(r=teachers.filter(u=>!u.grades||!Array.isArray(u.grades)||u.grades.length===0?!0:u.grades.some(i=>{if(!i)return!1;const d=i.trim();return d===o||o.includes(d)||d.includes(o)})));const a={};r.forEach(u=>{String(u.subjectAr||"").split("|").map(i=>i.trim()).filter(Boolean).forEach(i=>{a[i]=(a[i]||0)+1})});const s=Object.keys(a);if(s.length===0){const u=o?`\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0648\u0627\u062F \u0623\u0648 \u0645\u0639\u0644\u0645\u0648\u0646 \u0645\u0636\u0627\u0641\u0648\u0646 \u062D\u0627\u0644\u064A\u0627\u064B \u0644\u0645\u0631\u062D\u0644\u0629 (${o}).<br><a href="subjects.html?grade=all" style="color:var(--primary-red); font-weight:700; text-decoration:underline; display:inline-block; margin-top:10px;">\u0627\u0633\u062A\u0639\u0631\u0627\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F \u0644\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0631\u0627\u062D\u0644</a>`:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0648\u0627\u062F \u062F\u0631\u0627\u0633\u064A\u0629 \u0645\u0636\u0627\u0641\u0629 \u062D\u0627\u0644\u064A\u0627\u064B. \u064A\u0631\u062C\u0649 \u0625\u0636\u0627\u0641\u0629 \u0645\u0639\u0644\u0645 \u0645\u0627\u062F\u0629 \u0623\u0648\u0644\u0627\u064B.";t.innerHTML=`<p style="color: var(--gray); text-align: center; width: 100%; padding: 25px 15px; font-size: 1rem;">${u}</p>`,e&&(e.innerHTML="");return}const c={\u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0627\u062A:"fa-calculator",\u0631\u064A\u0627\u0636\u064A\u0627\u062A:"fa-calculator","\u0631\u064A\u0627\u0636\u064A\u0627\u062A \u0648\u062A\u0641\u0627\u0636\u0644":"fa-square-root-variable","\u062A\u0641\u0627\u0636\u0644 \u0648\u062A\u0643\u0627\u0645\u0644":"fa-infinity",\u0627\u0644\u0639\u0644\u0648\u0645:"fa-flask",\u0639\u0644\u0648\u0645:"fa-flask","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0639\u0631\u0628\u064A\u0629":"fa-book-open",\u0639\u0631\u0628\u064A:"fa-book-open",\u0627\u0644\u0641\u064A\u0632\u064A\u0627\u0621:"fa-atom",\u0641\u064A\u0632\u064A\u0627\u0621:"fa-atom",\u0627\u0644\u0643\u064A\u0645\u064A\u0627\u0621:"fa-vials",\u0643\u064A\u0645\u064A\u0627\u0621:"fa-vials","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629":"fa-language",\u0627\u0646\u062C\u0644\u064A\u0632\u064A:"fa-language","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629":"fa-comments","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629":"fa-language","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u064A\u0637\u0627\u0644\u064A\u0629":"fa-language",\u0627\u0644\u0623\u062D\u064A\u0627\u0621:"fa-dna",\u0623\u062D\u064A\u0627\u0621:"fa-dna","\u0623\u062D\u064A\u0627\u0621 \u0648\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627":"fa-dna",\u062C\u064A\u0648\u0644\u0648\u062C\u064A\u0627:"fa-mountain",\u0628\u0631\u0645\u062C\u0647:"fa-laptop-code",\u0628\u0631\u0645\u062C\u0629:"fa-laptop-code","\u062D\u0627\u0633\u0628 \u0622\u0644\u064A":"fa-computer",\u0645\u0639\u0644\u0648\u0645\u0627\u062A\u064A\u0629:"fa-laptop-code",\u062A\u0627\u0631\u064A\u062E:"fa-landmark",\u0627\u0644\u062A\u0627\u0631\u064A\u062E:"fa-landmark",\u062C\u063A\u0631\u0627\u0641\u064A\u0627:"fa-earth-africa",\u0627\u0644\u062C\u063A\u0631\u0627\u0641\u064A\u0627:"fa-earth-africa",\u0641\u0644\u0633\u0641\u0629:"fa-brain","\u0627\u0644\u0641\u0644\u0633\u0641\u0629 \u0648\u0627\u0644\u0645\u0646\u0637\u0642":"fa-brain",\u0645\u0646\u0637\u0642:"fa-lightbulb","\u0639\u0644\u0645 \u0646\u0641\u0633":"fa-users-line","\u0639\u0644\u0645 \u0627\u0644\u0646\u0641\u0633 \u0648\u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639":"fa-users-line",\u0641\u0631\u0646\u0633\u0627\u0648\u064A:"fa-comments"};t.innerHTML=s.map(u=>{const i=a[u],d=i===1?"\u0645\u0639\u0644\u0645 \u0648\u0627\u062D\u062F":i===2?"\u0645\u0639\u0644\u0645\u0627\u0646":`${i} \u0645\u0639\u0644\u0645\u064A\u0646`,m=(courses||[]).filter(g=>{const b=teachers.find(E=>String(E._id)===String(g.teacherId)),y=String(g.teacherSubject||b?.subjectAr||"").split("|").map(E=>E.trim());return(["university","professional"].includes(g.audienceType)||!o||!Array.isArray(g.grades)||!g.grades.length||g.grades.includes(o))&&isAudienceVisibleToUser(g,n)&&y.includes(u)}).length,h=c[u]||"fa-book",f=`subjects?subject=${encodeURIComponent(u)}${o?`&grade=${encodeURIComponent(o)}`:""}`;return`

            <div class="subject-card" onclick="window.location.href='${f}'" style="cursor: pointer;" title="\u0627\u0633\u062A\u0639\u0631\u0627\u0636 \u0645\u0639\u0644\u0645\u064A ${u}">

                <div class="subject-icon-container"><i class="fas ${h}"></i></div>
                <div class="subject-card-content">
                    <h3>${escapeCardHtml(u)}</h3>
                    <div class="subject-stats" aria-label="\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629">
                        <span><strong>${i}</strong><small>${d}</small></span>
                        <span><strong>${m}</strong><small>${m===1?"\u0643\u0648\u0631\u0633":"\u0643\u0648\u0631\u0633\u0627\u062A"}</small></span>
                    </div>
                    <a href="${f}" class="edge-button edge-button--primary subject-view-btn" onclick="event.stopPropagation();">
                        <span>\u0639\u0631\u0636 \u0627\u0644\u0643\u0644</span>
                        <i class="fas fa-arrow-left" aria-hidden="true"></i>
                    </a>
                </div>

            </div>

        `}).join(""),e&&(e.innerHTML=s.map((u,i)=>`<span class="dot ${i===0?"active":""}" onclick="scrollToIndex(${i})"></span>`).join("")),t.dataset.activeSubjectIndex="0";let l;t.onscroll=()=>{cancelAnimationFrame(l),l=requestAnimationFrame(()=>{const u=t.getBoundingClientRect().left+t.clientWidth/2,i=Array.from(t.querySelectorAll(".subject-card"));let d=0,m=1/0;i.forEach((h,f)=>{const g=h.getBoundingClientRect(),b=Math.abs(g.left+g.width/2-u);b<m&&(m=b,d=f)}),t.dataset.activeSubjectIndex=String(d),document.querySelectorAll("#paginationDots .dot").forEach((h,f)=>h.classList.toggle("active",f===d))})}}window.scrollSubjects=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card"));if(!n.length)return;const o=Number(e.dataset.activeSubjectIndex||0),r=Math.max(0,Math.min(n.length-1,o+Number(t||0)));window.scrollToIndex(r)},window.scrollToIndex=function(t){const e=document.getElementById("subjectsWrapper");if(!e)return;const n=Array.from(e.querySelectorAll(".subject-card")),o=Math.max(0,Math.min(n.length-1,Number(t)||0)),r=n[o];if(!r)return;e.dataset.activeSubjectIndex=String(o),document.querySelectorAll("#paginationDots .dot").forEach((c,l)=>{c.classList.toggle("active",l===o),c.setAttribute("aria-current",l===o?"true":"false")});const a=r.offsetLeft+r.offsetWidth/2,s=e.scrollLeft+e.clientWidth/2;e.scrollBy({left:a-s,behavior:"smooth"})};async function loadFullProfile(){let t=JSON.parse(localStorage.getItem("currentUser"));if(!t){window.location.href="login";return}try{const I=await fetch(`${API_URL}/api/users/${encodeURIComponent(t._id)}`,{credentials:"same-origin",cache:"no-store"}),C=I.ok?await I.json():null;C?.success&&C.user&&(t=Object.assign({},t,C.user),localStorage.setItem("currentUser",JSON.stringify(t)))}catch(I){console.warn("Could not refresh student profile from server:",I)}const e=`${t.username||"student"}@edgeacademy.edu`,n=`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(e)}&color=111827&bgcolor=ffffff&margin=10`,o=document.getElementById("student-qr-img"),r=document.getElementById("student-qr-img-tab"),a=document.getElementById("modal-qr-img"),s=document.getElementById("student-qr-code-val"),c=document.getElementById("student-qr-code-val-tab"),l=document.getElementById("modal-qr-code-val");o&&(o.src=n),r&&(r.src=n),a&&(a.src=n),s&&(s.textContent=e),c&&(c.textContent=e),l&&(l.textContent=e);const u=`${t.firstName||""} ${t.secondName||""} ${t.thirdName||""} ${t.lastName||""}`.replace(/\s+/g," ").trim()||"\u0637\u0627\u0644\u0628 \u0627\u0644\u0645\u0646\u0635\u0629",i=t.educationType==="university"?`\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A${t.university?` \xB7 ${t.university}`:""}`:t.grade||"\u063A\u064A\u0631 \u0645\u062D\u062F\u062F",d=document.getElementById("id-card-student-name"),m=document.getElementById("id-card-student-grade"),h=document.getElementById("id-card-student-phone");d&&(d.textContent=u),m&&(m.textContent=t.educationType==="university"?t.university||"\u0637\u0627\u0644\u0628 \u062C\u0627\u0645\u0639\u064A":i),h&&(h.textContent=t.phone||"\u063A\u064A\u0631 \u0645\u0633\u062C\u0644");const f=document.getElementById("sideUserName"),g=document.getElementById("sideUserGrade"),b=document.getElementById("u-name"),y=document.getElementById("u-phone"),w=document.getElementById("u-email"),E=document.getElementById("u-grade"),v=document.getElementById("u-content-points");if(f&&(f.textContent=t.firstName||""),g&&(g.textContent=i),b&&(b.textContent=u),y&&(y.textContent=t.phone||""),w&&(t.email&&!t.email.includes("@masar.edu")?w.textContent=t.email:w.textContent=e),E&&(E.textContent=i),v&&(v.textContent=`${Math.max(0,Number(t.contentPoints)||0)} \u0646\u0642\u0637\u0629`),t.profileImage){const I=document.getElementById("profileImg");I&&(I.src=t.profileImage)}const p=document.getElementById("avatarInput");p&&!p.dataset.listenerAdded&&(p.dataset.listenerAdded="true",p.addEventListener("change",async I=>{const C=I.target.files[0];if(!C)return;const N=new FormData;N.append("avatar",C);try{const B=document.getElementById("profileImg");B&&(B.style.opacity="0.5");const k=await(await fetch(`${API_URL}/api/users/${t._id}/avatar`,{method:"POST",body:N})).json();if(k.success&&k.imagePath){t.profileImage=k.imagePath,localStorage.setItem("currentUser",JSON.stringify(t)),B&&(B.src=k.imagePath,B.style.opacity="1");const P=document.querySelector(".navbar-avatar");P&&(P.src=k.imagePath),alert("\u2705 \u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0628\u0646\u062C\u0627\u062D!")}else alert("\u274C \u062E\u0637\u0623: "+(k.message||"\u0641\u0634\u0644 \u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u0629")),B&&(B.style.opacity="1")}catch(B){console.error(B),alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645 \u0644\u0631\u0641\u0639 \u0627\u0644\u0635\u0648\u0631\u0629");const q=document.getElementById("profileImg");q&&(q.style.opacity="1")}}));let S=new Set((t.watchedVideos||[]).map(I=>String(typeof I=="object"?I.videoId?._id||I.videoId||"":I)).filter(Boolean)).size,A=0,M=0;try{const C=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();if(C.success&&C.results&&C.results.length>0){A=C.results.length;const N=C.results.reduce((B,q)=>B+(q.percentage||0),0);M=Math.round(N/A),typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview(C.results)}else typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([])}catch(I){typeof renderRecentExamsPreview=="function"&&renderRecentExamsPreview([]),console.error("Error loading stats:",I)}const $=document.getElementById("v-count"),L=document.getElementById("e-count"),T=document.getElementById("g-count");$&&$.setAttribute("data-target",S),L&&L.setAttribute("data-target",A),T&&T.setAttribute("data-target",M),runCircularProgress()}window.downloadStudentQR=async function(){const t=document.getElementById("student-qr-img")||document.getElementById("student-qr-img-tab");if(!t||!t.src){typeof Swal<"u"?Swal.fire("\u062A\u0646\u0628\u064A\u0647","\u0631\u0645\u0632 QR \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u062D\u0627\u0644\u064A\u0627\u064B\u060C \u064A\u0631\u062C\u0649 \u0625\u0639\u0627\u062F\u0629 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0635\u0641\u062D\u0629.","warning"):alert("\u0631\u0645\u0632 QR \u063A\u064A\u0631 \u0645\u062A\u0648\u0641\u0631 \u062D\u0627\u0644\u064A\u0627\u064B");return}let e=null;try{e=JSON.parse(localStorage.getItem("currentUser")||"{}")}catch{}const n=e.username||e.firstName||"student";try{const r=await(await fetch(t.src)).blob(),a=window.URL.createObjectURL(r),s=document.createElement("a");s.href=a,s.download=`EDGE-QR-${n}.png`,document.body.appendChild(s),s.click(),document.body.removeChild(s),window.URL.revokeObjectURL(a),typeof Swal<"u"&&Swal.fire({icon:"success",title:"\u062A\u0645 \u062A\u0646\u0632\u064A\u0644 \u0643\u0627\u0631\u062A \u0627\u0644\u062D\u0636\u0648\u0631! \u2705",text:"\u062A\u0645 \u062D\u0641\u0638 \u0631\u0645\u0632 QR \u0628\u0646\u062C\u0627\u062D \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0644\u062A\u0633\u062C\u064A\u0644 \u062D\u0636\u0648\u0631\u0643 \u0641\u064A \u0627\u0644\u062D\u0635\u0635 \u0648\u0627\u0644\u0633\u0646\u062A\u0631.",timer:2500,showConfirmButton:!1})}catch{const r=document.createElement("a");r.href=t.src,r.target="_blank",r.download=`EDGE-QR-${n}.png`,r.click()}},window.openQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="flex")},window.closeQRModal=function(){const t=document.getElementById("qrEnlargeModal");t&&(t.style.display="none")};function runCircularProgress(){const t=document.querySelectorAll(".stat-progress-item"),e=283;t.forEach(n=>{const o=n.querySelector(".counter"),r=n.querySelector(".progress"),a=+o.getAttribute("data-target");let s=0;const c=()=>{const i=a/40;s<a?(s+=i,o.innerText=Math.ceil(s),setTimeout(c,35)):o.innerText=a};c();let l=100;n.querySelector(".blue")&&(l=40),n.querySelector(".pink")&&(l=20);const u=e-a/l*e;r.style.strokeDashoffset=isNaN(u)?e:u})}window.switchTab=function(t,e){document.querySelectorAll(".profile-pane").forEach(r=>{r.classList.remove("active"),r.style.display="none"}),document.querySelectorAll(".side-item").forEach(r=>r.classList.remove("active"));const n=document.getElementById(t);n&&(n.style.display="block",setTimeout(()=>n.classList.add("active"),10),t==="tab-user"&&runCircularProgress(),t==="tab-teachers"&&renderFollowedTeachers(),t==="tab-my-courses"&&renderSubscribedVideos(),t==="tab-results"&&loadStudentResults());const o=document.querySelector('.side-item[onclick*="'+t+'"]');if(o){o.classList.add("active");const r=document.getElementById("mobileActiveTabTitle"),a=document.getElementById("mobileActiveTabIcon");if(r&&(r.textContent=o.textContent.trim()),a){const s=o.querySelector("i");s&&(a.className=s.className)}}typeof window.toggleProfileSidebar=="function"&&window.toggleProfileSidebar(!1)},window.toggleProfileSidebar=function(t){const e=document.getElementById("royalSidebar")||document.querySelector(".royal-sidebar"),n=document.getElementById("sidebarBackdrop");if(!e||window.innerWidth>992)return;(t!==void 0?t:!e.classList.contains("open"))?(e.classList.add("open"),n?.classList.add("show"),document.body.style.overflow="hidden"):(e.classList.remove("open"),n?.classList.remove("show"),document.body.style.overflow="")},document.addEventListener("DOMContentLoaded",()=>{if(document.querySelector(".profile-pane")){loadFullProfile();const t=document.querySelector(".side-item.active");t&&switchTab("tab-user",t)}});let _studentExamResults=[];async function loadStudentResults(){const t=JSON.parse(localStorage.getItem("currentUser"));if(!t)return;const e=document.getElementById("resSub"),n=document.getElementById("resTeach"),o=document.getElementById("student-results-tbody"),r=document.getElementById("student-results-table-wrapper"),a=document.getElementById("student-results-empty");if(o){o.innerHTML='<tr><td colspan="7" style="text-align:center; padding:20px; color:var(--gray);">\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0648\u0631\u0642\u0629 \u0627\u0644\u0646\u062A\u0627\u0626\u062C...</td></tr>',r&&(r.style.display="block"),a&&(a.style.display="none");try{const c=await(await fetch(`${API_URL}/api/exams/student/${t._id}/results`)).json();c.success&&c.results.length>0?(_studentExamResults=c.results,e&&e.options.length<=1&&(e.innerHTML='<option value="">\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629</option>',[...new Set(c.results.map(u=>u.subject).filter(Boolean))].forEach(u=>e.innerHTML+=`<option value="${u}">${u}</option>`)),n&&n.options.length<=1&&(n.innerHTML='<option value="">\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646</option>',[...new Set(c.results.map(u=>u.teacherName).filter(Boolean))].forEach(u=>n.innerHTML+=`<option value="${u}">${u}</option>`)),filterStudentResults()):(r&&(r.style.display="none"),a&&(a.style.display="block",a.querySelector("p").textContent="\u0644\u0645 \u062A\u0642\u0645 \u0628\u0625\u062C\u0631\u0627\u0621 \u0623\u064A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u062D\u062A\u0649 \u0627\u0644\u0622\u0646 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"))}catch{o.innerHTML='<tr><td colspan="7" style="text-align:center; color:red; padding:20px;">\u062E\u0637\u0623 \u0641\u064A \u0627\u0633\u062A\u062F\u0639\u0627\u0621 \u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0645\u0646 \u0627\u0644\u062E\u0627\u062F\u0645</td></tr>'}}}window.renderRecentExamsPreview=function(t){const e=document.getElementById("recent-exams-preview-container");if(!e)return;if(!t||t.length===0){e.innerHTML=`
            <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:16px; padding:28px 20px; text-align:center;">
                <i class="fas fa-clipboard-list" style="font-size:2.2rem; color:var(--accent-gold); opacity:0.8; margin-bottom:12px; display:inline-block;"></i>
                <h4 style="margin:0 0 6px 0; font-weight:800; color:var(--text-dark);">\u0644\u0645 \u062A\u0642\u0645 \u0628\u0625\u062C\u0631\u0627\u0621 \u0623\u064A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0628\u0639\u062F</h4>
                <p style="margin:0 0 16px 0; font-size:0.88rem; opacity:0.75; color:var(--text-dark);">\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0628\u062F\u0621 \u0641\u064A \u062E\u0648\u0636 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u0642\u064A\u0627\u0633 \u0641\u0647\u0645\u0643 \u0644\u0644\u062F\u0631\u0648\u0633 \u0641\u0648\u0631\u0627\u064B.</p>
                <a href="exams" style="display:inline-flex; align-items:center; gap:8px; padding:8px 20px; border-radius:999px; background:var(--accent-gold); color:#000; font-weight:800; text-decoration:none; font-size:0.88rem; margin:auto;">
                    <i class="fas fa-pen-to-square"></i> \u062A\u0635\u0641\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629
                </a>
            </div>
        `;return}const n=[...t].reverse().slice(0,3);e.innerHTML=`
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
            ${n.map(o=>{const r=Number(o.percentage||0);let a="rgba(34, 197, 94, 0.15)",s="#22c55e",c="\u0645\u0645\u062A\u0627\u0632 \u{1F31F}";r<50?(a="rgba(239, 68, 68, 0.15)",s="#ef4444",c="\u0628\u062D\u0627\u062C\u0629 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u26A0\uFE0F"):r<65?(a="rgba(249, 115, 22, 0.15)",s="#f97316",c="\u0645\u0642\u0628\u0648\u0644"):r<85&&(a="rgba(234, 179, 8, 0.15)",s="#eab308",c="\u062C\u064A\u062F \u062C\u062F\u0627\u064B \u{1F44D}");const l=o.submittedAt?new Date(o.submittedAt).toLocaleDateString("ar-EG",{month:"short",day:"numeric",year:"numeric"}):"\u0645\u0624\u062E\u0631\u0627\u064B";return`
                    <div style="background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:18px; padding:18px 20px; display:flex; flex-direction:column; justify-content:space-between; gap:14px; transition:transform 0.2s ease, border-color 0.2s ease; box-shadow:0 4px 20px rgba(0,0,0,0.02);">
                        <div>
                            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                                <span style="font-size:0.78rem; font-weight:800; color:var(--accent-gold); background:rgba(221, 168, 82, 0.12); padding:3px 10px; border-radius:999px;">
                                    ${o.subject||"\u0645\u0627\u062F\u0629 \u062F\u0631\u0627\u0633\u064A\u0629"}
                                </span>
                                <span style="font-size:0.75rem; color:var(--text-dark); opacity:0.6; font-weight:600;">
                                    <i class="far fa-clock"></i> ${l}
                                </span>
                            </div>
                            <h4 style="margin:0 0 6px 0; font-size:1rem; font-weight:800; color:var(--text-dark); line-height:1.4;">
                                ${o.examTitle||"\u0627\u0645\u062A\u062D\u0627\u0646 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A"}
                            </h4>
                            <p style="margin:0; font-size:0.82rem; opacity:0.75; color:var(--text-dark);">
                                \u0627\u0644\u0645\u0639\u0644\u0645: ${o.teacherName||"\u0645\u0639\u0644\u0645 \u0627\u0644\u0645\u0627\u062F\u0629"}
                            </p>
                        </div>
                        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--glass-border); padding-top:12px; margin-top:2px;">
                            <div>
                                <span style="font-size:0.78rem; opacity:0.7; color:var(--text-dark); display:block;">\u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0645\u0633\u062A\u062D\u0642\u0629:</span>
                                <b style="font-size:1.1rem; color:var(--text-dark); font-family:inherit;">${o.score} <span style="font-size:0.82rem; opacity:0.6;">\u0645\u0646 ${o.totalMarks}</span></b>
                            </div>
                            <div style="text-align:left;">
                                <span style="display:inline-block; font-size:0.85rem; font-weight:800; padding:4px 12px; border-radius:8px; background:${a}; color:${s};">
                                    ${r}% \xB7 ${c}
                                </span>
                            </div>
                        </div>
                    </div>
                `}).join("")}
        </div>
    `},window.filterStudentResults=function(){const t=document.getElementById("resSub").value,e=document.getElementById("resTeach").value,n=document.getElementById("student-results-tbody"),o=document.getElementById("student-results-table-wrapper"),r=document.getElementById("student-results-empty");if(!n)return;let a=[..._studentExamResults];if(t&&(a=a.filter(s=>s.subject===t)),e&&(a=a.filter(s=>s.teacherName===e)),a.length===0){o&&(o.style.display="none"),r&&(r.style.display="block",r.querySelector("p").textContent="\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0645\u0627\u062F\u0629 \u0623\u0648 \u0627\u0644\u0645\u062F\u0631\u0633 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u064A\u0646");return}o&&(o.style.display="block"),r&&(r.style.display="none"),n.innerHTML=a.map(s=>{const c=s.isGraded?"\u062A\u0645 \u0627\u0644\u062A\u0635\u062D\u064A\u062D \u2713":"\u23F3 \u0642\u064A\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0642\u0627\u0644\u064A",l=s.isGraded?"var(--primary-green)":"#dda852";return`

            <tr>

                <td style="font-weight:700; color:var(--text-dark);">${s.examTitle}</td>

                <td>${s.subject||"\xE2\u20AC\u201D"}</td>

                <td>${s.teacherName||"\xE2\u20AC\u201D"}</td>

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

            <div class="glass-section-title"><h3>\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u064A\u0646</h3></div>

            <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0623\u064A \u0645\u062F\u0631\u0633 \u062D\u0627\u0644\u064A\u0627\u064B.</p></div>`;return}try{const r=(await(await fetch(`${API_URL}/api/teachers`)).json()).filter(s=>e.followedTeachers.includes(s._id));if(r.length===0){t.innerHTML=`

                <div class="glass-section-title"><h3>\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u064A\u0646</h3></div>

                <div class="empty-state-royal"><i class="fas fa-users-viewfinder"></i><p>\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0623\u064A \u0645\u062F\u0631\u0633 \u062D\u0627\u0644\u064A\u0627\u064B.</p></div>`;return}let a='<div class="glass-section-title"><h3>\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u064A\u0646</h3></div>';a+='<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; margin-top: 20px;">',r.forEach(s=>{a+=`

                <div class="teacher-card" style="width: 100%; box-sizing: border-box; background: var(--p-bg); border: 1px solid var(--p-border);">

                    <div class="teacher-avatar-container" style="width: 110px; height: 110px; margin: 0 auto 15px;">

                        <div class="teacher-avatar" style="width: 110px; height: 110px;">

                            <img src="${s.imagePath||"imges/1.png"}" alt="${s.name}" style="width: 100%; height: 100%; border-radius: 50%;">

                        </div>

                    </div>

                    <h3 class="teacher-name">${s.name}</h3>

                    <p class="teacher-subject">${s.subjectAr}</p>

                    <button class="edge-button edge-button--primary teacher-btn" onclick="goToTeacherPage('${s._id}')" style="margin-top: 10px; width: 100%;">\u062A\u0635\u0641\u062D \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644</button>

                </div>`}),a+="</div>",t.innerHTML=a}catch(n){console.error(n)}}async function renderSubscribedVideos(){const t=document.getElementById("tab-my-courses"),e=document.getElementById("student-learning-library")||t;if(!e)return;const n=r=>{e.innerHTML=`<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>${escapeCardHtml(r)}</p></div>`};let o;try{o=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{o=null}if(!o?._id){n("\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0639\u0631\u0636 \u0645\u0643\u062A\u0628\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629.");return}n("\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A...");try{const[r,a,s]=await Promise.all([fetch(`${API_URL}/api/users/${encodeURIComponent(o._id)}`,{credentials:"same-origin",cache:"no-store"}),fetch(`${API_URL}/api/videos`,{credentials:"same-origin"}),fetch(`${API_URL}/api/courses`,{credentials:"same-origin"})]),[c,l,u]=await Promise.all([r.ok?r.json():null,a.ok?a.json():[],s.ok?s.json():[]]);if(c?.success&&c.user){o=Object.assign({},o,c.user),localStorage.setItem("currentUser",JSON.stringify(o));const p=document.getElementById("u-content-points");p&&(p.textContent=`${Math.max(0,Number(o.contentPoints)||0)} \u0646\u0642\u0637\u0629`)}const i=new Set((o.subscribedCourses||[]).map(p=>String(typeof p=="string"?p:p.courseId||p._id||"")).filter(Boolean)),d=new Set((o.subscribedVideos||[]).map(p=>String(typeof p=="string"?p:p.videoId?._id||p.videoId||p._id||"")).filter(Boolean)),m=new Set((o.watchedVideos||[]).map(p=>String(typeof p=="string"?p:p.videoId?._id||p.videoId||"")).filter(Boolean)),h=Array.isArray(u)?u:[],f=Array.isArray(l)?l:[];window._allVideos=f;const g=h.filter(p=>i.has(String(p._id))),b=f.filter(p=>d.has(String(p._id))||m.has(String(p._id))),y=`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:12px 16px;margin-bottom:18px;border:1px solid var(--p-border);border-radius:14px;background:var(--p-bg);">
            <strong><i class="fas fa-wallet" aria-hidden="true"></i> \u0631\u0635\u064A\u062F \u0641\u062A\u062D \u0627\u0644\u0645\u062D\u062A\u0648\u0649: ${Math.max(0,Number(o.contentPoints)||0)} \u0646\u0642\u0637\u0629</strong>
            <small style="opacity:.75">\u0645\u0646\u0641\u0635\u0644 \u0639\u0646 \u0646\u0642\u0627\u0637 Play & Study</small>
        </div>`,w=g.map(p=>{const x=resolveImg(p.imagePath)||"imges/st.jpg";return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(x)}" class="course-thumb" alt="${escapeCardHtml(p.title||"\u0643\u0648\u0631\u0633")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">\u0643\u0648\u0631\u0633 \u0645\u0634\u062A\u0631\u0643 \u0641\u064A\u0647</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(p.title||"\u0643\u0648\u0631\u0633")}</h3>
                    <p style="margin:0;opacity:.75">${escapeCardHtml(p.teacherName||(p.providerType==="company"?"\u0645\u062D\u062A\u0648\u0649 \u0634\u0631\u0643\u0629":"\u0643\u0648\u0631\u0633 \u062A\u0639\u0644\u064A\u0645\u064A"))}</p>
                    <a class="edge-button edge-button--primary btn-join" href="course-view?id=${encodeURIComponent(p._id)}" style="display:flex;align-items:center;justify-content:center;width:100%;margin-top:12px;text-decoration:none">\u0641\u062A\u062D \u0627\u0644\u0643\u0648\u0631\u0633</a>
                </div>
            </article>`}).join(""),E=b.map(p=>{const x=resolveImg(p.imagePath)||"imges/st.jpg",S=m.has(String(p._id));return`<article class="course-card" style="width:100%;box-sizing:border-box;background:var(--p-bg);border:1px solid var(--p-border);">
                <img src="${escapeCardHtml(x)}" class="course-thumb" alt="${escapeCardHtml(p.title||"\u0645\u062D\u0627\u0636\u0631\u0629")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='imges/st.jpg'">
                <div class="course-body" style="padding:15px;">
                    <span style="font-size:.8rem;color:var(--primary-blue,#2563eb);font-weight:800">${S?"\u062A\u0645\u062A \u0645\u0634\u0627\u0647\u062F\u062A\u0647\u0627":"\u0645\u0641\u0639\u0651\u0644\u0629 \u0641\u064A \u062D\u0633\u0627\u0628\u0643"}</span>
                    <h3 class="course-title" style="font-size:1rem;margin:8px 0">${escapeCardHtml(p.title||"\u0645\u062D\u0627\u0636\u0631\u0629")}</h3>
                    <button class="edge-button edge-button--primary btn-join" onclick="watchVideo('${escapeCardHtml(p._id)}')" style="width:100%;margin-top:12px">\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0629</button>
                </div>
            </article>`}).join(""),v=w+E;e.innerHTML=`${y}${v?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:18px">${v}</div>`:'<div class="empty-state-royal"><i class="fas fa-graduation-cap"></i><p>\u0644\u0645 \u062A\u0634\u062A\u0631\u0643 \u0641\u064A \u0643\u0648\u0631\u0633 \u0623\u0648 \u0645\u062D\u0627\u0636\u0631\u0629 \u0628\u0639\u062F.</p></div>'}`}catch(r){console.error("Failed to load student course library:",r),n("\u062A\u0639\u0630\u0631 \u062A\u062D\u0645\u064A\u0644 \u0645\u0643\u062A\u0628\u062A\u0643 \u0627\u0644\u0622\u0646. \u062D\u062F\u0651\u062B \u0627\u0644\u0635\u0641\u062D\u0629 \u0648\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649.")}}function handleGenerateCodes(t){t.preventDefault();const e=t.target,n=e.querySelector("select").value,o=parseInt(e.querySelector('input[name="count"]').value),r=parseInt(e.querySelector('input[name="price"]').value);if(!n){alert("\u274C \u064A\u0631\u062C\u0649 \u0627\u062E\u062A\u064A\u0627\u0631 \u0641\u064A\u062F\u064A\u0648");return}const a=videos.find(c=>c._id===n),s=a?a.title:"\u0641\u064A\u062F\u064A\u0648";fetch(`${API_URL}/api/codes/generate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({videoId:n,videoTitle:s,count:o,value:r})}).then(c=>c.json()).then(c=>{c.success?(alert("\u2705 \u062A\u0645 \u062A\u0648\u0644\u064A\u062F "+c.codes.length+" \u0623\u0643\u0648\u0627\u062F \u0628\u0646\u062C\u0627\u062D!"),e.reset(),loadDataFromDB().then(()=>{displayCodes(),exportCodes(n)})):alert("\u2705 \u062A\u0645 \u062A\u0648\u0644\u064A\u062F "+c.codes.length+" \u0623\u0643\u0648\u0627\u062F \u0628\u0646\u062C\u0627\u062D!")}).catch(c=>{alert("\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A"),console.error(c)})}function toggleCode(t){const e=codes.find(n=>n._id===t);e&&fetch(`${API_URL}/api/codes/${t}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({used:!e.used})}).then(n=>n.json()).then(n=>{n.success?loadDataFromDB().then(()=>displayCodes()):alert("\u274C \u062E\u0637\u0623: "+n.message)}).catch(n=>console.error(n))}function deleteCode(t){confirm("\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0645\u0646 \u062D\u0630\u0641 \u0647\u0630\u0627 \u0627\u0644\u0643\u0648\u062F\u061F")&&fetch(`${API_URL}/api/codes/${t}`,{method:"DELETE"}).then(e=>e.json()).then(e=>{e.success?loadDataFromDB().then(()=>displayCodes()):alert("\u274C \u062E\u0637\u0623: "+e.message)}).catch(e=>console.error(e))}function clearAllCodes(){confirm("\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0645\u0646 \u0645\u0633\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0643\u0648\u0627\u062F\u061F")&&fetch(`${API_URL}/api/codes`,{method:"DELETE"}).then(t=>t.json()).then(t=>{t.success&&loadDataFromDB().then(()=>{displayCodes(),alert("\u2705 \u062A\u0645 \u0645\u0633\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0643\u0648\u0627\u062F")})}).catch(t=>console.error(t))}function displayCodes(){const t=document.getElementById("codes-list");if(!t)return;t.innerHTML='<h3 id="codes">\u0627\u0644\u0623\u0643\u0648\u0627\u062F <button onclick="clearAllCodes()" style="float:right; font-size:0.8rem;">\u0645\u0633\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0643\u0648\u0627\u062F</button></h3>';const e=codes.filter(o=>o.used||o.views>0),n=codes.filter(o=>!(o.used||o.views>0));e.length>0&&(t.innerHTML+="<h4>\u0627\u0644\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u0645\u0641\u0639\u0644\u0629</h4>",e.forEach(o=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>\u0627\u0644\u0643\u0648\u062F:</label>

                    <input type="text" value="${o.code}" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0642\u064A\u0645\u0629:</label>

                    <input type="text" value="${o.value} \u062C\u0646\u064A\u0647" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A:</label>

                    <input type="text" value="${o.views}/1" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0641\u064A\u062F\u064A\u0648:</label>

                    <input type="text" value="${o.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A:</label>

                    <button onclick="toggleCode('${o._id}')">\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062A\u0641\u0639\u064A\u0644</button>

                    <button onclick="deleteCode('${o._id}')">\u062D\u0630\u0641</button>

                </div>

            </div>`})),n.length>0&&(t.innerHTML+="<h4>\u0627\u0644\u0623\u0643\u0648\u0627\u062F \u063A\u064A\u0631 \u0627\u0644\u0645\u0641\u0639\u0644\u0629</h4>",n.forEach(o=>{t.innerHTML+=`<div class="code-item">

                <div class="code-field">

                    <label>\u0627\u0644\u0643\u0648\u062F:</label>

                    <input type="text" value="${o.code}" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0642\u064A\u0645\u0629:</label>

                    <input type="text" value="${o.value} \u062C\u0646\u064A\u0647" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0641\u064A\u062F\u064A\u0648:</label>

                    <input type="text" value="${o.videoTitle}" readonly>

                </div>

                <div class="code-field">

                    <label>\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A:</label>

                    <button onclick="toggleCode('${o._id}')">\u062A\u0641\u0639\u064A\u0644</button>

                    <button onclick="deleteCode('${o._id}')">\u062D\u0630\u0641</button>

                </div>

            </div>`})),e.length===0&&n.length===0&&(t.innerHTML+="<p>\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0643\u0648\u0627\u062F.</p>")}function exportCodes(t){const e=codes.filter(a=>a.videoId===t);if(!e||e.length===0){alert("\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0643\u0648\u0627\u062F \u0644\u0647\u0630\u0627 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0644\u062A\u0635\u062F\u064A\u0631\u0647\u0627.");return}let n="data:text/csv;charset=utf-8,\uFEFF";n+=`\u0627\u0644\u0643\u0648\u062F,\u0627\u0644\u0642\u064A\u0645\u0629,\u0627\u0644\u0641\u064A\u062F\u064A\u0648,\u0627\u0644\u062D\u0627\u0644\u0629,\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A
`,e.forEach(a=>{const s=a.used?"\u0645\u0633\u062A\u0639\u0645\u0644":"\u063A\u064A\u0631 \u0645\u0633\u062A\u0639\u0645\u0644";n+=`${a.code},${a.value},"${a.videoTitle}",${s},${a.views}/1
`});const o=encodeURI(n),r=document.createElement("a");r.setAttribute("href",o),r.setAttribute("download",`codes_${Date.now()}.csv`),document.body.appendChild(r),r.click(),document.body.removeChild(r)}function setPrice(t){const e=videos.find(n=>n._id===t);if(e){const n=document.getElementById("code-price");n&&(n.value=e.price)}}function populateVideoSelect(){const t=document.querySelector("#generate-codes select");t&&(t.innerHTML='<option value="">-- \u0627\u062E\u062A\u0631 \u0641\u064A\u062F\u064A\u0648 --</option>',videos.forEach(e=>{t.innerHTML+=`<option value="${e._id}">${e.title}</option>`}))}function checkCenterCode(){const t=document.getElementById("centerCode"),e=document.getElementById("codePreview");if(!t||!e)return;const n=t.value.trim().toUpperCase();if(!n){alert("\u274C \u064A\u0631\u062C\u0649 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0643\u0648\u062F");return}const o=JSON.parse(localStorage.getItem("currentUser"));if(!o){alert("\u274C \u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u0627\u064B"),window.location.href="login",window.location.href="login";return}fetch(`${API_URL}/api/codes/verify`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({codeStr:n,videoId:null,studentId:o._id})}).then(r=>r.json()).then(r=>{if(r.success){const a=r.code;e.style.display="block",e.innerHTML=`

                <div style="padding: 16px;">

                    <h4 style="color: var(--primary-green); margin-bottom: 8px;">\u2705 \u0643\u0648\u062F \u0635\u062D\u064A\u062D!</h4>

                    <p><strong>\u0627\u0644\u0641\u064A\u062F\u064A\u0648:</strong> ${a.videoTitle||"\xE2\u20AC\u201D"}</p>

                    <p><strong>\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629:</strong> ${1-(a.views||0)} / 1</p>

                    <p><strong>\u0627\u0644\u0642\u064A\u0645\u0629:</strong> ${a.value||0} \u062C.\u0645</p>

                    <button onclick="window.location.href = 'watch?videoId=${a.videoId}&code=${a.code}'"

                            class="edge-button edge-button--primary btn-fill" style="margin-top: 12px; width: 100%;">

                        \u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0622\u0646

                    </button>

                </div>`}else e.style.display="block",e.innerHTML=`<p style="color:red; padding:16px;">\xE2\x9D\u0152 ${r.message||"\u0643\u0648\u062F \u063A\u064A\u0631 \u0635\u062D\u064A\u062D"}</p>`}).catch(()=>{e.style.display="block",e.innerHTML='<p style="color:red; padding:16px;">\xE2\x9D\u0152 \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0633\u064A\u0631\u0641\u0631</p>'})}function showWelcomeNotification(t){if(!document.getElementById("welcomeToastStyles")){const n=document.createElement("style");n.id="welcomeToastStyles",n.textContent=`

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

        <div class="welcome-toast-icon">\u{1F44B}</div>

        <div class="welcome-toast-content">

            <h4>\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u0645\u062C\u062F\u062F\u0627\u064B\u060C ${t}!</h4>

            <p>\u062C\u0627\u0647\u0632 \u0644\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0633\u064A\u0631\u0629 \u0627\u0644\u062A\u0641\u0648\u0651\u0642 \u0627\u0644\u064A\u0648\u0645\u061F \u0646\u062A\u0645\u0646\u0649 \u0644\u0643 \u062F\u0631\u0627\u0633\u0629 \u0645\u0645\u062A\u0639\u0629 \u0648\u0645\u0648\u0641\u0642\u0629.</p>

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

            <span style="font-size: 1.5rem;">\u{1F4BB}</span>

            <p style="margin: 0; font-size: 0.88rem; font-weight: 700; line-height: 1.5; text-align: right;">

                \u0644\u062A\u062C\u0631\u0628\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0623\u0641\u0636\u0644\u060C \u064A\u0631\u062C\u0649 \u0641\u062A\u062D \u0627\u0644\u0645\u0646\u0635\u0629 \u0639\u0644\u0649 \u0644\u0627\u0628\u062A\u0648\u0628 \u0623\u0648 \u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0623\u0648 \u0627\u064A\u0628\u0627\u062F (\u062A\u0627\u0628\u0644\u062A).

            </p>

        </div>

        <button onclick="dismissMobileSuggestion()" style="background: none; border: none; color: #dda852; font-size: 1.2rem; cursor: pointer; padding: 4px 8px; font-weight: bold; line-height: 1;">\u2716</button>

    `,document.body.appendChild(t),window.dismissMobileSuggestion=()=>{const e=document.getElementById("mobileSuggestionBanner");e&&(e.style.transition="all 0.3s ease",e.style.opacity="0",e.style.transform="translateY(20px)",setTimeout(()=>e.remove(),300)),sessionStorage.setItem("dismissedMobileSuggestion","true")},setTimeout(()=>{window.dismissMobileSuggestion?.()},2e3)}window.toggleUserMenu=()=>{const t=document.getElementById("userMenu");t&&t.classList.toggle("show")},window.toggleMobileMenu=()=>{const t=document.getElementById("mobileNavMenu");if(t){t.classList.toggle("active");const e=t.classList.contains("active");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(o=>{o.setAttribute("aria-expanded",String(e))});const n=document.querySelector(".hamburger-btn i");n&&(n.className=e?"fas fa-times":"fas fa-bars")}};function initMobileBottomNav(){const e=document.querySelector("header")?.querySelector(".header-center"),n=document.getElementById("mobileNavMenu");if(!e||!n||document.querySelector(".mobile-bottom-nav"))return;const o=[...e.querySelectorAll("a[href]")],r=new Map(o.map(g=>[g.getAttribute("href").replace(/^\/+|\/$/g,""),g])),a=r.get("")||r.get("index"),s=r.get("courses"),c=r.get("teachers"),l=document.querySelector('#mobileAuthUser a[href="profile"], #mobileAuthUser a[href="/profile"]')||n.querySelector('a[href="profile"], a[href="/profile"]');if(!a||!s||!c||!l)return;const u=window.location.pathname.replace(/\/$/,""),d=e.querySelector("a.nav-link-item.active")?.getAttribute("href")?.replace(/^\/+|\/$/g,"")||"",m={home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z"/></svg>',courses:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H21v17H7.5A2.5 2.5 0 0 0 5 21.5v-17Z"/><path d="M5 4.5v17M9 6h8M9 10h8"/></svg>',teachers:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 11a4 4 0 0 0 0-8M21 21v-2a4 4 0 0 0-3-3.87"/></svg>',profile:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',more:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>'},h=[{key:"home",link:a,label:"\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"},{key:"courses",link:s,label:"\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A"},{key:"teachers",link:c,label:"\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646"},{key:"profile",link:l,label:"\u062D\u0633\u0627\u0628\u064A"}],f=document.createElement("nav");f.className="mobile-bottom-nav",f.setAttribute("aria-label","\u0627\u0644\u062A\u0646\u0642\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A"),f.innerHTML=h.map(g=>{const b=g.link.getAttribute("href"),y=g.key==="home"?!d&&(u===""||u==="/"):d===g.key||u.endsWith(`/${g.key}`)||u.endsWith(`/${g.key}.html`);return`<a class="mobile-bottom-link${y?" active":""}" href="${b}"${y?' aria-current="page"':""}>${m[g.key]}<span>${g.label}</span></a>`}).join("")+`<button class="mobile-bottom-link mobile-more-button" type="button" aria-expanded="false" aria-controls="mobileNavMenu">${m.more}<span>\u0627\u0644\u0645\u0632\u064A\u062F</span></button>`,document.body.classList.add("mobile-bottom-nav-enabled"),document.body.appendChild(f),f.querySelector(".mobile-more-button")?.addEventListener("click",()=>window.toggleMobileMenu())}function updateMobileMenuAuth(){let t=null;try{t=JSON.parse(localStorage.getItem("currentUser")||"null")}catch{localStorage.removeItem("currentUser")}const e=document.getElementById("mobileAuthGuest"),n=document.getElementById("mobileAuthUser");!e||!n||(t?(e.style.display="none",n.style.display="flex"):(e.style.display="flex",n.style.display="none"))}document.addEventListener("DOMContentLoaded",()=>{initMobileBottomNav(),updateMobileMenuAuth(),document.querySelectorAll("#mobileNavMenu a, #mobileNavMenu button").forEach(t=>{t.addEventListener("click",()=>{const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")})})});const platformTranslations={"\u0627\u0644\u0637\u0644\u0628\u0629 \u063A\u064A\u0631 \u0627\u0644\u0645\u0641\u0639\u0644\u064A\u0646":"Inactive Students","\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0627\u0644\u0634\u0647\u0631\u064A\u0629 \u2014 \u0622\u062E\u0631 6 \u0623\u0634\u0647\u0631":"Monthly Sales \u2014 Last 6 Months","\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629":"Platform Overview","\u0623\u0643\u062B\u0631 \u0627\u0644\u0637\u0644\u0628\u0629 \u062A\u0641\u0627\u0639\u0644\u0627\u064B (\u0628\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A)":"Most Interactive Students (Lectures)","\u0623\u0643\u062B\u0631 \u0627\u0644\u0637\u0644\u0628\u0629 \u062A\u0641\u0627\u0639\u0644\u0627\u064B":"Most Interactive Students","\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A":"Sales Summary","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A":"Total Sales","\u0623\u0643\u062B\u0631 3 \u0633\u0646\u0648\u0627\u062A \u062F\u0631\u0627\u0633\u064A\u0629 \u062A\u0633\u062C\u064A\u0644\u0627\u064B":"Top 3 Registered Grades","\u0623\u0643\u062B\u0631 10 \u0645\u062D\u0627\u0641\u0638\u0627\u062A \u062A\u0633\u062C\u064A\u0644\u0627\u064B":"Top 10 Registered Governorates","\u0627\u0644\u0637\u0644\u0628\u0629 \u0627\u0644\u0646\u0634\u0637\u0648\u0646":"Active Students","\u0622\u062E\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0636\u0627\u0641\u0629":"Recently Added Lectures","\u0622\u062E\u0631 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u0645\u0636\u0627\u0641\u064A\u0646":"Recently Added Teachers","\u0622\u062E\u0631 \u0627\u0644\u0637\u0644\u0628\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646":"Recently Registered Students","\u0643\u0644 \u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062A":"All Transactions","\u0639\u0631\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644":"View Details",\u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A:"Accounts","\u062A\u0642\u0627\u0631\u064A\u0631 \u0627\u0644\u0645\u0627\u0644\u064A\u0651\u0627\u062A":"Financial Reports","\u0627\u0634\u062A\u0631\u0648\u0627 \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A":"Purchased Subscriptions","\u0645\u0633\u062C\u0644\u064A\u0646 \u0641\u0642\u0637":"Registered Only",\u0639\u0645\u0644\u064A\u0629:"Transactions",\u0627\u0644\u0628\u0627\u0643\u062F\u062C\u0627\u062A:"Packages",\u0627\u0644\u0633\u0646\u0627\u062A\u0631:"Centers","\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0627\u0646\u0634\u0627\u0621":"Creation Date","\u063A\u064A\u0631 \u0645\u0641\u0639\u0644":"Inactive",\u0645\u0641\u0639\u0644:"Active","\u0645\u0646 \u062A\u0627\u0631\u064A\u062E":"From Date","\u0625\u0644\u0649 \u062A\u0627\u0631\u064A\u062E":"To Date","\u0627\u0644\u0645\u0628\u064A\u0639\u0627\u062A \u0648\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A":"Sales & Analytics","\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629":"Lectures Watched",\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629:"Home",\u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646:"Teachers","\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629":"Subjects",\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A:"Courses",\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A:"Exams","\u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646":"Admin Portal","\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644":"Log In","\u0633\u062C\u0644 \u0627\u0644\u0622\u0646":"Sign Up",\u0627\u0644\u0637\u0627\u0644\u0628:"Student",\u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644:"Profile","\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062E\u0635\u064A":"Profile","\u0627\u0644\u0631\u0635\u064A\u062F:":"Balance:","\u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C":"Log Out","\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0645\u0638\u0647\u0631":"Theme","\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631":"Light Mode","\u0648\u0636\u0639 \u0627\u0644\u0638\u0644\u0627\u0645":"Dark Mode","\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u063A\u0629":"Switch Language","\u0623\u0633\u0626\u0644\u0629 \u0634\u0627\u0626\u0639\u0629":"Frequently Asked Questions","\u0639\u0646\u062F\u0643 \u0633\u0624\u0627\u0644\u061F":"Have a question?","\u0625\u062D\u0646\u0627 \u062C\u0627\u0648\u0628\u0646\u0627 \u0639\u0644\u064A\u0647":"We have answers","\u062C\u0645\u0639\u0646\u0627\u0644\u0643 \u0623\u0647\u0645 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0639\u0646 EDGE Academy \u0639\u0634\u0627\u0646 \u062A\u0644\u0627\u0642\u064A \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0629 \u0628\u0633\u0647\u0648\u0644\u0629.":"We gathered common questions about EDGE Academy so you can find answers easily.","\u0625\u0632\u0627\u064A \u0623\u0642\u062F\u0631 \u0623\u0634\u062A\u0631\u0643 \u0641\u064A \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A\u061F":"How can I subscribe to courses?","\u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0627\u0644\u0643\u0648\u0631\u0633 \u0644\u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0633\u0639\u0631 \u0648\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0648\u0627\u0644\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0647.":"Open the course page to see its price, details, and available subscription and activation options.","\u0627\u0644\u0645\u0646\u0635\u0629 \u0628\u062A\u063A\u0637\u064A \u0645\u0631\u0627\u062D\u0644 \u062F\u0631\u0627\u0633\u064A\u0629 \u0625\u064A\u0647\u061F":"Which grade levels does the platform cover?","\u062A\u0636\u0645 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u062D\u062A\u0648\u0649 \u0644\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A\u0629 \u0648\u0627\u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629\u060C \u062D\u0633\u0628 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0643\u0644 \u0635\u0641.":"The platform includes content for all three preparatory and secondary grades, depending on available courses.","\u0647\u0644 \u0647\u0644\u0627\u0642\u064A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0644\u0643\u0644 \u0645\u0627\u062F\u0629\u061F":"Are there exams for every subject?","\u062A\u0638\u0647\u0631 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u060C \u0648\u0628\u062A\u062E\u062A\u0644\u0641 \u062D\u0633\u0628 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0645\u0648\u062C\u0648\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629.":"Available exams appear on the exams page and vary by grade and subject.","\u064A\u0646\u0641\u0639 \u0623\u0639\u064A\u062F \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0623\u0648 \u0623\u0631\u0627\u062C\u0639 \u0625\u062C\u0627\u0628\u0627\u062A\u064A\u061F":"Can I retake an exam or review my answers?","\u0639\u062F\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0648\u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0628\u064A\u062A\u062D\u062F\u062F\u0648\u0627 \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0643\u0644 \u0627\u0645\u062A\u062D\u0627\u0646\u060C \u0648\u0647\u062A\u0644\u0627\u0642\u064A \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0628\u062F\u0623.":"Attempts and answer review depend on each exam\u2019s settings. You can check the details before starting.","\u0647\u0644 \u0641\u064A \u0634\u0647\u0627\u062F\u0627\u062A \u0628\u0639\u062F \u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0623\u0648 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A\u061F":"Are certificates available after courses or exams?","\u0644\u0648 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0628\u064A\u0642\u062F\u0645 \u0634\u0647\u0627\u062F\u0629\u060C \u0647\u062A\u0644\u0627\u0642\u064A \u062A\u0641\u0627\u0635\u064A\u0644\u0647\u0627 \u0645\u0648\u0636\u062D\u0629 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0643\u0648\u0631\u0633 \u0623\u0648 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646.":"If a course or exam offers a certificate, its details will appear on that page.","\u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0629":"Platform Features","\u0644\u064A\u0647 \u062A\u062E\u062A\u0627\u0631":"Why choose","\u0643\u0644 \u0627\u0644\u0644\u064A \u062A\u062D\u062A\u0627\u062C\u0647 \u0639\u0634\u0627\u0646 \u062A\u062A\u0627\u0628\u0639 \u062F\u0631\u0627\u0633\u062A\u0643 \u0648\u062A\u0648\u0635\u0644 \u0644\u0645\u062D\u062A\u0648\u0627\u0643 \u0628\u0633\u0647\u0648\u0644\u0629.":"Everything you need to follow your studies and reach your learning content easily.","\u0646\u062E\u0628\u0629 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646":"Top Teachers","\u062A\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0648\u062A\u062E\u0635\u0635\u0627\u062A\u0647\u0645 \u0648\u0627\u0641\u062A\u062D \u0635\u0641\u062D\u0629 \u0643\u0644 \u0645\u062F\u0631\u0633 \u0644\u0645\u062D\u062A\u0648\u0627\u0647.":"Explore teachers and their subjects, then open each teacher\u2019s page to view their content.","\u0643\u0648\u0631\u0633\u0627\u062A \u0645\u0646\u0638\u0645\u0629":"Organized Courses","\u062A\u0635\u0641\u062D \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u062D\u0633\u0628 \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A.":"Browse courses and lessons by subject and grade.","\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0645\u0631\u0627\u062C\u0639\u0629":"Exams and Review","\u0627\u0639\u0631\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0648\u0631\u0627\u062C\u0639 \u0646\u062A\u064A\u062C\u062A\u0643 \u0645\u0646 \u062D\u0633\u0627\u0628\u0643.":"Find available exams and review your results from your account.","\u0648\u0635\u0648\u0644 \u0633\u0647\u0644":"Easy Access","\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0646 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0623\u0648 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0648\u062A\u0627\u0628\u0639 \u062F\u0631\u0627\u0633\u062A\u0643 \u0645\u0646 \u0645\u0643\u0627\u0646\u0643.":"Use the platform on your phone or computer and study from anywhere.","\u0645\u0639\u0627\u0643 \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629":"With you, step by step","\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u062F\u0631\u0633":"Teacher Page","\u0633\u062C\u0651\u0644 \u0641\u064A \u0627\u0644\u0623\u0643\u0627\u062F\u064A\u0645\u064A\u0629":"Register at the Academy","\u062E\u0644\u064A\u0643 \u0645\u0646 \u0623\u0648\u0627\u0626\u0644 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u064A \u064A\u062C\u0631\u0628\u0648\u0627 \u0645\u0646\u0638\u0648\u0645\u0629 \u062A\u0639\u0644\u0645 Sherbeni Academy - \u0623\u0630\u0643\u0649 \u062A\u062C\u0645\u0639 \u0628\u064A\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646\u060C \u0623\u062F\u0648\u0627\u062A AI \u0644\u0644\u0645\u0630\u0627\u0643\u0631\u0629\u060C \u0623\u0644\u0639\u0627\u0628 \u062A\u0639\u0644\u064A\u0645\u064A\u0629\u060C \u062F\u0639\u0645 \u0623\u0643\u0627\u062F\u064A\u0645\u064A\u060C":"Be among the first students to experience the Sherbeni Academy learning ecosystem \u2014 combining top teachers, AI study tools, educational games, academic support,","\u062A\u0642\u0627\u0631\u064A\u0631 \u0644\u0623\u0648\u0644\u064A\u0627\u0621 \u0627\u0644\u0623\u0645\u0648\u0631":"parent reports","\u0648\u0645\u062A\u0627\u0628\u0639\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u062A\u0642\u062F\u0645.":"and genuine progress tracking.","\u0627\u0645\u0644\u0623 \u0628\u064A\u0627\u0646\u0627\u062A\u0643\u060C \u0648\u0641\u0631\u064A\u0642\u0646\u0627 \u0647\u064A\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0643 \u0628\u0643\u0644 \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0648\u0627\u0644\u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0642\u0627\u062F\u0645\u0629 \u0639\u0646\u062F \u0641\u062A\u062D \u0628\u0627\u0628 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0645\u0628\u0643\u0631.":"Fill in your details, and our team will contact you with all registration details and next steps once early registration opens.","\u0623\u0641\u0636\u0644 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646":"Top Teachers","\u0646\u062E\u0628\u0629 \u0645\u0646 \u0623\u0642\u0648\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0641\u064A \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F":"Elite teachers across all subjects","\u0623\u062F\u0648\u0627\u062A AI \u0644\u0644\u0645\u0630\u0627\u0643\u0631\u0629":"AI Study Tools","\u0645\u0630\u0627\u0643\u0631\u0629 \u0623\u0630\u0643\u0649 \u0648\u062A\u0646\u0638\u064A\u0645 \u0627\u0644\u0648\u0642\u062A \u0628\u0633\u0647\u0648\u0644\u0629":"Smarter studying & effortless time management","\u0623\u0644\u0639\u0627\u0628 \u062A\u0639\u0644\u064A\u0645\u064A\u0629":"Educational Games","\u062A\u0639\u0644\u0645 \u0645\u0645\u062A\u0639 \u0645\u0646 \u062E\u0644\u0627\u0644 \u0623\u0644\u0639\u0627\u0628 \u062A\u0641\u0627\u0639\u0644\u064A\u0629":"Fun learning through interactive games","\u062F\u0639\u0645 \u0623\u0643\u0627\u062F\u064A\u0645\u064A":"Academic Support","\u062F\u0639\u0645 \u0648\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0633\u062A\u0645\u0631\u0629 \u0644\u0644\u0637\u0627\u0644\u0628":"Continuous guidance and student care","\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0623\u062F\u0627\u0621":"Performance Tracking","\u062A\u0642\u0627\u0631\u064A\u0631 \u062F\u0648\u0631\u064A\u0629 \u062A\u0648\u0636\u062D \u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062A\u0642\u062F\u0645":"Periodic reports detailing student growth","\u0645\u062A\u0627\u0628\u0639\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u062A\u0642\u062F\u0645":"Real Progress Tracking","\u062E\u0637\u0637 \u062A\u0637\u0648\u064A\u0631 \u0634\u062E\u0635\u064A\u0629 \u0644\u0643\u0644 \u0637\u0627\u0644\u0628":"Personalized development plans for each student","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649":"Step 1","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629":"Step 2","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629":"Step 3",\u0634\u062E\u0635\u064A:"Personal",\u0623\u0643\u0627\u062F\u064A\u0645\u064A:"Academic",\u0627\u0644\u0633\u0627\u0628\u0642:"Back",\u0627\u0644\u062A\u0627\u0644\u064A:"Next","\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628":"Create Account","\u0625\u0646\u0634\u0627\u0621 \u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F":"Create New Account","\u0647\u0644 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628 \u0628\u0627\u0644\u0641\u0639\u0644\u061F":"Already have an account?","\u0642\u0645 \u0628\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0645\u0646 \u0647\u0646\u0627":"Log in here","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u0648\u0644*":"First Name*","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062B\u0627\u0646\u064A*":"Second Name*","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u062B\u0627\u0644\u062B*":"Third Name*","\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0623\u062E\u064A\u0631*":"Last Name*","\u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A* (14 \u0631\u0642\u0645)":"National ID* (14 digits)","\u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F*":"Date of Birth*","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641*":"Phone Number*","\u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631*":"Parent Phone Number*","\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629*":"Governorate*","\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A*":"Grade*","\u0627\u0644\u0634\u0639\u0628\u0629*":"Track*","\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629*":"Second Language*","\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645*":"Username*","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631":"Password","\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631*":"Password*","\u062A\u0623\u0643\u064A\u062F \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631*":"Confirm Password*","\u0623\u0648\u0644\u0627\u064B: \u0623\u0643\u0645\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0627\u0644\u0634\u062E\u0635\u064A\u0629":"First: complete your personal details","\u062B\u0627\u0646\u064A\u0627\u064B: \u0623\u0643\u0645\u0644 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0627\u0644\u062E\u0627\u0635\u0629 \u0628\u0643":"Second: complete your academic details","\u062B\u0627\u0644\u062B\u0627\u064B: \u0623\u0646\u0634\u0626 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0642\u0648\u064A\u0629":"Third: create a strong password","\u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643":"Choose your governorate",\u0627\u0644\u0642\u0627\u0647\u0631\u0629:"Cairo",\u0627\u0644\u062C\u064A\u0632\u0629:"Giza",\u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629:"Alexandria",\u0627\u0644\u062F\u0642\u0647\u0644\u064A\u0629:"Dakahlia",\u0627\u0644\u0628\u062D\u064A\u0631\u0629:"Beheira",\u0627\u0644\u0634\u0631\u0642\u064A\u0629:"Sharqia",\u0627\u0644\u0642\u0644\u064A\u0648\u0628\u064A\u0629:"Qalyubia",\u0627\u0644\u063A\u0631\u0628\u064A\u0629:"Gharbia",\u0627\u0644\u0645\u0646\u0648\u0641\u064A\u0629:"Monufia","\u0643\u0641\u0631 \u0627\u0644\u0634\u064A\u062E":"Kafr El Sheikh",\u062F\u0645\u064A\u0627\u0637:"Damietta",\u0628\u0648\u0631\u0633\u0639\u064A\u062F:"Port Said",\u0627\u0644\u0625\u0633\u0645\u0627\u0639\u064A\u0644\u064A\u0629:"Ismailia",\u0627\u0644\u0633\u0648\u064A\u0633:"Suez","\u0634\u0645\u0627\u0644 \u0633\u064A\u0646\u0627\u0621":"North Sinai","\u062C\u0646\u0648\u0628 \u0633\u064A\u0646\u0627\u0621":"South Sinai",\u0627\u0644\u0641\u064A\u0648\u0645:"Fayoum","\u0628\u0646\u064A \u0633\u0648\u064A\u0641":"Beni Suef",\u0627\u0644\u0645\u0646\u064A\u0627:"Minya",\u0623\u0633\u064A\u0648\u0637:"Asyut",\u0633\u0648\u0647\u0627\u062C:"Sohag",\u0642\u0646\u0627:"Qena",\u0627\u0644\u0623\u0642\u0635\u0631:"Luxor",\u0623\u0633\u0648\u0627\u0646:"Aswan","\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631":"Red Sea","\u0627\u0644\u0648\u0627\u062F\u064A \u0627\u0644\u062C\u062F\u064A\u062F":"New Valley",\u0645\u0637\u0631\u0648\u062D:"Matrouh","\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A":"Choose your grade","\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A":"1st Prep","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A":"2nd Prep","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A":"3rd Prep","\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"1st Secondary","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"2nd Secondary","\u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"3rd Secondary","\u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"1st Secondary","\u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"2nd Secondary","\u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A":"3rd Secondary","\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0639\u0628\u0629":"Choose your track","\u0639\u0644\u0645\u064A \u0639\u0644\u0648\u0645":"Science","\u0639\u0644\u0645\u064A \u0631\u064A\u0627\u0636\u0629":"Math",\u0623\u062F\u0628\u064A:"Literary","\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629":"Choose a second language",\u0625\u0646\u062C\u0644\u064A\u0632\u064A:"English",\u0641\u0631\u0646\u0633\u064A:"French",\u0625\u064A\u0637\u0627\u0644\u064A:"Italian",\u0623\u0644\u0645\u0627\u0646\u064A:"German","\u0623\u0647\u0644\u0627\u064B \u062A\u0627\u0646\u064A\u060C \u062C\u0627\u0647\u0632 \u0644\u0644\u0645\u0630\u0627\u0643\u0631\u0629\u061F":"Welcome back, ready to study?","\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641\u0643 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0645\u0633\u062C\u0644 \u0628\u0647\u0645 \u0645\u0646 \u0642\u0628\u0644.":"Enter your registered phone number and password.",\u062A\u0630\u0643\u0631\u0646\u064A:"Remember me","\u0646\u0633\u064A\u062A \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631\u061F":"Forgot password?","\u0644\u064A\u0633 \u0644\u062F\u064A\u0643 \u062D\u0633\u0627\u0628\u061F":"Don't have an account?","\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649":"Welcome Back","\u0627\u062F\u062E\u0644 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0644\u062A\u0648\u0627\u0635\u0644 \u0631\u062D\u0644\u062A\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0645\u0639 EDGE Academy.":"Enter your details to continue learning with EDGE Academy.","\u0645\u062D\u062A\u0648\u0649 \u0645\u062A\u0645\u064A\u0632":"Premium Content","\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0633\u062A\u0645\u0631\u0629":"Continuous Follow-up","\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645":"Teacher Dashboard","\u0646\u0638\u0631\u0629 \u0639\u0627\u0645\u0629 \u0648\u0627\u0644\u0646\u0633\u0628":"Overview & Rates","\u0623\u0645\u0627\u0643\u0646 \u0648\u0633\u0646\u0627\u062A\u0631 \u0627\u0644\u0637\u0644\u0627\u0628":"Student Centers & Locations","\u0627\u0644\u062D\u0635\u0635 \u0648\u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A":"Lessons & Videos","\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0646\u062A\u0627\u0626\u062C":"Exams & Results","\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0633\u062A\u0641\u0633\u0627\u0631\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628":"Student Inquiries","\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C":"Log Out",\u062E\u0631\u0648\u062C:"Log Out","\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629":"Subject","\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0639\u0644\u0645":"Teacher Account",\u0627\u0644\u0645\u0639\u0644\u0645:"Teacher","\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643 \u0623\u0633\u062A\u0627\u0630\u0646\u0627 \u2728":"Welcome, Teacher \u2728","\u0645\u062A\u0627\u0628\u0639\u0629 \u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631 \u0648\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0627\u062A":"Interactive tracking of student attendance, centers, exams, and views","\u0645\u0639\u062F\u0644 \u0646\u0634\u0627\u0637 \u0627\u0644\u0637\u0644\u0627\u0628":"Student Activity Rate","\u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0641\u0639\u0651\u0627\u0644\u064A\u0646 (\u0627\u0644\u0645\u062A\u0641\u0627\u0639\u0644\u064A\u0646)":"Active Students","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646:":"Total Enrolled:","\u0645\u0631\u0627\u062A \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0645\u0633\u062C\u0644\u0629 \u0628\u0627\u0644\u0633\u0646\u0627\u062A\u0631":"Center Attendance Logs","\u0646\u0633\u0628\u0629 \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u064A\u0629":"Estimated Attendance Rate","\u0625\u062C\u0645\u0627\u0644\u064A \u0646\u062A\u0627\u0626\u062C \u0648\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628":"Total Exam Results","\u0645\u062A\u0648\u0633\u0637 \u062F\u0631\u062C\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628":"Average Student Score","\u0625\u062C\u0645\u0627\u0644\u064A \u0645\u0634\u0627\u0647\u062F\u0627\u062A \u0627\u0644\u062D\u0635\u0635 \u0648\u0627\u0644\u062F\u0631\u0648\u0633":"Total Lesson Views","\u0639\u062F\u062F \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u0631\u0641\u0648\u0639\u0629":"Uploaded Videos Count","\u0645\u0624\u0634\u0631 \u062A\u0648\u0632\u064A\u0639 \u0648\u0646\u0633\u0628 \u062D\u0636\u0648\u0631 \u0627\u0644\u0637\u0644\u0627\u0628 \u0628\u0627\u0644\u0623\u0645\u0627\u0643\u0646 \u0648\u0627\u0644\u0633\u0646\u0627\u062A\u0631":"Student Attendance & Center Breakdown","\u0645\u062E\u0637\u0637 \u062F\u0627\u0626\u0631\u064A \u064A\u0648\u0636\u062D \u0646\u0633\u0628\u0629 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062D\u0627\u0636\u0631\u064A\u0646 \u0641\u064A \u0643\u0644 \u0633\u0646\u062A\u0631 \u0648\u0645\u062D\u0627\u0641\u0638\u0629 \u0628\u0644\u0648\u0646 \u0645\u0645\u064A\u0632":"A circular chart displaying attendance percentage per center and governorate with distinct colors","\u062D\u0633\u0628 \u0627\u0644\u0633\u0646\u0627\u062A\u0631":"By Centers","\u062D\u0633\u0628 \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A":"By Governorates","\u0644\u0648\u062D\u0629 \u0634\u0631\u0641 \u0627\u0644\u0623\u0648\u0627\u0626\u0644 (\u0627\u0644\u0645\u062A\u0641\u0648\u0642\u064A\u0646 \u062F\u0631\u0627\u0633\u064A\u0627\u064B)":"Honor Board (Top Performers)","\u0623\u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062D\u0627\u0635\u0644\u064A\u0646 \u0639\u0644\u0649 \u062F\u0631\u062C\u0627\u062A \u0645\u062A\u0641\u0648\u0642\u0629 \u0645\u0639 \u0625\u0645\u0643\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u0647\u0646\u0626\u0629 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629":"Top scoring students with direct congratulations","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646 \u0628\u0627\u0644\u062D\u0636\u0648\u0631:":"Total Attendance Records:","\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628":"Student Name","\u0627\u0644\u0633\u0646\u062A\u0631 / \u0627\u0644\u0645\u0642\u0631":"Center / Venue",\u0627\u0644\u064A\u0648\u0645:"Day",\u0627\u0644\u0645\u064A\u0639\u0627\u062F:"Time","\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A":"Grade","\u0648\u0642\u062A \u0627\u0644\u062A\u0633\u062C\u064A\u0644":"Record Time","\u0647\u0627\u062A\u0641 \u0627\u0644\u0637\u0627\u0644\u0628":"Student Phone","\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u062A\u0633\u0627\u0628":"WhatsApp Chat","\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A:":"Total Videos:",\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646:"Exam",\u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0629:"Governorate","\u0627\u0644\u0646\u0633\u0628\u0629 \u0627\u0644\u0645\u0626\u0648\u064A\u0629":"Percentage",\u0627\u0644\u062A\u0642\u062F\u064A\u0631:"Rating",\u0627\u0644\u0647\u0627\u062A\u0641:"Phone",\u0645\u0631\u0627\u0633\u0644\u0629:"Chat","\u062C\u0645\u064A\u0639 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A":"All Exams","\u062A\u0635\u062F\u064A\u0631 Excel":"Export Excel","\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0648\u0627\u0631\u062F\u0629:":"Received Questions:","\u0631\u062F \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628":"Reply via WhatsApp","\u0637\u0627\u0644\u0628 \u0645\u0633\u062C\u0644":"Enrolled Student","\u062D\u0627\u0636\u0631 \u0628\u0627\u0644\u0633\u0646\u0627\u062A\u0631":"Attended at Centers","\u0637\u0627\u0644\u0628 \u0645\u0634\u0627\u0647\u062F":"Student Viewer","\u0637\u0627\u0644\u0628 \u062D\u0627\u0636\u0631":"Attended Student","\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A":"No data available","\u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0636\u0648\u0631 \u0645\u0633\u062C\u0644\u0629 \u0628\u0627\u0644\u0633\u0646\u0627\u062A\u0631 \u062D\u0627\u0644\u064A\u0627\u064B":"No attendance records logged in centers yet","\u0644\u0627 \u064A\u0648\u062C\u062F \u0637\u0644\u0627\u0628 \u0645\u0633\u062C\u0644\u064A\u0646 \u0628\u0639\u062F":"No students enrolled yet","\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0633\u062C\u064A\u0644\u0627\u062A \u062D\u0636\u0648\u0631 \u0628\u0639\u062F":"No attendance logs yet",\u0645\u0645\u062A\u0627\u0632:"Excellent","\u062C\u064A\u062F \u062C\u062F\u0627\u064B":"Very Good",\u062C\u064A\u062F:"Good",\u0645\u0642\u0628\u0648\u0644:"Pass",\u0631\u0627\u0633\u0628:"Fail","\u062A\u0647\u0646\u0626\u0629 \u0648\u0627\u062A\u0633\u0627\u0628":"WhatsApp Greeting","\u0627\u0644\u0631\u0642\u0645 \u063A\u064A\u0631 \u0645\u0633\u062C\u0644":"Number not registered",\u0645\u0624\u062E\u0631\u0627\u064B:"Recently","\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0628\u062D\u062B\u0643.":"No results matching your search.","\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u0627\u0644\u0637\u0644\u0627\u0628 \u062D\u0627\u0644\u064A\u0627\u064B.":"No student inquiries currently.","\u0644\u0627 \u062A\u0648\u062C\u062F \u062F\u0631\u062C\u0627\u062A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0643\u0627\u0641\u064A\u0629 \u0628\u0639\u062F \u0644\u0625\u0638\u0647\u0627\u0631 \u0644\u0648\u062D\u0629 \u0627\u0644\u0634\u0631\u0641.":"No exam grades yet to display the honor board.","\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0644\u062A\u0635\u062F\u064A\u0631\u0647\u0627":"No results to export","\u0627\u0644\u0645\u064F\u0639\u0644\u0645\u064A\u0646 \u0627\u0644\u0645\u062A\u0645\u064A\u0632\u064A\u0646":"Outstanding Teachers","\u062A\u0639\u0644\u0645 \u0645\u0646 \u0623\u0641\u0636\u0644 \u0627\u0644\u0623\u0633\u0627\u062A\u0630\u0629 \u0627\u0644\u0645\u062A\u062E\u0635\u0635\u064A\u0646 \u0644\u062A\u0635\u0644 \u0644\u0623\u0639\u0644\u0649 \u0627\u0644\u062F\u0631\u062C\u0627\u062A":"Learn from the best specialist teachers to reach top grades","\u062A\u0635\u0641\u062D \u0627\u0644\u062C\u0645\u064A\u0639":"Browse All","\u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629":"Available Educational Courses","\u0639\u0631\u0636 \u062C\u0645\u064A\u0639 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A":"View All Courses","\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627: 01556448880":"Contact us: 01556448880","\u062A\u0627\u0628\u0639\u0646\u0627 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0634\u064A\u0627\u0644 \u0645\u064A\u062F\u064A\u0627":"Follow us on social media","\u{1F3E0} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629":"\u{1F3E0} Home","\u{1F4DA} \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629":"\u{1F4DA} Subjects","\u{1F3A5} \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A":"\u{1F3A5} Courses","\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A":"\u{1F4DD} Exams","\u{1F464} \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644":"\u{1F464} Profile","\u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C":"\u{1F6AA} Log Out","\u{1F451} \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646":"\u{1F451} Admin Portal","\u{1F4B0} \u0627\u0644\u0631\u0635\u064A\u062F:":"\u{1F4B0} Balance:","\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A":"Courses Library","\u0627\u062E\u062A\u0631 \u0643\u0648\u0631\u0633\u0643 \u0648\u0627\u0628\u062F\u0623 \u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0639\u0644\u0645":"Choose your course and start your learning journey","\u0641\u0644\u062A\u0631 \u0627\u0644\u0645\u062F\u0631\u0633:":"Teacher Filter:",\u0627\u0644\u0643\u0644:"All","\u0627\u0628\u062D\u062B \u0639\u0646 \u0643\u0648\u0631\u0633...":"Search for a course...","\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u0648\u0631\u0633\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.":"No courses available currently.","\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u0648\u0631\u0633\u0627\u062A \u062A\u0637\u0627\u0628\u0642 \u0628\u062D\u062B\u0643.":"No courses match your search.","\u0645\u0644\u0641 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645":"User Profile","\u0643\u0627\u0631\u062A \u0627\u0644\u062D\u0636\u0648\u0631 (QR)":"Attendance Card (QR)","\u0634\u062D\u0646 \u0643\u0648\u062F \u0633\u0646\u062A\u0631":"Recharge Center Code",\u0643\u0648\u0631\u0633\u0627\u062A\u064A:"My Courses",\u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631:"Invoices",\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A:"Subscriptions","\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629":"Personal Information","\u0627\u0644\u0627\u0633\u0645:":"Name:","\u0627\u0644\u0647\u0627\u062A\u0641:":"Phone:","\u0627\u0644\u0628\u0631\u064A\u062F:":"Email:","\u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A:":"Grade:","\u0643\u0627\u0631\u062A \u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0630\u0643\u064A (QR Code)":"Smart Attendance Card (QR Code)","\u0628\u0627\u0631\u0643\u0648\u062F \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u0631\u0633\u0645\u064A":"Official Student Barcode","\u0645\u062E\u0635\u0635 \u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u0633\u0646\u062A\u0631":"Dedicated for Center Attendance","\u0643\u0627\u0631\u062A \u0627\u0644\u0637\u0627\u0644\u0628 \u0644\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u062D\u0635\u0635":"Student Card for Attendance & Lesson Activation","\u0643\u0648\u062F \u0627\u0644\u0628\u0631\u064A\u062F:":"QR Code:","\u062C\u0627\u0631\u064A \u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0631\u0645\u0632...":"Generating code...","\u062A\u0646\u0632\u064A\u0644 \u0643\u0627\u0631\u062A QR (\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629)":"Download QR Card (Save Image)","\u0639\u0631\u0636 \u0645\u0643\u0628\u0631 \u0644\u0644\u0634\u0627\u0634\u0629":"Full Screen View","\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0627\u0644\u062A\u0639\u0644\u0645":"Learning Statistics","\u0641\u064A\u062F\u064A\u0648 \u062A\u0645\u062A \u0645\u0634\u0627\u0647\u062F\u062A\u0647":"Video Watched","\u0627\u0645\u062A\u062D\u0627\u0646 \u0645\u0643\u062A\u0645\u0644":"Exam Completed","\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u0646\u062A\u0627\u0626\u062C":"Average Results","\u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u064A\u0646":"Followed Teachers","\u0644\u0627 \u062A\u062A\u0627\u0628\u0639 \u0623\u064A \u0645\u062F\u0631\u0633 \u062D\u0627\u0644\u064A\u0627\u064B.":"You are not following any teacher currently.","\u0634\u062D\u0646 \u0643\u0648\u062F \u0627\u0644\u0633\u0646\u062A\u0631":"Recharge Center Code","\u0623\u062F\u062E\u0644 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 12 \u0631\u0642\u0645":"Enter the 12-digit code",\u062A\u062D\u0642\u0642:"Verify","\u0645\u0643\u062A\u0628\u0629 \u0643\u0648\u0631\u0633\u0627\u062A\u064A":"My Courses Library","\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F":"All Subjects","\u0643\u0644 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u0646":"All Teachers","\u0644\u0627 \u062A\u0648\u062C\u062F \u0643\u0648\u0631\u0633\u0627\u062A \u0645\u0634\u062A\u0631\u0627\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.":"No purchased courses currently.","\u0633\u062C\u0644 \u0627\u0644\u0641\u0648\u0627\u062A\u064A\u0631":"Invoices Record",\u0627\u0644\u062A\u0627\u0631\u064A\u062E:"Date",\u0627\u0644\u0628\u064A\u0627\u0646:"Description",\u0627\u0644\u0645\u0628\u0644\u063A:"Amount",\u0627\u0644\u062D\u0627\u0644\u0629:"Status","\u0644\u0627 \u064A\u0648\u062C\u062F \u0633\u062C\u0644\u0627\u062A":"No records","\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0627\u0644\u0646\u0634\u0637\u0629":"Active Subscriptions","\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0634\u0647\u0631\u064A\u0629 \u062D\u0627\u0644\u064A\u0627\u064B.":"No monthly subscriptions currently.","\u{1F4CA} \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0646\u062C\u0632\u0629":"\u{1F4CA} Completed Exam Results","\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629":"All Subjects","\u0643\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646":"All Teachers","\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u062A\u0637\u0627\u0628\u0642\u0629 \u0645\u0639 \u0627\u0644\u062A\u0635\u0641\u064A\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629":"No exam results match the current filter","\u0627\u0633\u0645 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646":"Exam Name","\u0627\u0644\u062F\u0631\u062C\u0629 \u0627\u0644\u0643\u0644\u064A\u0629":"Total Score","\u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0635\u062D\u064A\u062D":"Grading Status","\u062A\u0627\u0631\u064A\u062E \u062D\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646":"Exam Date","\u0637\u0627\u0644\u0628 EDGE Academy":"EDGE Academy Student","\u062C\u0645\u064A\u0639 \u0645\u0639\u0644\u0645\u064A \u0645\u0646\u0635\u0629 EDGE Academy":"All EDGE Academy Teachers","\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646...":"Loading teachers...","\u062C\u0627\u0631\u064A \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u062E\u0635\u0635\u0629 \u0644\u0645\u0631\u062D\u0644\u062A\u0643...":"Loading lectures tailored to your level...","\u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0644\u0643 \u0645\u0639 \u0647\u0630\u0627 \u0627\u0644\u0645\u0639\u0644\u0645":"Available Lectures with this Teacher","\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0639\u0644\u0645\u0648\u0646 \u0645\u0636\u0627\u0641\u0648\u0646 \u062D\u0627\u0644\u064A\u0627\u064B.":"No teachers added currently.","\u062A\u0635\u0641\u062D \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062A \u0648\u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064A\u0644":"Browse Courses & Profile",\u0645\u062A\u0627\u0628\u0639\u0629:"Follow","\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0645\u0639\u0644\u0645":"Follow Teacher","\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629":"Unfollow","\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644...":"Loading...","\u062D\u062F\u062B \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645.":"Server connection error.",\u062A\u0623\u0643\u064A\u062F:"Confirm",\u0625\u0644\u063A\u0627\u0621:"Cancel",\u062D\u0641\u0638:"Save",\u062A\u0645:"Done",\u0646\u0639\u0645:"Yes","\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629 \u0648\u0646\u062E\u0628\u0629 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646":"Subjects & Top Teachers","\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0627\u062F\u0629 \u0644\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646 \u0627\u0644\u0645\u062A\u062E\u0635\u0635\u064A\u0646 \u0641\u064A\u0647\u0627\u060C \u0623\u0648 \u062A\u0635\u0641\u062D \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F \u0648\u0645\u062F\u0631\u0633\u064A\u0647\u0627 \u0645\u0635\u0646\u0641\u064A\u0646 \u0644\u0643\u0644 \u0645\u0631\u062D\u0644\u0629":"Select a subject to view its specialist teachers, or browse all subjects and their teachers sorted by level","\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u064A\u0629:":"Subject:","\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0648\u0627\u062F":"All Subjects",\u0644\u0627:"No","\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629. \u062A\u0637\u0648\u064A\u0631":"All rights reserved. Developed by","\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629":"All rights reserved"," \u0635\u0641\u062D\u0629 \u0627\u0644\u0627\u062F\u0645\u0646":" Admin Portal"},platformPlaceholders={"\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0627\u0644\u0647\u0627\u062A\u0641...":"Search by student name or phone...","\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0627\u0644\u0633\u0646\u062A\u0631...":"Search by student name or center...","\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0623\u0648 \u0627\u0644\u062D\u0635\u0629...":"Search by lesson or video title...","\u0627\u0628\u062D\u062B \u0628\u0627\u0633\u0645 \u0627\u0644\u0637\u0627\u0644\u0628 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641...":"Search by student name or phone...","\u0627\u0628\u062D\u062B \u0641\u064A \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0637\u0644\u0627\u0628...":"Search student questions...","\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641":"Phone number","\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631":"Password","\u0645\u062B\u0627\u0644: \u0632\u064A\u0627\u062F":"Example: Zeyad","\u0645\u062B\u0627\u0644: \u0623\u0634\u0631\u0641":"Example: Ashraf","\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641":"Enter phone number","\u0627\u062F\u062E\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631":"Enter parent phone number","\u0627\u062F\u062E\u0644 \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u0642\u0648\u0645\u064A \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 14 \u0631\u0642\u0645":"Enter 14-digit National ID","\u0627\u062E\u062A\u0631 \u0645\u062D\u0627\u0641\u0638\u062A\u0643":"Choose your governorate","\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A":"Choose your grade","\u0627\u062E\u062A\u0631 \u0627\u0644\u0634\u0639\u0628\u0629":"Choose your track","\u0627\u062E\u062A\u0631 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629":"Choose a second language","\u0645\u062B\u0627\u0644: ziyad.ashraf":"Example: ziyad.ashraf","\u0623\u062F\u062E\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0642\u0648\u064A\u0629":"Enter a strong password","\u0623\u062F\u062E\u0644 \u0627\u0644\u0643\u0648\u062F \u0627\u0644\u0645\u0643\u0648\u0646 \u0645\u0646 12 \u0631\u0642\u0645":"Enter the 12-digit code","\u0627\u0628\u062D\u062B \u0639\u0646 \u0643\u0648\u0631\u0633...":"Search for a course...","\u0623\u0639\u062F \u0625\u062F\u062E\u0627\u0644 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631":"Re-enter your password"},GLOBE_SVG_ICON='<svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';function setPlatformLanguage(t){const e=t==="en";localStorage.setItem("platformLanguage",e?"en":"ar"),document.documentElement.lang=e?"en":"ar",document.documentElement.dir=e?"ltr":"rtl",document.documentElement.setAttribute("dir",e?"ltr":"rtl"),document.body?.classList.toggle("lang-en",e),document.title.includes("\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F")||document.title.includes("New Account")?document.title=e?"New Account | EDGE Academy":"\u062D\u0633\u0627\u0628 \u062C\u062F\u064A\u062F | EDGE Academy":(document.title.includes("\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644")||document.title.includes("Log In"))&&(document.title=e?"Log In | EDGE Academy":"\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 | EDGE Academy");const n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(a){return a.parentElement?.closest("script, style, select, pre, code")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),o=[];for(;n.nextNode();)o.push(n.currentNode);o.forEach(a=>{Object.prototype.hasOwnProperty.call(a,"__arabicText")||(a.__arabicText=a.nodeValue);const s=a.__arabicText,c=s.trim();if(!e){a.nodeValue=s;return}let l=platformTranslations[c];if(l){a.nodeValue=s.replace(c,l);return}const u=c.match(/^((?:[^\u0600-\u06FF])*)([\u0600-\u06FF][\s\S]*)$/u);if(u){const i=u[1],d=u[2].trim(),m=platformTranslations[d];m&&(a.nodeValue=s.replace(c,i+m))}}),document.querySelectorAll("select option").forEach(a=>{a.dataset.arText||(a.dataset.arText=a.textContent);const s=a.dataset.arText.trim();a.textContent=e&&platformTranslations[s]||a.dataset.arText}),document.querySelectorAll("[placeholder]").forEach(a=>{a.dataset.arPlaceholder||(a.dataset.arPlaceholder=a.getAttribute("placeholder")||"");const s=a.dataset.arPlaceholder.trim();a.placeholder=e&&(platformPlaceholders[s]||platformTranslations[s])||s}),document.querySelectorAll(".language-switcher").forEach(a=>{a.innerHTML=e?`<span>\u0639\u0631\u0628\u064A</span>${GLOBE_SVG_ICON}`:`<span>EN</span>${GLOBE_SVG_ICON}`,a.setAttribute("aria-label",e?"\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064A\u0629":"Switch to English"),a.title=a.getAttribute("aria-label")});const r=document.getElementById("register-step-title");if(r&&typeof currentStep<"u"){const a=e?["Step 1","Step 2","Step 3"]:["\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629","\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062B\u0627\u0644\u062B\u0629"];r.textContent=a[currentStep-1]||(e?"Create Account":"\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628")}window.dispatchEvent(new CustomEvent("platformLanguageChanged",{detail:{language:e?"en":"ar",dir:e?"ltr":"rtl"}}))}function initLanguageSwitcher(){const t=document.querySelector("header .header-right"),e=document.querySelector("header .header-brand"),n=document.querySelector(".platform-header-inner")||document.querySelector(".watch-topbar-actions")||document.querySelector(".masar-nav-actions")||document.querySelector("header .header-left");let o=document.querySelector(".language-switcher");if(!o)o=document.createElement("button"),o.type="button",o.className="language-switcher",o.setAttribute("aria-label","\u062A\u0628\u062F\u064A\u0644 \u0627\u0644\u0644\u063A\u0629"),o.title="Switch Language",t?t.appendChild(o):e?e.insertAdjacentElement("afterend",o):n&&n.insertBefore(o,n.querySelector(".theme-capsule")||n.firstChild);else{const r=o.parentElement;r&&r.classList.contains("header-left")&&(t?t.appendChild(o):e&&e.insertAdjacentElement("afterend",o))}document.querySelectorAll(".language-switcher").forEach(r=>{r.dataset.langBound||(r.dataset.langBound="true",r.addEventListener("click",a=>{a.preventDefault();const s=localStorage.getItem("platformLanguage")||"ar";setPlatformLanguage(s==="en"?"ar":"en")}))}),setPlatformLanguage(localStorage.getItem("platformLanguage")||"ar")}window.addEventListener("keydown",t=>{if(t.key!=="Escape")return;const e=document.getElementById("mobileNavMenu"),o=document.querySelector(".hamburger-btn")?.querySelector("i");e&&e.classList.remove("active"),document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false")),o&&(o.className="fas fa-bars")}),window.addEventListener("click",t=>{if(!t.target.closest("#userDropdownArea")){const e=document.getElementById("userMenu");e&&e.classList.remove("show")}if(!t.target.closest(".hamburger-btn")&&!t.target.closest(".mobile-more-button")&&!t.target.closest("#mobileNavMenu")){const e=document.getElementById("mobileNavMenu");if(e){e.classList.remove("active");const n=document.querySelector(".hamburger-btn");document.querySelectorAll(".hamburger-btn, .mobile-more-button").forEach(r=>r.setAttribute("aria-expanded","false"));const o=document.querySelector(".hamburger-btn i");o&&(o.className="fas fa-bars")}}});
\n