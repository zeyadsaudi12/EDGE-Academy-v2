(function(){"use strict";const M=window.location.origin+(window.location.pathname.includes("/masar")?"/masar":""),f=JSON.parse(localStorage.getItem("currentUser"))||{},fe=f.phone||"unknown",C=new URLSearchParams(window.location.search).get("videoId")||"unknown",pe=3e3;let B=0,ye=0,o=null,x=!1,O=0,ge=null,ve=null,he=!1,be=null,u="html5",l=null,y=null,I=!1,v=!1,E=null,h=null,P=!1,D=null;document.addEventListener("DOMContentLoaded",async()=>{if(o=document.getElementById("secureVideo"),!o)return;if(J(),G(),ie(),le(),W(),Y(),K(),sessionStorage.getItem("masar_video_locked_"+C)==="true")try{const t=f.phone||"";if((await(await fetch(`${M}/api/security/check-lock?phone=${encodeURIComponent(t)}&videoId=${encodeURIComponent(C)}`)).json()).locked===!1)sessionStorage.removeItem("masar_video_locked_"+C);else{c("session_locked_previously");return}}catch{c("session_locked_previously");return}if(f&&f._id){const t=()=>{const i=localStorage.getItem("masar_device_id")||"";fetch(`${M}/api/users/ping`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({userId:f._id,deviceId:i})}).then(async a=>{a.status===403&&(alert("❌ تم إلغاء ربط هذا الجهاز أو تم تسجيل الدخول من جهاز آخر. سيتم تسجيل خروجك الآن."),localStorage.removeItem("currentUser"),window.location.href="login.html")}).catch(()=>{})};t(),setInterval(t,3e4)}X(),Q(),ne(),Z(),ee(),te(),me()});function c(e){if(v)return;v=!0,p(),m(),sessionStorage.setItem("masar_video_locked_"+C,"true"),L(e,!0),document.querySelector(".security-overlay")?.remove();const t=document.createElement("div");t.className="security-overlay",t.style.cssText=`
            position: fixed;
            inset: 0;
            background: #090f0d;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2147483647;
            backdrop-filter: blur(20px);
            font-family: 'Cairo', sans-serif;
            direction: rtl;
        `,t.innerHTML=`
            <div class="warning-box" style="border: 2px solid #e74c3c; background: #130707; max-width: 500px; padding: 40px; border-radius: 20px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.6);">
                <span style="font-size: 4rem; display: block; margin-bottom: 15px; animation: shakeIcon 0.5s infinite alternate;">🚨</span>
                <h2 style="color: #ff4d4d; font-size: 1.45rem; margin-bottom: 15px; font-weight: 800;">تم حظر المشاهدة وإيقاف المحاضرة</h2>
                <p style="color: #f7f3e8; font-size: 0.95rem; line-height: 1.7; margin-bottom: 20px;">
                    مرحباً <b>${f.firstName||"طالب مَسار"}</b>، لقد تم رصد سلوك غير مصرح به ونشاط يهدد أمن المنصة (<b>محاولة تصوير شاشة أو استخدام برنامج تسجيل خارجي</b>).
                </p>
                <div style="background: rgba(0,0,0,0.4); padding: 15px; border-radius: 12px; margin-bottom: 20px; border: 1px solid rgba(231,76,60,0.25);">
                    <p style="margin: 0; font-size: 0.85rem; color: #ffb3b3; text-align: right;"><b>تفاصيل تقرير المخالفة:</b></p>
                    <p style="margin: 6px 0 0; font-size: 0.82rem; color: #ccc; text-align: right;">• الاسم المسجل: ${f.firstName||""} ${f.lastName||""}</p>
                    <p style="margin: 3px 0 0; font-size: 0.82rem; color: #ccc; text-align: right;">• رقم هاتف الطالب: ${f.phone||"—"}</p>
                    <p style="margin: 3px 0 0; font-size: 0.82rem; color: #ccc; text-align: right;">• كود المحاولة المرصودة: ${e}</p>
                    <p style="margin: 3px 0 0; font-size: 0.82rem; color: #ccc; text-align: right;">• التوقيت الفعلي: ${new Date().toLocaleTimeString("ar-EG")}</p>
                </div>
                <p style="color: #ff8080; font-size: 0.82rem; font-weight: 700; margin-bottom: 20px; line-height: 1.5;">
                    تم إرسال هذا البلاغ تلقائياً مصحوباً ببيانات حسابك والجهاز المستخدم إلى لوحة تحكم الإدارة لمراجعته يدوياً مع المشرفين.
                </p>
                <button onclick="window.location.href='index.html'" style="
                    background: #FF5A1F;
                    color: #fff;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 50px;
                    font-size: 0.95rem;
                    font-weight: 700;
                    cursor: pointer;
                    box-shadow: 0 4px 15px rgba(231,76,60,0.3);
                    transition: all 0.2s;
                    font-family: inherit;
                ">العودة للصفحة الرئيسية</button>
            </div>
        `,document.body.appendChild(t)}function U(e){m(),D&&clearTimeout(D),D=setTimeout(()=>{!A()&&!v&&b()},e)}function K(){const e=document.getElementById("videoContainer");if(!e)return;let t=e.querySelector(".video-disruptor-layer");t||(t=document.createElement("div"),t.className="video-disruptor-layer",e.appendChild(t))}function W(){const e=document.getElementById("videoWatermark");if(!e)return;const i=((f.firstName||"")+" "+(f.lastName||"")+" "+(f.username||"")).trim()||f.name||"طالب";e.innerHTML="";const a=document.createElement("div");a.style.cssText=`
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            color: #ffffff;
            opacity: 0.35;
            font-size: clamp(0.72rem, 1.8vw, 0.95rem);
            font-weight: 700;
            white-space: nowrap;
            pointer-events: none;
            user-select: none;
            z-index: 99998;
            font-family: 'Cairo', sans-serif;
            direction: rtl;
            text-align: center;
            text-shadow: none;
            letter-spacing: 0.5px;
        `,a.textContent=i,e.appendChild(a);const n=5;for(let r=0;r<n;r++){const s=document.createElement("div");s.className="secure-moving-watermark",s.style.cssText=`
                position: absolute;
                color: #ffffff;
                opacity: 0.28;
                font-size: clamp(0.62rem, 1.3vw, 0.8rem);
                font-weight: 600;
                white-space: nowrap;
                pointer-events: none;
                user-select: none;
                z-index: 99999;
                font-family: 'Cairo', sans-serif;
                direction: rtl;
                text-shadow: none;
                letter-spacing: 0.5px;
            `,s.textContent=i,e.appendChild(s),j(s,r,n)}}function j(e,t,i){let a=Math.random()*75,n=t*(88/i)+5+Math.random()*8,r=(.012+Math.random()*.014)*(Math.random()>.5?1:-1),s=(.007+Math.random()*.01)*(Math.random()>.5?1:-1);function d(){e.parentNode&&(a+=r,n+=s,(a<1||a>84)&&(r=-r),(n<2||n>92)&&(s=-s),e.style.left=a+"%",e.style.top=n+"%",requestAnimationFrame(d))}requestAnimationFrame(d)}function Y(){const e=document.getElementById("videoContainer"),t=document.getElementById("videoWatermark");if(!e)return;new MutationObserver(a=>{let n=!1;for(let r of a)if(t&&!e.contains(t)&&(n=!0),t&&r.target===t&&r.type==="childList"&&t.children.length<2&&(n=!0),r.type==="attributes"&&r.attributeName==="style"){const s=r.target;if(s===t||s.classList.contains("secure-moving-watermark")){const d=window.getComputedStyle(s);(d.display==="none"||d.visibility==="hidden"||parseFloat(d.opacity)<.01)&&(n=!0)}s===e&&window.getComputedStyle(e).display==="none"&&(n=!0)}n&&c("dom_tampering_attempt")}).observe(e,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["style","class"]})}function we(){}function G(){E=document.createElement("canvas"),E.width=screen.width||1920,E.height=screen.height||1080,h=E.getContext("2d"),V(),setInterval(V,1e3)}function V(){if(!h)return;const e=E.width,t=E.height;h.fillStyle="#000",h.fillRect(0,0,e,t),h.font="bold 32px Arial",h.fillStyle="#333",h.textBaseline="middle",h.textAlign="center",h.fillText("🚫 المحتوى محمي",e/2,t/2)}function J(){const e=document.getElementById("videoContainer");e&&(y=document.createElement("div"),y.id="masarBlackout",y.style.cssText=`
            position: absolute;
            inset: 0;
            background: #000;
            z-index: 999999;
            display: none;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 16px;
            color: #dda852;
            font-family: 'Cairo', sans-serif;
            border-radius: inherit;
            cursor: pointer;
        `,y.innerHTML=`
            <span style="font-size:3rem;">🔒</span>
            <span style="font-size:1.1rem; color:#f7f3e8; font-weight:700;">المحتوى محمي ومؤمّن ضد التسجيل والالتقاط</span>
            <span style="font-size:0.82rem; color:rgba(247, 243, 232, 0.65);">يرجى تعطيل برامج التسجيل والتقاط الشاشة لتتمكن من المتابعة</span>
        `,y.addEventListener("click",()=>{!A()&&!v&&b()}),e.appendChild(y))}function m(){if(I)return;I=!0,p(),y&&(y.style.display="flex"),document.body.classList.add("recording-detected");const e=document.getElementById("videoContainer");e&&e.classList.add("recording-detected"),N(!0)}function b(){if(!I)return;I=!1,y&&(y.style.display="none"),document.body.classList.remove("recording-detected");const e=document.getElementById("videoContainer");e&&e.classList.remove("recording-detected"),N(!1)}function N(e){let t=document.getElementById("masarFullBlackout");e?t||(t=document.createElement("div"),t.id="masarFullBlackout",t.style.cssText=`
                    position: fixed;
                    inset: 0;
                    background: #000;
                    z-index: 2147483647;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-direction: column;
                    gap: 14px;
                    cursor: pointer;
                `,t.innerHTML=`
                    <span style="font-size:3rem;">🔒</span>
                    <span style="font-size:1.1rem; color:#dda852; font-weight:700; font-family:'Cairo';">المحتوى محمي ضد محاولات البث والتسجيل</span>
                `,t.addEventListener("click",()=>{!A()&&!v&&(b(),t.remove())}),document.body.appendChild(t)):t?.remove()}function A(){return P}function Ee(e){P=!0,L("screen_record_"+e),m(),e!=="getDisplayMedia"&&setTimeout(()=>{P=!1},5e3)}function X(){if(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia&&(navigator.mediaDevices.getDisplayMedia=function(...e){return c("browser_screen_share_activated"),p(),m(),Promise.reject(new DOMException("Permission denied: Screen recording is strictly disabled on this platform","NotAllowedError"))}),typeof window.MediaRecorder<"u"){const e=window.MediaRecorder;window.MediaRecorder=function(...t){throw c("media_recorder_detected"),p(),m(),new Error("Screen and audio recording is strictly prohibited")},window.MediaRecorder.isTypeSupported=e.isTypeSupported?e.isTypeSupported.bind(e):()=>!1}if(typeof HTMLMediaElement<"u"&&HTMLMediaElement.prototype.captureStream&&(HTMLMediaElement.prototype.captureStream=function(){throw c("media_capture_stream"),p(),m(),new Error("Stream capture is disabled")}),typeof HTMLVideoElement<"u"&&HTMLVideoElement.prototype.captureStream&&(HTMLVideoElement.prototype.captureStream=function(){throw c("video_capture_stream"),p(),m(),new Error("Stream capture is disabled")}),typeof HTMLCanvasElement<"u"&&HTMLCanvasElement.prototype.captureStream){const e=HTMLCanvasElement.prototype.captureStream;HTMLCanvasElement.prototype.captureStream=function(...t){if(this!==E)throw c("canvas_capture_stream"),p(),m(),new Error("Canvas stream capture is disabled");return e.apply(this,t)}}navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices&&navigator.mediaDevices.addEventListener("devicechange",async()=>{try{(await navigator.mediaDevices.enumerateDevices()).some(i=>i.kind==="videoinput"&&(i.label.toLowerCase().includes("screen")||i.label.toLowerCase().includes("capture")||i.label.toLowerCase().includes("display")))&&c("physical_capture_device_plugged")}catch{}}),window.screen&&"isExtended"in window.screen&&window.screen.addEventListener("change",()=>{window.screen.isExtended&&c("extended_display_detected")}),o&&(o.addEventListener("enterpictureinpicture",()=>{c("picture_in_picture_forced"),document.exitPictureInPicture&&document.exitPictureInPicture()}),o.setAttribute("playsinline","true"),o.setAttribute("webkit-playsinline","true"),o.setAttribute("x5-playsinline","true"),o.addEventListener("webkitbeginfullscreen",e=>{e.preventDefault(),o.webkitExitFullscreen(),_("🔒 وضع ملء الشاشة الافتراضي غير مدعوم لحماية المحاضرة")})),setInterval(()=>{document.fullscreenElement&&document.hidden&&c("fullscreen_background_switch")},1500)}function Q(){const e=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||"ontouchstart"in window;let t=!1,i=0;if(document.addEventListener("mousedown",()=>{t=!0}),document.addEventListener("mouseup",()=>{setTimeout(()=>{t=!1},300)}),document.addEventListener("touchstart",()=>{t=!0},{passive:!0}),document.addEventListener("touchend",()=>{setTimeout(()=>{t=!1},500)},{passive:!0}),window.addEventListener("blur",()=>{t||v||(p(),m(),e&&(i=Date.now()+5e3))}),window.addEventListener("focus",()=>{v||e&&Date.now()<i||b()}),document.addEventListener("visibilitychange",()=>{if(document.hidden)p(),m(),e&&(i=Date.now()+5e3);else{if(v)return;if(e&&Date.now()<i){if(L("mobile_background_switch_during_playback",!1),y&&!y.querySelector(".mobile-unlock-msg")){const r=document.createElement("button");r.className="mobile-unlock-msg",r.textContent="اضغط هنا للمتابعة ▶",r.style.cssText=`
                                    margin-top: 16px;
                                    background: #dda852;
                                    color: #000;
                                    border: none;
                                    padding: 12px 28px;
                                    border-radius: 50px;
                                    font-size: 1rem;
                                    font-weight: 700;
                                    cursor: pointer;
                                    font-family: 'Cairo', sans-serif;
                                `,r.addEventListener("click",()=>{i=0,b(),r.remove()}),y.appendChild(r)}return}b()}}),e){if(window.addEventListener("orientationchange",()=>{x&&(p(),m(),i=Date.now()+3e3,setTimeout(()=>{!v&&Date.now()>=i&&b()},3100))}),navigator.mediaDevices){const n=navigator.mediaDevices.getUserMedia?.bind(navigator.mediaDevices);n&&(navigator.mediaDevices.getUserMedia=async function(...r){const s=r[0]||{};if(s.video&&typeof s.video=="object"&&(s.video.mediaSource==="screen"||s.video.mediaSource==="window"||s.video.displaySurface))throw c("mobile_getUserMedia_screen_capture"),new Error("Not allowed");return n(...r)})}o&&o.addEventListener("webkitplaybacktargetavailabilitychanged",n=>{n.availability==="available"&&c("airplay_screen_mirror_detected")})}document.addEventListener("copy",n=>n.preventDefault()),document.addEventListener("paste",n=>n.preventDefault()),document.addEventListener("cut",n=>n.preventDefault()),document.addEventListener("contextmenu",n=>{n.preventDefault(),_("🔒 غير مسموح")});function a(){try{navigator.clipboard&&navigator.clipboard.writeText&&navigator.clipboard.writeText("")}catch{}}window.addEventListener("keyup",n=>{n.key==="PrintScreen"&&(a(),c("printscreen_keyup_detected"))}),document.addEventListener("keydown",n=>{if(n.key==="PrintScreen"||n.code==="PrintScreen"){n.preventDefault(),a(),m(),c("printscreen_detected");return}if((n.metaKey||n.ctrlKey)&&n.shiftKey&&n.key.toLowerCase()==="s"){n.preventDefault(),a(),m(),c("snipping_tool_detected");return}if(n.metaKey&&n.shiftKey&&["3","4","5"].includes(n.key)){n.preventDefault(),a(),m(),c("mac_screenshot_record_detected");return}if((n.metaKey||n.ctrlKey)&&n.altKey&&n.key.toLowerCase()==="r"){n.preventDefault(),m(),c("game_bar_record_detected");return}if(n.metaKey&&n.key.toLowerCase()==="g"){n.preventDefault(),m(),U(2500);return}if(n.ctrlKey&&n.key.toLowerCase()==="p"){n.preventDefault(),m();return}if(n.key==="F12"){n.preventDefault(),p(),_("⚠️ أدوات المطور غير مسموحة"),L("devtools_f12",!1);return}if(n.ctrlKey&&n.shiftKey&&["I","J","C"].includes(n.key.toUpperCase())){n.preventDefault(),p(),_("⚠️ غير مسموح"),L("devtools_shortcut",!1);return}if(n.ctrlKey&&n.key.toLowerCase()==="u"){n.preventDefault();return}if(n.ctrlKey&&n.key.toLowerCase()==="s"){n.preventDefault();return}})}function Z(){o&&(o.addEventListener("loadedmetadata",()=>{o.controls=!1}),o.addEventListener("timeupdate",()=>{O=o.currentTime,H(),q()}),o.addEventListener("play",()=>{x=!0,S(),document.getElementById("videoContainer")?.classList.remove("paused")}),o.addEventListener("pause",()=>{x=!1,S(),document.getElementById("videoContainer")?.classList.add("paused")}),o.addEventListener("ended",()=>{x=!1,S()}))}function ee(){try{navigator.mediaSession.setActionHandler("seekforward",()=>{}),navigator.mediaSession.setActionHandler("seekbackward",()=>{}),navigator.mediaSession.setActionHandler("nexttrack",()=>{}),navigator.mediaSession.setActionHandler("previoustrack",()=>{})}catch{}}function te(){const e=HTMLCanvasElement.prototype.toBlob;let t=0;HTMLCanvasElement.prototype.toBlob=function(...i){const a=Date.now();if(a-t<1e3){c("canvas_to_blob_capture");return}return t=a,e.apply(this,i)},HTMLCanvasElement.prototype.toDataURL=function(){return c("canvas_to_dataurl_capture"),""}}function ne(){setInterval(()=>{if(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<=768)return;const a=window.outerWidth-window.innerWidth>160,n=window.outerHeight-window.innerHeight>160;(a||n)&&(p(),c("devtools_inspector_opened"))},2500);const t=new Image;Object.defineProperty(t,"id",{get:()=>{c("devtools_console_tampering")}}),setInterval(()=>{console.log("%c",t),console.clear()},3500)}function ie(){document.body.classList.add("secure-video-page"),document.querySelectorAll("img, video").forEach(e=>{e.setAttribute("draggable","false"),e.addEventListener("dragstart",t=>t.preventDefault())})}function oe(e){if(!e)return null;const t=String(e).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|v\/|shorts\/|live\/)|[?&]v=)([A-Za-z0-9_-]{11})(?:[?&#/]|$)/i);return t?t[1]:null}function re(e){return e.replace(/\/view\b/,"/preview").replace(/\/edit\b/,"/preview")}function ae(e){u="iframe",o&&(o.style.display="none"),document.querySelector(".custom-video-controls")?.style.setProperty("display","none");const t=document.getElementById("videoContainer");if(!t)return;let i=document.getElementById("secureVideoIframe");i||(i=document.createElement("iframe"),i.id="secureVideoIframe",i.style.cssText=`
                width:100%; height:calc(100% + 120px);
                border:none; position:absolute; top:-60px; left:0; z-index:1;
            `,t.appendChild(i)),i.src=e,document.getElementById("loadingOverlay")?.style.setProperty("display","none"),document.getElementById("videoWatermark")?.style.setProperty("z-index","5")}function se(e){u="youtube",o&&(o.style.display="none");const t=document.getElementById("videoContainer");if(!t)return;if(l&&typeof l.loadVideoById=="function")try{l.loadVideoById({videoId:e,suggestedQuality:"hd1080"});const r=document.getElementById("ytPlayerPlaceholder");r&&(r.style.display="block");const s=document.getElementById("videoBlockerOverlay");s&&(s.style.display="block"),document.getElementById("loadingOverlay")?.style.setProperty("display","none");return}catch{l=null}let i=document.getElementById("ytPlayerPlaceholder");i||(i=document.createElement("div"),i.id="ytPlayerPlaceholder",i.style.cssText=`
                width: 100%;
                height: 118%;
                position: absolute;
                top: -9%;
                left: 0;
                z-index: 1;
                pointer-events: none;
            `,t.appendChild(i)),i.style.display="block";let a=document.getElementById("videoBlockerOverlay");a||(a=document.createElement("div"),a.id="videoBlockerOverlay",a.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;z-index:9;background:rgba(0,0,0,0);cursor:pointer;",t.appendChild(a),a.addEventListener("click",r=>{r.stopPropagation(),T()}),a.addEventListener("dblclick",r=>{r.stopPropagation(),document.fullscreenElement?document.exitFullscreen():t.requestFullscreen().catch(()=>{})})),a.style.display="block";const n=()=>{l=new YT.Player("ytPlayerPlaceholder",{height:"100%",width:"100%",videoId:e,playerVars:{autoplay:1,controls:0,disablekb:1,fs:0,modestbranding:1,rel:0,showinfo:0,iv_load_policy:3,autohide:1,vq:"hd1080",origin:window.location.origin},events:{onReady:r=>{r.target.loadVideoById({videoId:e,suggestedQuality:"hd1080"});const s=document.getElementById("loadingOverlay");s&&(s.style.display="none")},onError:r=>{const s=document.getElementById("loadingOverlay"),d=r&&(r.data===101||r.data===150);s&&(s.style.display="flex",s.innerHTML=`<div style="text-align:center;padding:20px;color:#e74c3c;font-family:'Alexandria','Cairo',sans-serif;"><i class="fas fa-exclamation-triangle" style="font-size:2rem;margin-bottom:10px;"></i><p style="font-weight:bold;margin:0;">${d?"صاحب الفيديو منع تضمينه خارج يوتيوب":"تعذر تشغيل فيديو يوتيوب"}</p></div>`)},onStateChange:r=>{x=r.data===1,S(),document.getElementById("videoContainer")?.classList.toggle("paused",r.data!==1)}}})};if(window.YT&&window.YT.Player)n();else{if(!window.YT){const r=document.createElement("script");r.src="https://www.youtube.com/iframe_api",document.head.appendChild(r)}window.onYouTubeIframeAPIReady=n}setInterval(()=>{if(u==="youtube"&&l?.getCurrentTime){const r=l.getCurrentTime(),s=l.getDuration()||0;document.getElementById("progressFill")?.style.setProperty("width",s?r/s*100+"%":"0");const d=document.getElementById("timeDisplay");d&&(d.textContent=k(r)+" / "+k(s))}},500)}let F=!1;async function de(e){if(o||(o=document.getElementById("secureVideo")),!e)return;const t=oe(e);if(t){se(t);return}if(e.includes("drive.google.com")){ae(re(e));return}if(o){if(o.style.display="",!F){F=!0;const i=()=>{const a=document.getElementById("loadingOverlay");a&&a.style.setProperty("display","none")};o.addEventListener("loadedmetadata",i),o.addEventListener("loadeddata",i),o.addEventListener("canplay",i),o.addEventListener("play",i),o.addEventListener("error",a=>{console.error("Video Loading Error: ",a);const n=document.getElementById("loadingOverlay");n&&(n.innerHTML=`
                        <div style="text-align:center; padding:20px; color:#e74c3c; font-family:'Cairo';">
                            <i class="fas fa-exclamation-triangle" style="font-size:2rem; margin-bottom:10px;"></i>
                            <p style="font-weight:bold; margin:0;">تعذر تشغيل الفيديو</p>
                            <p style="font-size:0.8rem; opacity:0.8; margin:5px 0 0;">يرجى التحقق من اتصال الإنترنت أو صلاحية الملف</p>
                        </div>
                    `)})}o.src=e,o.load()}}window.MasarSecurity={loadVideoSecurely:de,pauseVideo:p,showWarning:ce,showSoftToast:_,reportToAdmin:L,coverVideoWithBlackout:e=>e?m():b()};function le(){if(!o)return;const e=document.getElementById("videoContainer");if(!e)return;document.getElementById("playBtn")?.addEventListener("click",T),e.addEventListener("click",d=>{d.target.closest(".custom-video-controls,.quality-menu,iframe,#ytPlayerPlaceholder")||T()});const t=document.querySelector(".video-progress-wrapper");t&&(t.style.pointerEvents="auto",t.style.cursor="pointer",t.addEventListener("click",d=>{const g=t.getBoundingClientRect(),w=Math.min(Math.max((d.clientX-g.left)/g.width,0),1);if(u==="html5"&&o?.duration)o.currentTime=w*o.duration,O=o.currentTime,H(),q();else if(u==="youtube"&&l?.getDuration){const z=l.getDuration();l.seekTo(w*z,!0),document.getElementById("progressFill")?.style.setProperty("width",w*100+"%");const $=document.getElementById("timeDisplay");$&&($.textContent=k(w*z)+" / "+k(z))}})),document.getElementById("fullscreenBtn")?.addEventListener("click",()=>{document.fullscreenElement||document.webkitFullscreenElement||e.classList.contains("fake-fullscreen")?(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen(),e.classList.remove("fake-fullscreen")):e.requestFullscreen?e.requestFullscreen().catch(()=>{e.classList.add("fake-fullscreen")}):e.webkitRequestFullscreen?e.webkitRequestFullscreen():e.classList.add("fake-fullscreen")}),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement||e.classList.remove("fake-fullscreen")}),document.addEventListener("webkitfullscreenchange",()=>{document.webkitFullscreenElement||e.classList.remove("fake-fullscreen")});const i=document.getElementById("volumeSlider"),a=document.getElementById("volumeBtn");i?.addEventListener("input",d=>{u==="html5"?o.volume=d.target.value:u==="youtube"&&l?.setVolume&&l.setVolume(d.target.value*100),R()}),a?.addEventListener("click",()=>{u==="html5"?(o.muted=!o.muted,i&&(i.value=o.muted?0:o.volume)):u==="youtube"&&l?.isMuted&&(l.isMuted()?l.unMute():l.mute(),i&&(i.value=l.isMuted()?0:1)),R()});const n=document.getElementById("speedBtn"),r=document.getElementById("speedMenu"),s=document.getElementById("qualityMenu");n?.addEventListener("click",d=>{d.stopPropagation(),r?.classList.toggle("active"),s?.classList.remove("active")}),document.getElementById("qualityBtn")?.addEventListener("click",d=>{d.stopPropagation(),s?.classList.toggle("active")}),document.addEventListener("click",()=>{r?.classList.remove("active"),s?.classList.remove("active")}),r?.querySelectorAll(".quality-option").forEach(d=>{d.addEventListener("click",()=>{const g=parseFloat(d.dataset.speed);u==="html5"&&o?o.playbackRate=g:u==="youtube"&&l?.setPlaybackRate&&l.setPlaybackRate(g),n&&(n.textContent=g===1?"1x":g+"x"),r.querySelectorAll(".quality-option").forEach(w=>w.classList.remove("active")),d.classList.add("active")})}),document.addEventListener("keydown",d=>{const g=d.target.tagName,w=g==="INPUT"||g==="TEXTAREA"||g==="BUTTON"||d.target.isContentEditable;d.code==="Space"&&!w&&(d.preventDefault(),T())})}function T(){if(u==="html5"){if(!o)return;o.paused?o.play().catch(()=>{}):o.pause()}else u==="youtube"&&l?.getPlayerState&&(l.getPlayerState()===1?l.pauseVideo():l.playVideo())}function p(){u==="html5"?o&&!o.paused&&o.pause():u==="youtube"&&l?.pauseVideo&&l.pauseVideo()}function S(){const e=document.getElementById("playBtn");e&&(e.textContent=x?"⏸":"▶")}function H(){const e=document.getElementById("progressFill");e&&u==="html5"&&o?.duration&&(e.style.width=o.currentTime/o.duration*100+"%")}function q(){const e=document.getElementById("timeDisplay");e&&u==="html5"&&o&&(e.textContent=k(o.currentTime)+" / "+k(o.duration||0))}function R(){const e=document.getElementById("volumeBtn");if(!e)return;let t=!1,i=1;u==="html5"&&o?(t=o.muted,i=o.volume):u==="youtube"&&l?.isMuted&&(t=l.isMuted(),i=l.getVolume()/100),e.textContent=t||i===0?"🔇":i<.5?"🔉":"🔊"}function k(e){if(!e||isNaN(e))return"00:00";const t=Math.floor(e/60),i=Math.floor(e%60);return String(t).padStart(2,"0")+":"+String(i).padStart(2,"0")}function L(e,t=!1){B++,ue();const i={action:"security_violation",reason:e,timestamp:new Date().toISOString(),userId:f._id||"unknown",studentPhone:f.phone||"unknown",studentName:`${f.firstName||""} ${f.lastName||""}`.trim()||"طالب مجهول",videoId:C,videoTitle:document.getElementById("videoTitle")?.textContent||"محاضرة مَسار",violationCount:B,userAgent:navigator.userAgent,screenSize:`${screen.width}x${screen.height}`,url:window.location.href,isCritical:t};fetch(M+"/api/security/report",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}).catch(()=>{try{localStorage.setItem("pending_report_"+Date.now(),JSON.stringify(i))}catch{}}),B>=5&&!v&&c("excessive_violations_threshold")}function ce(e){document.querySelector(".security-overlay")?.remove();const t=document.createElement("div");t.className="security-overlay",t.innerHTML=`
            <div class="warning-box">
                <span class="warning-icon">🛡️</span>
                <h2>⚠️ تحذير أمني هام</h2>
                <p>${e}</p>
                <p class="report-note">تم قيد المحاولة والتقرير متاح لدى الإدارة لمراجعته مع حساب الطالب.</p>
                <button class="warning-dismiss-btn" id="dismissWarning">موافق</button>
            </div>`,document.body.appendChild(t),document.getElementById("dismissWarning").addEventListener("click",()=>t.remove())}function _(e){document.getElementById("masarSoftToast")?.remove();const t=document.createElement("div");t.id="masarSoftToast",t.style.cssText=`
            position:fixed;bottom:28px;left:50%;transform:translateX(-50%);
            background:rgba(19,32,28,0.93);color:#f7f3e8;padding:11px 22px;
            border-radius:28px;font-size:0.87rem;font-weight:700;z-index:999998;
            backdrop-filter:blur(10px);border:1px solid rgba(221,168,82,0.3);
            box-shadow:0 8px 30px rgba(0,0,0,0.35);white-space:nowrap;
            font-family:'Segoe UI',Tahoma,sans-serif;
        `,t.textContent=e,document.body.appendChild(t),setTimeout(()=>{t.style.opacity="0",setTimeout(()=>t.remove(),300)},3e3)}function ue(){let e=document.getElementById("violationBadge");e||(e=document.createElement("div"),e.id="violationBadge",e.className="violation-badge",document.body.appendChild(e)),e.className="violation-badge visible",e.textContent="⚠ تنبيهات أمنية: "+B}function me(){const t=document.getElementById("videoContainer")||document.body;if(document.querySelector(".shield-indicator"))return;const i=document.createElement("div");i.className="shield-indicator",i.innerHTML='<span class="shield-dot"></span> الحماية مفعّلة',t.appendChild(i)}})();
