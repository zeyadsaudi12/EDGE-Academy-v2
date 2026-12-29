# EDGE Academy — الدليل الفني

> دليل تشغيل وتطوير المنصة كما هي منفذة اليوم في الكود: المعمارية، قاعدة البيانات، نقاط الاتصال API، الصلاحيات، قواعد الأعمال الدقيقة، التكاملات، النشر، والاختبارات. أي تطوير مستقبلي موثق منفصلاً في `04-roadmap.md`.

---

## 1. نظرة عامة على المعمارية

المنصة تطبيق أحادي (Monolith) من نوع Express يُنشر كدالة Serverless واحدة على Vercel، ويخدم في نفس التطبيق: صفحات الواجهة الثابتة، وAPI الجلسات، ورفع الملفات عبر Cloudinary.

| الطبقة | التنفيذ |
| --- | --- |
| الواجهة | صفحات HTML ثابتة في `public/pages/` بأصول مجمعة في `public/assets/` (CSS/JS/صور/خطوط) وتُقدَّم بعناوين نظيفة |
| الخادم | `server.js` — Express 5 مع تحميل كسول (Lazy Router) لمسارات API لتسريع بدء التشغيل بلا خادم |
| منطق الأعمال | `controllers/` متحكم لكل مجال، و`utils/` لقواعد التحقق والصلاحيات والمحفظة والنقاط |
| البيانات | MongoDB عبر Mongoose (`models/` — 19 نموذجاً)، باتصال مُخزَّن مؤقتاً مناسب لطبيعة Vercel |
| الوسائط | Cloudinary للصور والفيديو وملفات PDF/Word (حتى 50MB) |
| الذكاء الاصطناعي | مساعد محادثة بهيئة RAG: Gemini للأسئلة من PDF داخل ChromaDB، مع قاعدة معرفة إدارية وسياق كتالوج حي وردود احتياطية |
| البريد | Resend أو Gmail SMTP عبر `services/email.service.js` |

تدفق الطلب النموذجي: المتصفح ← Vercel ← Express (Middleware أمان وتحديد معدل) ← اتصال MongoDB ← Router ← Controller ← Model ← استجابة JSON. الصفحات الثابتة لا تفتح اتصال قاعدة بيانات.

## 2. الحزمة التقنية

| المكون | الإصدار/التفاصيل |
| --- | --- |
| Node.js + Express | Express `^5.3.0` |
| MongoDB / Mongoose | Mongoose `^9.13.2`، تجمع اتصال صغير مناسب لخطة Atlas الاقتصادية (`maxPoolSize: 5`) |
| المصادقة | `jsonwebtoken` بصلاحية 8 ساعات + `bcryptjs` كلتة 12 |
| الأمان | `helmet` و`express-rate-limit` و`cors` وطبقة تعقيم مدخلات داخلية `middleware/sanitize` |
| رفع الملفات | `multer` بتخزين Cloudinary مخصص (SDK v2) — صور وفيديو وPDF/Word حتى 50MB |
| البريد | `nodemailer` لـ SMTP، وResend API كبديل |
| الذكاء الاصطناعي | `@google/generative-ai` (Gemini) للـ RAG، وحزم LangChain/OpenAI للتكاملات، و`chromadb ^3.5.0` للمخزن المتجهي |
| معالجة المستندات | `pdf-parse` لاستخراج نص PDF، و`pdf-lib` و`mammoth` في مسارات الملفات |
| النشر | Vercel (`vercel.json`: بناء `@vercel/node` من `server.js` مع تضمين `public/controllers/models/routes/middleware/config/services/prompts/uploads`) |

## 3. هيكل المستودع

```
server.js            نقطة الدخول: Middleware، الأصول، المسارات، موجّه الصفحات
config/db.js         اتصال MongoDB المخزّن لبيئة Serverless
routes/              19 ملف مسارات API (تعريف المسار والصلاحيات فقط)
controllers/         منطق الأعمال لكل مجال
models/              19 نموذج Mongoose
middleware/          auth (JWT)، upload (Cloudinary)، sanitize، error
services/            email، rag، vector (Chroma)، pdf، chatKnowledge
prompts/             برومبت نظام مساعد EDGE الذكي
utils/               authorization، contentAccess، studentAudience، publicCache،
                     walletValidation، gamePointsConversion، supportValidation
public/pages/        21 صفحة HTML
public/assets/       css/js/images/fonts + dist مجمعة عبر esbuild
scripts/             admin (إنشاء أدمن/حسابات مدرسين)، data، tests، audit، maintenance
scripts/docs/        مولّد تصدير هذا التوثيق إلى Word/PDF
tests/               5 ملفات اختبار وحدة (node --test)
docs/                هذه الحزمة التوثيقية + exports/
```

## 4. الصفحات (21 صفحة)

| المسار النظيف | الملف | الدور/الجمهور |
| --- | --- | --- |
| `/` | `index.html` | الكل |
| `/courses` | `courses.html` | الكل (كتالوج) |
| `/course-view` | `course-view.html` | الكل/طالب للشراء |
| `/watch` | `watch.html` | طالب مشترك + حماية فيديو |
| `/subjects` | `subjects.html` | الكل |
| `/teachers` | `teachers.html` | الكل |
| `/teacher-profile` | `teacher-profile.html` | الكل |
| `/exams` | `exams.html` | طالب |
| `/play-study` | `play-study.html` | طالب |
| `/profile` | `profile.html` | طالب/مسجل |
| `/support` | `support.html` | طالب وأدمن |
| `/login` | `login.html` | الكل |
| `/register` | `register.html` | زائر جديد |
| `/admin-login` | `admin-login.html` | أدمن |
| `/admin` | `admin.html` | أدمن |
| `/teacher-dashboard` | `teacher-dashboard.html` | مدرس |
| `/attendance` | `attendance.html` | مساعد/مدرس/أدمن |
| `/assistant` | `assistant.html` | مساعد (أسئلة الطلاب) |
| `/assistant-hub` | `assistant-hub.html` | مساعد |
| `/assistant-dashboard` | `assistant-dashboard.html` | مساعد (متابعة الطلاب) |
| `/assistant-exams` | `assistant-exams.html` | مساعد (امتحانات ونتائج) |

## 5. نماذج البيانات (19 نموذجاً)

| النموذج | الحقول الجوهرية | ملاحظات |
| --- | --- | --- |
| `User` | بيانات كاملة (اسم رباعي، ميلاد، هاتف فريد، ولي أمر، رقم قومي فريد، محافظة، صف/جامعة، دور)، رصيد محفظة، متابعات، اشتراكات فيديو وكورسات، مشاهدات، أجهزة، حجب محتوى | كلمة المرور `select:false` ومشفرة قبل الحفظ |
| `Teacher` | اسم، مادة عربي، نبذة، صفة مزود، جهة، تقييم، صفوف، جدول سناتر | لا تُحفظ كلمة المرور هنا (في حساب User المرتبط) |
| `Course` | عنوان، وصف، سعر (`null` = مفتوح)، `requiresCode`، جمهور، جامعة/جهة وتخصص، مزود، إخفاء | فهارس كتالوج: `hidden + createdAt` |
| `Video` | عنوان، سعر، رابط/مسار، صفوف، جمهور، قفل، قائمة تشغيل، كورس تابع، إتاحة بعد أيام، امتحان قبلي، ملزمة وواجب، إعجاب، تواريخ عرض، جدول سنتر | فهارس: كورس، مدرس، صفوف، قائمة |
| `Exam` | عنوان، مدرس، مادة، صفوف مستهدفة، مدة، مجموع، أسئلة (نوع/خيارات/إجابة)، نتائج لكل طالب (درجة، إجابات، درجات مقالي، اكتمال تصحيح) | تصحيح تلقائي + يدوي للمقالي |
| `PlayStudy` | نقاط، طاقة يومية (4)، محاولات وفوز وكمال، حظر وسبب، كوبونات مستبدلة، سجل نتائج | فهرس نقاط للصدارة |
| `PlayStudyQuiz` | فيديو مرتبط (فريد)، أسئلة حتى 100، ملفات المصدر والإجابة | يُرفع من PDF عبر الأدمن |
| `QuizSession` | توكن جلسة، طالب، إجابات، انتهاء صلاحية واستهلاك | جلسة كويز قصيرة العمر |
| `WalletDeposit` | وسيلة (`wallet`/`instapay`)، مبلغ، هاتف مرسل، إثبات صورة، حالة مراجعة، ملاحظة أدمن | تحقق من توقيع ملف الصورة لا الامتداد |
| `WalletTransaction` | نوع (إيداع/شراء/تحويل نقاط/تعديل أدمن)، اتجاه مدين/دائن، مبلغ، رصيد بعد الحركة، مرجع | سجل محاسبي لكل حركة رصيد |
| `Code` | كود، فيديو/محتوى مستهدف، قيمة، حالة استخدام، طالب مستخدم | يولَّد من الإدارة |
| `Attendance` | طالب، محاضرة، مدرس، سنتر، يوم، صف، وقت، وقت مسح | منع تكرار نفس السنتر/اليوم |
| `VideoQuestion` | فيديو ومدرسه، سؤال الطالب، حالة (`pending`/`answered`) | سؤال تعليمي على محاضرة |
| `SupportTicket` | طالب، بريد تواصل اختياري، تصنيف، حالة (`open`/`in_progress`/`resolved`)، رسائل متبادلة، آخر نشاط | إشعار بريدي عند رد الأدمن |
| `TeacherApplication` | اسم، صفة، مادة/تخصص، جهة، صفوف/مستويات، تواصل، صورة، حالة (`pending`/`approved`/`rejected`) | القبول ينشئ حسابين |
| `Banner` | صورة، عنوان، رابط، ترتيب عرض | يُعرض في الصفحة الرئيسية |
| `SiteAppearance` | ألوان أقسام، خط (Alexandria/Tajawal/Cairo/Arial/Custom)، مظهر كروت وأزرار ونسب صور | تحكم أدمن كامل دون كود |
| `SecurityReport` | طالب، فيديو، سبب وتفاصيل، مؤشر حرج، IP | تُفعّل قفلاً يدوياً من الأدمن |
| `ChatKnowledge` | عنوان، سؤال، كلمات مفتاحية، إجابة، تفعيل | قاعدة معرفة مساعد EDGE (أدمن فقط) |

## 6. خريطة الـ API الكاملة

كل المسارات تحت البادئة `/api`. عمود «الصلاحية»: عام = دون دخول، مسجل = أي طالب مسجل الدخول، ثم قائمة الأدوار الصريحة حيثما وُجدت.

### الدخول والحسابات — `auth.routes` و`user.routes`

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `POST /register` | عام | إنشاء حساب طالب |
| `POST /login` | عام (محدود المعدل) | دخول بالهاتف وإصدار كوكي جلسة |
| `POST /logout` | مسجل | إنهاء الجلسة |
| `POST /users/ping` | مسجل | تحديث آخر نشاط (حضور متصل) |
| `GET /users/online` | أدمن | المستخدمون المتصلون الآن |
| `POST /users/grant-attendance` و`POST /users/sync-attendance` | مدرس/مساعد | مسارات الحضور البديلة (نفس منطق `/attendance`) |
| `GET /users` | أدمن | كل المستخدمين |
| `GET /users/:id` | صاحب الحساب أو أدمن | تفاصيل مستخدم |
| `PUT /users/:id` | صاحب الحساب أو أدمن | تعديل بيانات |
| `DELETE /users/:id` | أدمن | حذف مستخدم |
| `POST /users/:id/content-access` | أدمن | حجب/فك حجب محتوى لطالب |
| `POST /users/:id/follow` | صاحب الحساب أو أدمن | متابعة مدرس |
| `POST /users/:id/subscribe` و`subscribe-free` | صاحب الحساب أو أدمن | اشتراك فيديو/مجاني |
| `POST /users/:id/subscribe-course` | صاحب الحساب أو أدمن | اشتراك كورس |
| `POST /users/:id/buy-course` | صاحب الحساب أو أدمن | شراء كورس من الرصيد |
| `POST /users/:id/avatar` | صاحب الحساب أو أدمن | رفع صورة شخصية |
| `DELETE /users/:id/devices/:deviceId` | صاحب الحساب أو أدمن | إزالة جهاز دخول |
| `GET /users/:id/attendance` | صاحب الحساب أو أدمن | سجل حضور الطالب |

### الكتالوج — المدرسون والكورسات والفيديوهات والبانرات

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `GET /teachers` | عام/مسجل | قائمة المدرسين (مخزنة مؤقتاً 60 ثانية للزوار) |
| `GET /teachers/follower-counts` | عام | عدّادات المتابعين |
| `GET /teachers/:id` | عام/مسجل | ملف مدرس |
| `GET /teachers/dashboard/:id` | مسجل (تُفرض هوية الطالب) | لوحة إحصائيات المدرس |
| `GET /teachers/:id/student-record/:studentId` | مسجل (علاقة مدرس بطالب) | سجل طالب عند مدرسه |
| `POST /teachers`، `PUT /teachers/:id`، تحديثات `POST` | أدمن | إنشاء/تعديل مدرس مع صورة |
| `PUT /teachers/:id/toggle-visibility` | أدمن | إخفاء/إظهار المدرس ومحتواه |
| `DELETE /teachers/:id` | أدمن | حذف مدرس |
| `GET /courses` | عام/مسجل | كتالوج الكورسات |
| `GET /courses/:id` و`GET /courses/:id/videos` | عام/مسجل | تفاصيل كورس ومحاضراته للطالب |
| `GET /courses/:id/students` | أدمن/مدرس | طلاب الكورس |
| `POST /courses/:id/buy` | مسجل | الاشتراك/الشراء |
| `POST /courses`، `PUT /courses/:id`، `POST /courses/:id` | أدمن | إنشاء/تعديل كورس |
| `DELETE /courses/:id` | أدمن | حذف كورس |
| `GET /videos` | عام/مسجل | قائمة المحاضرات |
| `GET /videos/:id` | مسجل | محاضرة واحدة |
| `POST /videos` (صور/ملفات) | أدمن | إنشاء محاضرة |
| `PUT /videos/:id`، `DELETE /videos/:id` | أدمن | تعديل/حذف محاضرة |
| `PUT /videos/:id/toggle` و`toggle-visibility` | أدمن | قفل/فتح وإخفاء محاضرة |
| `POST /videos/:id/like` | مسجل | إعجاب بمحاضرة |
| `GET /videos/:id/watchers` | أدمن/مدرس | مشاهدو المحاضرة |
| `GET /banners` | عام | بانرات الصفحة الرئيسية |
| `POST /banners`، `DELETE /banners/:id` | أدمن | إدارة البانرات |

### المحفظة والأكواد

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `GET /wallet/summary` | طالب | الرصيد وملخص الحركات |
| `GET /wallet/invoices` | طالب | فواتير الشراء |
| `GET /wallet/deposits` | طالب | طلبات إيداعي |
| `POST /wallet/deposits` | طالب | إنشاء إيداع بصورة إثبات |
| `GET /wallet/deposits/:id/proof` | مسجل | عرض صورة الإثبات |
| `GET /wallet/admin/deposits` | أدمن | كل طلبات الإيداع |
| `POST /wallet/admin/deposits/:id/review` | أدمن | قبول/رفض إيداع |
| `POST /codes/verify` | مسجل | تفعيل كود لمحتوى |
| `GET /codes` | أدمن | كل الأكواد |
| `POST /codes/generate` | أدمن | توليد أكواد |
| `PUT /codes/:id`، `DELETE /codes/:id`، `DELETE /codes` | أدمن | تعديل/حذف أكواد |

### التعلم والقياس — أسئلة المحاضرات والامتحانات والحضور

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `POST /video-questions` | مسجل | سؤال طالب على محاضرة |
| `GET /video-questions` | أدمن/مدرس/مساعد | كل الأسئلة |
| `PATCH /video-questions/:id/status` | أدمن/مدرس/مساعد | تغيير حالة السؤال |
| `DELETE /video-questions/:id` | أدمن/مدرس/مساعد | حذف سؤال |
| `GET /exams` | مسجل | امتحانات الطالب |
| `GET /exams/admin` | أدمن/مدرس/مساعد | كل الامتحانات للإدارة |
| `GET /exams/:id` | مسجل | امتحان واحد |
| `POST /exams/:id/submit` | مسجل | تسليم وإجابة |
| `POST /exams`، `PUT /exams/:id`، `DELETE /exams/:id` | أدمن/مدرس/مساعد ضمن النطاق | إدارة امتحان |
| `POST /exams/upload-file` | أدمن/مدرس/مساعد | رفع ملف امتحان/إجابة |
| `GET /exams/:id/results` | أدمن/مدرس/مساعد | نتائج امتحان |
| `GET /exams/student/:studentId/results` | صاحب النتيجة أو طاقم | نتائج طالب |
| `DELETE /exams/:examId/results/:studentId` | أدمن/مدرس/مساعد | تصفير نتيجة طالب |
| `POST /exams/:examId/grade-essay` | أدمن/مدرس/مساعد | تصحيح سؤال مقالي |
| `POST /attendance/scan` | أدمن/مدرس/مساعد | تسجيل حضور بمسح بيانات الطالب |
| `POST /attendance/sync-offline` | أدمن/مدرس/مساعد | مزامنة حضور دون اتصال |
| `GET /attendance/pending-sessions` | أدمن/مدرس/مساعد | جلسات حضور معلّقة |

### Play & Study وطلبات الانضمام والدعم

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `GET /play-study/profile` | طالب | نقاطي وطاقتي وكوبوناتي وسجلي ولوحة الصدارة |
| `POST /play-study/mark-watched` | طالب | تسجيل مشاهدة محاضرة (شرط الكويز) |
| `POST /play-study/start` | طالب | بدء كويز بجلسة موقعة (15 دقيقة) |
| `POST /play-study/submit` | طالب | تسليم كويز واحتساب النقاط |
| `POST /play-study/redeem` | طالب | تحويل نقاط لمحفظة أو كوبون محاضرة |
| `POST /play-study/find-edge-robot` | طالب | **مهمل (Deprecated):** يرد برسالة إيقاف المسابقة القديمة |
| `GET /play-study/admin/players` | أدمن | كل اللاعبين |
| `POST /play-study/admin/toggle-ban` | أدمن | حظر لاعب مع سبب |
| `POST /play-study/admin/adjust-points` | أدمن | تعديل نقاط لاعب |
| `POST /play-study/admin/reset-energy` | أدمن | إعادة طاقة لاعب |
| `GET/POST/DELETE /play-study/admin/videos/:videoId/questions` | أدمن | حالة وكويز محاضرة من PDF |

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `POST /teacher-applications` | عام (5/ساعة/اتصال) | تقديم طلب انضمام مع صورة |
| `GET /teacher-applications` | أدمن | كل الطلبات |
| `PUT /teacher-applications/:id/approve` | أدمن | قبول وإنشاء حسابين وإرسال بريد |
| `PUT /teacher-applications/:id/reject` | أدمن | رفض الطلب |
| `DELETE /teacher-applications/:id` | أدمن | حذف طلب مرفوض |
| `GET /support/mine`، `POST /support/mine` | طالب | تذاكري وإنشاء تذكرة |
| `GET /support/mine/:id`، `POST /support/mine/:id/messages` | طالب | عرض تذكرة والرد |
| `GET /support/admin`، `GET /support/admin/:id` | أدمن | كل التذاكر |
| `POST /support/admin/:id/messages` | أدمن | رد الأدمن (+ إشعار بريدي للطالب) |
| `PATCH /support/admin/:id/status` | أدمن | تغيير حالة التذكرة |

### الأمن والمظهر والذكاء الاصطناعي

| المسار | الصلاحية | الوظيفة |
| --- | --- | --- |
| `POST /security/report` | مسجل | بلاغ حماية من الواجهة |
| `GET /security/reports`، `DELETE /security/reports` | أدمن | عرض/مسح التقارير |
| `POST /security/unlock` | أدمن | فك قفل طالب |
| `GET /security/check-lock` | مسجل | فحص حالة قفل حسابي |
| `GET /site-appearance`، `GET /site-appearance/font` | عام | مظهر الموقع والخط الحالي |
| `PUT /site-appearance`، `POST /site-appearance/font`، `POST /site-appearance/reset` | أدمن | حفظ المظهر ورفع خط واستعادة افتراضي |
| `POST /chat` | عام/مسجل (30 رسالة/15 دقيقة) | مساعد EDGE الذكي (RAG/احتياطي) |
| `GET /admin/chat-knowledge`، `POST`، `PUT /:id`، `DELETE /:id` | أدمن فقط | قاعدة معرفة المساعد |
| `POST /admin/rag/upload-pdf` | أدمن | رفع PDF مرجعي (حتى 20MB) وفهرسته |
| `DELETE /admin/rag/delete-pdf/:fileName` | أدمن | حذف ملف مرجعي |
| `GET /admin/rag/list-pdfs` | أدمن | قائمة الملفات المرجعية |
| `GET /app-version` | عام | بصمة إصدار الواجهة لكشف التخزين المؤقت القديم |

## 7. المصادقة والصلاحيات

- جلسة JWT موقعة بمفتاح `JWT_SECRET` (32 حرفاً على الأقل في الإنتاج)، تحمل الدور ومعرّف المدرس، وتنتهي بعد 8 ساعات. تُقرأ من كوكي `edge_session` أو ترويسة `Bearer`.
- كلمات المرور: Bcrypt كلتة 12، ولا تُعاد أبداً في الاستجابات.
- حارسا وصول: `authenticate` (مسجل) و`optionalAuthenticate` (اختياري للكتالوج)، وحارس أدوار `allowRoles` وحارس ملكية `ownUserOr`.
- نطاق المدرس/المساعد: كل عملياتهم مقيدة بمعرّف مدرس واحد (`teacherId`) عبر `utils/authorization.js` — الإضافة والمفاتيح والحضور والامتحانات لا تتجاوز محتوى صاحب الحساب.
- علاقة الطالب بالمدرس للاطلاع على سجل طالب: اشتراك في كورس المدرس أو محاضرة منه أو حضور أو نتيجة امتحان (لا علاقات عشوائية).

## 8. قواعد أعمال حاسمة (تفاصيل دقيقة)

### التوجيه الجمهوري (`utils/studentAudience.js`)

- صفة المحتوى المشتقة: `professor` ← جامعي، `company` ← مهني، غيرهما ← `audienceType` المحفوظ (افتراضي مدرسي).
- محتوى الجامعة/المهني يظهر فقط لمستخدم `educationType=university`.
- محتوى المدارس يظهر للطالب المدرسي فقط إذا كان صف الطالب ضمن صفوف المحتوى صراحة؛ المحتوى المدرسي بلا صفوف مستهدفة يُحجب عن الطلاب حتى يستهدفه الأدمن.
- طالب الجامعة لا يرى مدرسي المدارس؛ ومدرس المدارس لا يظهر لطالب جامعي.

### المحفظة (`walletValidation` و`WalletDeposit`)

- الإيداع: وسيلة `wallet` أو `instapay`، مبلغ موجب ضمن حدود التحقق، رقم هاتف مرسل، وصورة إثبات يتحقق الكود من توقيعها البايناري (JPEG/PNG/WebP) لا من امتداد اسم الملف.
- القبول يضيف الرصيد ويسجل حركة دائن؛ الرفض يتطلب سبباً يراه الطالب. كل شراء أو تحويل نقاط يسجل حركة مدين/دائن مع الرصيد بعد العملية.

### Play & Study (`playStudy.controller` و`gamePointsConversion`)

- الطاقة: 4 محاولات يومياً تُصفّر في يوم جديد. جلسة الكويز تستهلك مرة واحدة وتنتهي بعد 15 دقيقة.
- الكويز مربوط بمحاضرة شاهدها الطالب فعلياً، وبحد أقصى 100 سؤال لكل محاضرة.
- النقاط: 100% ← 10 نقاط، 70–99% ← 5 نقاط، أقل من 70% ← صفر.
- التحويل للمحفظة: 2 نقطة = 1 جنيه، عدد زوجي من نقطتين حتى 1000 نقطة لكل عملية (أقصى 500 جنيه)، بحساب ذري يمنع الصرف المزدوج.
- كوبون المحاضرة: 200 نقطة مقابل كود قيمة 100 جنيه لمحاضرة مستقلة بسعر لا يتجاوز 100 جنيه.
- مسابقة «ابحث عن الروبوت»: **مهملة حالياً** — النهاية الخادمية تعيد رسالة إيقاف، والروبوت أصبح المساعد الذكي الدائم.

### الفيديو والامتحان القبلي

- `releaseAfterDays`: محاضرة تُفتح بعد أيام من شراء الكورس. `requiredExamId`: امتحان يجب اجتيازه (النسبة الافتراضية في تعليق الكود 50%) قبل فتح المحاضرة.
- الامتحان المقالي يبقي النتيجة «غير مكتملة التصحيح» حتى يدخل المدرس/المساعد/الأدمن درجته، ثم تُحسب النسبة النهائية.

### الحضور

- تعريف الطالب الممسوح: اسم مستخدم أو رقم هاتف أو معرّف داخلي.
- يُمنع التكرار لنفس الطالب والمدرس والسنتر في نفس اليوم. ربط محاضرة بالحضور يشترط تبعية المحاضرة لنفس المدرس، ويضيف المحاضرة لاشتراكات الطالب تلقائياً.
- المزامنة دون اتصال تطبق نفس قواعد التحقق عند وصول البيانات.

### طلب الانضمام

- التحقق من البريد والهاتف والواتساب والصفوف حسب الصفة، وحد تقديم 5 طلبات/ساعة/اتصال، وصورة شخصية إلزامية.
- عند القبول: إنشاء سجل مزود + حساب مدرس (`isTeacherAccount=true`) + حساب مساعد (`assistant`) برقم مساعد مولّد فريد، وإرسال بيانات الدخول للبريد، وقيمة `teacherId` ترِّبط الحسابات بالملف.

### المساعد الذكي

1. طلبات من نوع أسئلة المنصة وحدها تجلب سياق كتالوج حي (حتى 30 كورساً و60 محاضرة و100 مدرساً) مفلتراً حسب جمهور السائل ودوره واشتراكاته.
2. البحث في قاعدة المعرفة الإدارية أولاً، ثم RAG عبر Gemini + ChromaDB عند توفر المفتاح، ثم ردود احتياطية جاهزة.
3. حدود: رسالة حتى 1200 حرف، آخر 5 رسائل في السياق، جلسة ذاكرة 30 دقيقة بحد أقصى 100 جلسة، ومعدل 30 رسالة/15 دقيقة.
4. إخفاء المحتوى المخفي عمن سوى الأدمن، وحصر سياق المدرس/المساعد في محتواه فقط.

## 9. الأمان وحدود المعدل

| الحد | القيمة |
| --- | --- |
| API عام | 500 طلب / 15 دقيقة / عميل |
| تسجيل الدخول | 10 محاولات فاشلة / 15 دقيقة |
| إنشاء حساب | 20 / ساعة |
| محادثة المساعد | 30 / 15 دقيقة |
| طلب انضمام | 5 / ساعة / اتصال |
| حجم جسم الطلب | 50MB (JSON/URL-encoded) |
| رفع ملفات عام | 50MB/ملف (صور، فيديو MP4/WebM، PDF/Word) |
| رفع PDF مرجعي للمساعد | 20MB/ملف PDF فقط |

إجراءات إضافية: Helmet، تعقيم مدخلات، CORS مقيد بقائمة بيضاء مع سماح أصل النشر نفسه، حجب مسارات الملفات الخاصة من الخادم، طبقات Polyfill لـ `pdf-parse` على Vercel، وتعطيل فهرسة عناوين HTML الحساسة، وملفات حماية واجهة للفيديو والامتحان (`video-security.js`، `exam-security.js`، `disable-inspect.js`).

## 10. التكاملات والمتغيرات البيئية

| المتغير | الاستخدام |
| --- | --- |
| `MONGODB_URI` | قاعدة MongoDB |
| `JWT_SECRET` | توقيع الجلسات (32 حرفاً+) |
| `CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET` | وسائط المنصة |
| `CORS_ORIGIN` | أصول مسموح لها خارج أصل النشر |
| `PORT`، `NODE_ENV`، `TRUST_PROXY` | التشغيل والوكيل الخلفي على Vercel |
| `RESEND_API_KEY` + `EMAIL_FROM` | إرسال بريد عبر Resend من نطاق موثق |
| `EMAIL_SMTP_*` | بديل SMTP (افتراضي Gmail:465/TLS) |
| `PUBLIC_APP_URL` | رابط المنصة في رسائل البريد |
| `TEACHER_APPLICATION_NOTIFY_EMAIL` | مستلِم تنبيهات طلبات الانضمام |
| `GEMINI_API_KEY` | تفعيل RAG (غيابه يعني منطق احتياطي) |
| `CHROMA_URL`، `UPLOAD_DIR` | خادم ChromaDB ومجلد PDF المؤقت |
| `OPENAI_API_KEY`، `OPENAI_MODEL` | تكاملات ذكاء اختيارية |
| `ADMIN_*` | إنشاء الأدمن الأول فقط عبر `npm run create-admin` |

لا تُوثَّق أي قيم سرية فعلية في هذا الدليل؛ القيم النموذجية في `.env.example`.

## 11. التشغيل والنشر

```powershell
# محلياً
Copy-Item .env.example .env   # ثم املأ القيم
npm install
npm run dev                   # http://localhost:3000

# إنتاج
npm start                     # على Vercel يُستدعى server.js كدالة بلا منفذ محلي
npm run build:assets          # تجميع أصول الواجهة (esbuild) إلى public/assets/dist
npm run create-admin          # إنشاء/تحديث الأدمن من ADMIN_*
```

النشر على Vercel يعتمد `vercel.json`: كل الطلبات تنتهي في `server.js`، والملفات الثابتة تُقدَّم منه بعناوين نظيفة. كوكيز الجلسة `Secure` تلقائياً لأن `NODE_ENV=production` هناك. الأصول المُنسَّخة (`?v=`) تُخزَّن مؤقتاً 30 يوماً بشكل Immutable، وHTML بلا تخزين.

## 12. الاختبارات — الحالة الفعلية

`npm test` يشغّل 16 اختبار وحدة دون اتصال بقاعدة البيانات عبر `node --test`:

| الملف | المجال |
| --- | --- |
| `tests/authorization.test.js` | صلاحيات الأدوار وملكية المحتوى |
| `tests/content-access.test.js` | حجب محتوى طالب بعينه |
| `tests/wallet.validation.test.js` | تحقق الإيداع وتوقيع صورة الإثبات |
| `tests/game-points-wallet.test.js` | تحويل نقاط اللعب للمحفظة |
| `tests/support.validation.test.js` | تحقق محتوى تذكرة الدعم |

**النتيجة الحالية وقت كتابة الدليل: 15 ناجحاً، 1 فاشل.** الفشل معروف ومحدد: اختبار «إنشاء تذكرة دعم» يتوقع كائناً دون حقل `contactEmail` بينما أضاف التحقق الفعلي هذا الحقل للقيمة المُطَبَّعة — أي تحديث توقّع الاختبار، بينما منطق التحقق نفسه سليم. يُوثَّق هنا بأمانة حتى يُصلح، وهو بند مرحلة أولى في `04-roadmap.md`.

## 13. حدود تقنية معروفة ودين تقني

1. **جلسات محادثة المساعد في الذاكرة:** مخزن `Map` داخل العملية (حتى 100 جلسة، انتهاء 30 دقيقة) — مناسب للحالي لكن الكود نفسه يُفضّل Redis عند التوسع متعدد العمليات.
2. **نهاية مهملة:** `POST /play-study/find-edge-robot` باقية للتوافق وترد برسالة إيقاف؛ حقول روبوت قديمة في نموذج PlayStudy محفوظة للبيانات السابقة.
3. **حقول تاريخية:** `contentPoints` في User بقي للتوافق مع سجلات قديمة، بينما المحفظة هي مصدر الشراء الحالي؛ وحقول جمهور الجامعة القديمة في الكورس لم تعد مستخدمة لصالح `audienceType`.
4. **الصور المحلية المؤقتة:** ملفات PDF المرجعية تمر عبر مجلد مؤقت قبل فهرستها، ورفع الكويز ومعالجة PDF تعتمد على `pdf-parse` مع Polyfills خاصة ببيئة Vercel.
5. **لا بوابة دفع مباشرة ولا تطبيق جوال ولا حساب ولي أمر** في النسخة الحالية (انظر `04-roadmap.md`).

## 14. سكريبتات تشغيل مفيدة

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` / `npm start` | تشغيل الخادم محلياً/إنتاجياً |
| `npm test` | اختبارات الوحدة الستة عشر المذكورة أعلاه |
| `npm run build:assets` | تجميع CSS/JS الواجهة إلى `dist` |
| `npm run create-admin` | إنشاء حساب الأدمن من متغيرات `ADMIN_*` |
| `scripts/admin/create-teacher-accounts.js` | إنشاء حسابات مدرسين تشغيلياً |
| `scripts/data/seed-10-teachers.js` | بيانات بذرية لمدرسين (تطوير) |
| `scripts/docs/build-exports.py` | إعادة توليد نسخ Word/PDF من هذا التوثيق |
