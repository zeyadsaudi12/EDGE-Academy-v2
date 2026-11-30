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

async function sendTeacherCredentialsEmail({ to, teacherName, teacherAccount, assistantAccount }) {
    const recipient = String(to || '').trim().toLowerCase();
    if (!recipient) return { sent: false, reason: 'missing_email' };
    const provider = getEmailProvider();
    if (!provider) {
        return { sent: false, reason: 'not_configured' };
    }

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
        console.warn('Teacher credentials email delivery failed:', error.code || error.name || 'EmailServiceError');
        return { sent: false, reason: 'provider_unavailable' };
    }
}

module.exports = { sendTeacherCredentialsEmail };
