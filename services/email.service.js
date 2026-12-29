const nodemailer = require('nodemailer');

const RESEND_EMAILS_URL = 'https://api.resend.com/emails';

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

function getPublicAppUrl() {
    try {
        return new URL(process.env.PUBLIC_APP_URL).origin;
    } catch (_) {
        return '';
    }
}

function getEmailProvider() {
    const smtpUser = String(process.env.EMAIL_SMTP_USER || '').trim();
    const smtpPass = String(process.env.EMAIL_SMTP_PASS || '').trim();

    if (smtpUser && smtpPass) {
        const port = Number(process.env.EMAIL_SMTP_PORT) || 465;
        const secureSetting = String(process.env.EMAIL_SMTP_SECURE || '').toLowerCase();
        return {
            type: 'smtp',
            host: process.env.EMAIL_SMTP_HOST || 'smtp.gmail.com',
            port,
            secure: secureSetting ? secureSetting === 'true' : port === 465,
            user: smtpUser,
            pass: smtpPass.replace(/\s+/g, ''),
            from: process.env.EMAIL_FROM || `EDGE Academy <${smtpUser}>`
        };
    }

    if (process.env.RESEND_API_KEY && process.env.EMAIL_FROM) {
        return { type: 'resend', apiKey: process.env.RESEND_API_KEY, from: process.env.EMAIL_FROM };
    }

    return null;
}

async function deliverEmail({ to, subject, text, html, replyTo, logContext = 'Platform' }) {
    const recipient = String(to || '').trim().toLowerCase();
    if (!recipient) return { sent: false, reason: 'missing_email' };

    const provider = getEmailProvider();
    if (!provider) return { sent: false, reason: 'not_configured' };

    try {
        if (provider.type === 'smtp') {
            const transporter = nodemailer.createTransport({
                host: provider.host,
                port: provider.port,
                secure: provider.secure,
                auth: { user: provider.user, pass: provider.pass },
                connectionTimeout: 10000,
                greetingTimeout: 10000,
                socketTimeout: 15000
            });

            await transporter.sendMail({
                from: provider.from,
                to: recipient,
                ...(replyTo ? { replyTo } : {}),
                subject,
                text,
                html
            });
            return { sent: true };
        }

        const response = await fetch(RESEND_EMAILS_URL, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${provider.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                from: provider.from,
                to: [recipient],
                ...(replyTo ? { reply_to: replyTo } : {}),
                subject,
                text,
                html
            }),
            signal: AbortSignal.timeout(10000)
        });

        if (!response.ok) {
            return { sent: false, reason: 'provider_rejected', providerStatus: response.status };
        }
        return { sent: true };
    } catch (error) {
        console.warn(`${logContext} email delivery failed:`, error.code || error.name || 'EmailServiceError');
        return { sent: false, reason: 'provider_unavailable' };
    }
}

async function sendTeacherCredentialsEmail({ to, teacherName, teacherAccount, assistantAccount }) {
    const recipient = String(to || '').trim().toLowerCase();
    if (!recipient) return { sent: false, reason: 'missing_email' };
    const safeName = escapeHtml(teacherName || 'شريك EDGE Academy');
    const appUrl = getPublicAppUrl();
    const loginLink = appUrl ? `${appUrl}/login` : '';
    const loginLinkHtml = loginLink
        ? `<p><a href="${escapeHtml(loginLink)}" style="color:#1267d6">تسجيل الدخول إلى المنصة</a></p>`
        : '';
    const loginLinkText = loginLink ? `\nرابط الدخول: ${loginLink}` : '';
    const subject = 'بيانات حساباتك في EDGE Academy';
    const text = [
        `مرحباً ${teacherName || 'شريك EDGE Academy'}،`,
        'تم قبول طلب انضمامك إلى EDGE Academy وإنشاء حساب المدرس وحساب المساعد.',
        '',
        'تسجيل الدخول في المنصة حالياً يكون برقم الهاتف وكلمة المرور:',
        '',
        'حساب المدرس — لوحة التحكم',
        `رقم الدخول: ${teacherAccount.phone}`,
        `كلمة المرور: ${teacherAccount.password}`,
        '',
        'حساب المساعد — الحضور والمهام المساعدة',
        `رقم الدخول: ${assistantAccount.phone}`,
        `كلمة المرور: ${assistantAccount.password}`,
        loginLinkText,
        '',
        'احتفظ بالرسالة في مكان آمن ولا تشارك كلمات المرور. يُنصح بتغييرها بعد أول تسجيل دخول.'
    ].filter(Boolean).join('\n');

    const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body style="margin:0;background:#f1f5fb;color:#17253f;font-family:Arial,Tahoma,sans-serif;direction:rtl">
  <div style="max-width:620px;margin:32px auto;padding:28px;background:#fff;border:1px solid #dce6f5;border-radius:18px">
    <div style="color:#1267d6;font-size:13px;font-weight:bold;letter-spacing:1px">EDGE ACADEMY</div>
    <h1 style="font-size:23px;margin:18px 0 8px">أهلاً ${safeName}</h1>
    <p style="line-height:1.9;margin:0 0 18px">تم قبول طلب انضمامك وإنشاء حساب المدرس وحساب المساعد.</p>
    <p style="line-height:1.8;color:#52627b">تسجيل الدخول في المنصة حالياً يكون برقم الهاتف وكلمة المرور.</p>
    <div style="padding:16px;margin:14px 0;background:#f5f8ff;border:1px solid #dce6f5;border-radius:12px">
      <h2 style="font-size:17px;margin:0 0 12px;color:#1267d6">حساب المدرس — لوحة التحكم</h2>
      <div style="line-height:2">رقم الدخول: <b dir="ltr">${escapeHtml(teacherAccount.phone)}</b><br>كلمة المرور: <b dir="ltr">${escapeHtml(teacherAccount.password)}</b></div>
    </div>
    <div style="padding:16px;margin:14px 0;background:#f3fbf8;border:1px solid #cfeee2;border-radius:12px">
      <h2 style="font-size:17px;margin:0 0 12px;color:#07845f">حساب المساعد — الحضور والمهام المساعدة</h2>
      <div style="line-height:2">رقم الدخول: <b dir="ltr">${escapeHtml(assistantAccount.phone)}</b><br>كلمة المرور: <b dir="ltr">${escapeHtml(assistantAccount.password)}</b></div>
    </div>
    ${loginLinkHtml}
    <p style="margin-top:22px;padding-top:16px;border-top:1px solid #e5eaf2;color:#52627b;line-height:1.8;font-size:13px">احتفظ بالرسالة في مكان آمن ولا تشارك كلمات المرور. يُنصح بتغييرها بعد أول تسجيل دخول.</p>
  </div>
</body>
</html>`;

    return deliverEmail({ to: recipient, subject, text, html, logContext: 'Teacher credentials' });
}

async function sendTeacherApplicationNotificationEmail({ to, application }) {
    const recipient = String(to || process.env.TEACHER_APPLICATION_NOTIFY_EMAIL || 'mzeyad4091@gmail.com').trim();
    if (!recipient) return { sent: false, reason: 'missing_email' };

    const applicationId = String(application?._id || '').trim();
    const appUrl = getPublicAppUrl() || 'https://edgeacademy-blush.vercel.app';
    const reviewUrl = `${appUrl}/admin?section=teacher-applications${applicationId ? `&id=${encodeURIComponent(applicationId)}` : ''}`;
    const applicantTypes = {
        teacher: 'مدرس مدرسي',
        professor: 'محاضر جامعي',
        company: 'شركة أو أكاديمية تدريبية'
    };
    const typeLabel = applicantTypes[application?.applicantType] || applicantTypes.teacher;
    const grades = Array.isArray(application?.grades) ? application.grades.filter(Boolean).join('، ') : '';
    const rows = [
        ['الاسم', application?.fullName],
        ['صفة الانضمام', typeLabel],
        ['المادة / التخصص', application?.subject],
        ['الجامعة / الشركة', application?.organization],
        ['الصفوف أو المستويات', grades],
        ['البريد الإلكتروني', application?.email],
        ['رقم الهاتف', application?.phone],
        ['رقم واتساب', application?.whatsapp],
        ['المسمى الوظيفي', application?.title],
        ['الموقع الإلكتروني', application?.website]
    ].filter(([, value]) => String(value || '').trim());

    const text = [
        'وصل طلب انضمام جديد إلى EDGE Academy.',
        '',
        ...rows.map(([label, value]) => `${label}: ${value}`),
        '',
        `لمراجعة الطلب واتخاذ قرار القبول أو الرفض: ${reviewUrl}`
    ].join('\n');
    const tableRows = rows.map(([label, value]) => `
        <tr>
            <th style="width:36%;padding:10px 12px;text-align:right;color:#60708b;font-weight:600;border-bottom:1px solid #e8eef7">${escapeHtml(label)}</th>
            <td style="padding:10px 12px;text-align:right;color:#17253f;font-weight:700;border-bottom:1px solid #e8eef7;overflow-wrap:anywhere">${escapeHtml(value)}</td>
        </tr>`).join('');
    const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:20px;background:#f1f5fb;color:#17253f;font-family:Arial,Tahoma,sans-serif;direction:rtl">
  <main style="max-width:640px;margin:12px auto;padding:26px;background:#fff;border:1px solid #dce6f5;border-radius:18px">
    <div style="color:#1267d6;font-size:13px;font-weight:bold;letter-spacing:1px">EDGE ACADEMY</div>
    <h1 style="font-size:23px;margin:16px 0 8px">طلب انضمام جديد</h1>
    <p style="margin:0 0 18px;color:#52627b;line-height:1.8">تقدّم شخص للانضمام إلى المنصة. راجع البيانات واختر قبول الطلب أو رفضه من لوحة الإدارة.</p>
    <table role="presentation" style="width:100%;border-collapse:collapse;background:#fbfcff;border:1px solid #e8eef7;border-radius:12px">${tableRows}</table>
    <p style="margin:24px 0 0;text-align:center"><a href="${escapeHtml(reviewUrl)}" style="display:inline-block;padding:12px 22px;border-radius:10px;background:#1a6bdb;color:#fff;text-decoration:none;font-weight:bold">مراجعة طلب الانضمام</a></p>
    <p style="margin:18px 0 0;color:#71809a;font-size:12px;line-height:1.7">إذا لم تكن مسجلاً في لوحة الإدارة، سجّل دخولك أولاً ثم افتح طلبات الانضمام.</p>
  </main>
</body>
</html>`;

    return deliverEmail({
        to: recipient,
        replyTo: application?.email,
        subject: `طلب انضمام جديد: ${application?.fullName || 'متقدم جديد'}`,
        text,
        html,
        logContext: 'Teacher application notification'
    });
}

async function sendSupportReplyEmail({ to, studentName, ticketSubject, replyMessage, ticketId }) {
    const recipient = String(to || '').trim().toLowerCase();
    if (!recipient) return { sent: false, reason: 'missing_email' };
    const appUrl = getPublicAppUrl();
    const ticketUrl = appUrl ? `${appUrl}/support${ticketId ? `?ticketId=${encodeURIComponent(ticketId)}` : ''}` : '';
    const safeName = escapeHtml(studentName || 'طالبنا العزيز');
    const safeSubject = escapeHtml(ticketSubject || 'تذكرة الدعم الفني');
    const safeReply = escapeHtml(replyMessage || '').replace(/\n/g, '<br>');
    const subject = `تم الرد على تذكرتك في الدعم الفني: ${ticketSubject || 'EDGE Academy'}`;
    const text = [
        `مرحباً ${studentName || 'طالبنا العزيز'}،`,
        `بدأ فريق الدعم الفني في EDGE Academy الرد على تذكرتك: "${ticketSubject || ''}"`,
        '',
        'الرد:',
        replyMessage || '',
        ticketUrl ? `\nافتح المحادثة المباشرة لمتابعة الردود: ${ticketUrl}` : ''
    ].filter(Boolean).join('\n');

    const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:20px;background:#f1f5fb;color:#17253f;font-family:Arial,Tahoma,sans-serif;direction:rtl">
  <main style="max-width:620px;margin:12px auto;padding:26px;background:#fff;border:1px solid #dce6f5;border-radius:18px">
    <div style="color:#1267d6;font-size:13px;font-weight:bold;letter-spacing:1px">EDGE ACADEMY · الدعم الفني</div>
    <h1 style="font-size:21px;margin:16px 0 8px">مرحباً ${safeName}</h1>
    <p style="margin:0 0 14px;color:#52627b;line-height:1.8">تم الرد على تذكرتك: <strong>${safeSubject}</strong>. يمكنك الدخول الآن لمتابعة المحادثة المباشرة مع الدعم.</p>
    <div style="padding:16px;margin:14px 0;background:#f5f8ff;border:1px solid #dce6f5;border-right:4px solid #1a6bdb;border-radius:12px;line-height:1.85;color:#17253f">${safeReply}</div>
    ${ticketUrl ? `<p style="margin:22px 0 0;text-align:center"><a href="${escapeHtml(ticketUrl)}" style="display:inline-block;padding:12px 22px;border-radius:10px;background:#1a6bdb;color:#fff;text-decoration:none;font-weight:bold">فتح المحادثة المباشرة</a></p>` : ''}
  </main>
</body>
</html>`;

    return deliverEmail({
        to: recipient,
        subject,
        text,
        html,
        logContext: 'Support reply notification'
    });
}

async function sendPasswordResetCodeEmail({ to, studentName, code, expiresMinutes = 15 }) {
    const recipient = String(to || '').trim().toLowerCase();
    if (!recipient) return { sent: false, reason: 'missing_email' };
    const safeName = escapeHtml(studentName || 'طالبنا العزيز');
    const safeCode = escapeHtml(code);
    const subject = 'كود إعادة تعيين كلمة المرور — EDGE Academy';
    const text = [
        `مرحباً ${studentName || 'طالبنا العزيز'}،`,
        'تلقينا طلباً لإعادة تعيين كلمة المرور الخاصة بحسابك على منصة EDGE Academy.',
        '',
        `كود التحقق: ${code}`,
        '',
        `الكود صالح لمدة ${expiresMinutes} دقيقة فقط ولا يُستخدم أكثر من مرة.`,
        'إذا لم تطلب إعادة تعيين كلمة المرور يمكنك تجاهل هذه الرسالة.'
    ].join('\n');

    const html = `<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:20px;background:#f1f5fb;color:#17253f;font-family:Arial,Tahoma,sans-serif;direction:rtl">
  <main style="max-width:560px;margin:12px auto;padding:28px;background:#fff;border:1px solid #dce6f5;border-radius:18px;text-align:right">
    <div style="color:#1a6bdb;font-size:13px;font-weight:bold;letter-spacing:1px">EDGE ACADEMY</div>
    <h1 style="font-size:22px;margin:16px 0 8px">إعادة تعيين كلمة المرور</h1>
    <p style="margin:0 0 16px;color:#52627b;line-height:1.8">مرحباً ${safeName}، استخدم الكود التالي لتأكيد هويتك وتعيين كلمة مرور جديدة:</p>
    <div style="margin:18px 0;padding:18px;background:#f3f7ff;border:1.5px dashed #1a6bdb;border-radius:14px;text-align:center">
      <div dir="ltr" style="font-size:28px;font-weight:900;letter-spacing:6px;color:#103c79;font-family:monospace">${safeCode}</div>
    </div>
    <p style="margin:0;color:#64748b;font-size:13px;line-height:1.8">الكود صالح لمدة <strong>${expiresMinutes} دقيقة</strong> فقط. إذا لم تطلب هذا الإجراء، تجاهل هذه الرسالة وسيبقى حسابك آمناً.</p>
  </main>
</body>
</html>`;

    return deliverEmail({
        to: recipient,
        subject,
        text,
        html,
        logContext: 'Password reset code'
    });
}

module.exports = {
    sendTeacherCredentialsEmail,
    sendTeacherApplicationNotificationEmail,
    sendSupportReplyEmail,
    sendPasswordResetCodeEmail
};
