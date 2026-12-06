# تقرير النشر والتشغيل

**الحالة:** مراجعة ملفات المشروع فقط؛ لا دخول إلى Vercel/Atlas، ولا تغيير إعدادات أو نشر.

## المرصود

- Vercel Node function مبنية من `server.js` وكل المسارات تُعاد إليه عبر `vercel.json`.
- أوامر التشغيل والبناء: `npm start`, `npm run dev`, `npm run build:assets`, `npm run create-admin`; وأوامر sync عبر ملفات Windows.
- MongoDB URI، JWT، Cloudinary، البريد، Gemini، Chroma وUPLOAD_DIR إعدادات بيئة موثقة بالأسماء في `.env.example`.
- `.env` موجود محلياً وغير متعقب؛ القيم لم تُقرأ. `git ls-files .env*` يعرض `.env.example` فقط.
- إعدادات DB تضع مهل 10s لاختيار/فتح الاتصال ومخزن pool صغير لكل عملية.
- توجد آلية logs على console، ولا يظهر ضمن المستودع تكامل واضح مع APM/error tracking أو runbook لاستعادة النسخة الاحتياطية.
- RAG يستخدم تخزين PDF مؤقتاً محلياً؛ في Vercel يجب التأكد أن `UPLOAD_DIR` يشير إلى مساحة `/tmp`، لا إلى مساحة المشروع للقراءة فقط.

## المخاطر المفتوحة

1. لا يوجد وصف/ملف بيئة staging أو دليل قاعدة اختبار منفصلة.
2. النسخ الاحتياطية والاستعادة وRPO/RTO غير موثقة بالمستودع.
3. لا توجد health/readiness probe واضحة لقياس جاهزية DB وخدمات AI/البريد.
4. الاستثناء غير المعالج قد يعيد رسالة DB داخل API. راجع SEC-05.
5. سعة اتصالات Atlas الكلية غير قابلة للاستنتاج من maxPoolSize لكل instance وحده؛ قارن إعدادات التزامن وخطة Atlas مع عدد النسخ الدافئة.
6. لم يُتحقق من قيم متغيرات الإنتاج، نطاقات CORS، `NODE_ENV`, `TRUST_PROXY`, limits/timeouts، أو Vercel build logs.

## متطلبات ما قبل الإطلاق

بيئة staging منفصلة، فحص متغيرات البيئة دون طباعة قيمها، تنبيه لأخطاء 5xx/DB/حد الاتصالات، اختبار backup restore، توثيق rollback، تأكيد `/tmp` لرفع RAG، وإصلاح نتائج الأمن العالية أولاً. لا تُجرَ تجربة اتصال على production خلال التدقيق.
