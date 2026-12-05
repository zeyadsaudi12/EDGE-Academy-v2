(function(){"use strict";const s=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),n=JSON.parse(localStorage.getItem("currentUser"))||{},x=n.phone||"unknown",r=new URLSearchParams(window.location.search).get("videoId")||"unknown";let d=0;document.addEventListener("DOMContentLoaded",async()=>{if(!n||!n._id||!r){alert("يجب تسجيل الدخول لمشاهدة الامتحان."),window.location.href="index.html";return}try{const e=await fetch(`${s}/api/videos/${r}`),t=await e.json();if(!e.ok||!t.success){alert("خطأ في جلب بيانات الامتحان."),window.location.href="index.html";return}const i=t.video;if(!i.examLink){alert("لا يوجد امتحان مضاف لهذه المحاضرة."),window.location.href="index.html";return}const g=(n.subscribedVideos||[]).includes(r),w=n.role==="admin"||n.phone==="01556448880"||n.phone==="01234567890";if(!g&&!w){alert("عذراً، يجب الاشتراك في المحاضرة وتفعيلها بالكود أولاً لدخول الامتحان."),window.location.href=`watch.html?videoId=${r}&code=ALREADY_SUBSCRIBED`;return}document.getElementById("examTitle").textContent=`امتحان محاضرة: ${i.title}`,document.getElementById("secureExamIframe").src=i.examLink,c(),u(),l(),p(),m(),f(),v()}catch(e){console.error(e),alert("حدث خطأ في تحميل الامتحان."),window.location.href="index.html"}});function c(){document.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("keydown",e=>{(e.key==="F12"||e.ctrlKey&&e.shiftKey&&e.key==="I"||e.ctrlKey&&e.shiftKey&&e.key==="C"||e.ctrlKey&&e.shiftKey&&e.key==="J"||e.ctrlKey&&e.key==="u"||e.key==="PrintScreen")&&(e.preventDefault(),o("keyboard_shortcut_blocked"))})}function l(){let e=Date.now();setInterval(()=>{const t=Date.now();debugger;Date.now()-t>100&&o("devtools_opened")},1e3)}function m(){const e=document.getElementById("videoWatermark");if(!e)return;const t=`${n.firstName||"طالب"} - ${n.phone||""} - مَسار مفعّل 🛡️`;e.innerHTML=`
            <div class="watermark-text">${t}</div>
            <div class="watermark-text">${t}</div>
            <div class="watermark-text">${t}</div>
        `}function u(){window.addEventListener("blur",()=>{a(!0),o("tab_blurred_or_minimized")}),window.addEventListener("focus",()=>{a(!1)}),document.addEventListener("visibilitychange",()=>{document.hidden?(a(!0),o("page_hidden")):a(!1)})}function f(){if(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia){const e=navigator.mediaDevices.getDisplayMedia;navigator.mediaDevices.getDisplayMedia=function(...t){return o("screen_capture_api_invoked"),a(!0),Promise.reject(new Error("Screen capture is strictly prohibited on MASAR."))}}}function p(){HTMLCanvasElement.prototype.toDataURL=function(){return o("canvas_todataurl_blocked"),""}}function o(e){d++,y(`تنبيه أمني: حركة غير مصرح بها #${d}`),h(),fetch(`${s}/api/security/report`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:n._id,studentName:`${n.firstName||""} ${n.lastName||""}`,studentPhone:n.phone,type:`EXAM_${e}`,videoId:r,timestamp:new Date})}).catch(()=>{})}function y(e){const t=document.createElement("div");t.style.cssText=`
            position:fixed; top:78px; left:50%;
            transform:translateX(-50%);
            background:rgba(180,30,20,0.96);
            color:#fff;
            padding:13px 26px;
            border-radius:14px;
            font-size:0.88rem; font-weight:700;
            z-index:999998;
            backdrop-filter:blur(10px);
            border:1px solid rgba(255,100,80,0.4);
            box-shadow:0 8px 30px rgba(180,30,20,0.45);
            display:flex; align-items:center; gap:10px;
            font-family:sans-serif;
        `,t.innerHTML=`⚠️ ${e}`,document.body.appendChild(t),setTimeout(()=>t.remove(),5e3)}function h(){let e=document.getElementById("violationBadge");e||(e=document.createElement("div"),e.id="violationBadge",e.className="violation-badge",document.body.appendChild(e)),e.className="violation-badge visible",e.textContent="⚠ مخالفات: "+d}function a(e){const t=document.getElementById("examContainer");if(!t)return;let i=document.getElementById("examBlackoutOverlay");i||(i=document.createElement("div"),i.id="examBlackoutOverlay",i.style.cssText=`
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                background: #0d0f12;
                color: #fff;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                gap: 12px;
                z-index: 999999;
                font-family: inherit;
                text-align: center;
            `,i.innerHTML='<span style="font-size:3rem;">🔒</span><h3 style="margin:0;">الامتحان محجوب أمنياً</h3><p style="margin:0; opacity:0.7;">غير مسموح بالخروج عن صفحة الامتحان أو التبديل للبرامج الأخرى.</p>',i.addEventListener("click",()=>a(!1)),t.appendChild(i)),i.style.display=e?"flex":"none"}function v(){const e=document.createElement("div");e.className="shield-indicator",e.innerHTML='<span class="shield-dot"></span> الحماية مفعّلة',document.body.appendChild(e)}})();
