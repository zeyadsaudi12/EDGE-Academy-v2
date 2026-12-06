# تقرير الأداء وقابلية التوسع

**الحالة:** مؤشرات ساكنة فقط؛ لم تُجرَ قياسات browser/Lighthouse أو حمل، ولم تُتصل قاعدة البيانات.

## قياسات موثقة

- `public/assets/css/style.css`: قرابة 233KB، و`public/assets/js/script.js`: قرابة 236KB. النسخ تحت `dist` تقارب 160KB لكل منهما. الحجم بعد الضغط الفعلي لم يُقَس.
- استعلامات كتالوج المدرسين والكورسات والفيديوهات لا تظهر `limit` أو pagination (`controllers/teacher.controller.js:89-92`, `course.controller.js:85-105`, `video.controller.js:278-318`). مجموعات الفيديو/الكورس قد تُحمّل كاملة ثم تُفلتر في الذاكرة.
- `express.json` و`urlencoded` بسقف 50MB؛ رفع Cloudinary حتى 50MB وPDF RAG حتى 20MB.
- اتصال Mongoose مخزّن لكل عملية serverless مع pool أقصى 5؛ هذا يقلل sockets داخل النسخة الواحدة ولا يضع سقفاً إجمالياً عند تشغيل عدة نسخ بالتوازي.

## المخاطر والتوصيات

1. أضف pagination/filtering على قاعدة البيانات للقوائم، وحدود page size، وcount منفصل عند الحاجة. تجنب تحميل كل الكتالوج في الذاكرة.
2. قس TTFB/LCP/INP/CLS وحجم requests على staging. حجم ملف JS وحده لا يثبت أن التحميل بطيء؛ يلزم شبكة وموبايل حقيقي.
3. خفّض حد JSON/URL-encoded إلى حاجة API الفعلية، وحدد رفع الملفات لكل endpoint؛ حجم 50MB ليس مناسباً لجميع المسارات.
4. راقب Atlas connections مقابل serverless concurrency. استخدم connection reuse، قلل min pool (حالياً صفر)، وراجع max pool/limits حسب الخطة والاستدعاءات؛ لا ترفع pool لمجرد تسريع طلب واحد.
5. أضف مهلات متناسقة لخدمات DB/AI/Cloudinary مع إلغاء الطلب وتسجيل زمن الخدمة.
6. لا يمكن إجراء load/stress test قبل staging؛ اختبار الإنتاج ممنوع في هذا التدقيق.

**الخلاصة:** مخاطر توسع واضحة في قوائم غير محدودة واتصالات serverless، لكن لا توجد أرقام زمن حقيقية أو تقدير سعة مؤكّد.
