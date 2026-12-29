// ─── Polyfills for Vercel Serverless (pdf-parse requires browser APIs) ──────
if (typeof globalThis.DOMMatrix === 'undefined') {
    globalThis.DOMMatrix = class DOMMatrix {
        constructor() { this.a=1;this.b=0;this.c=0;this.d=1;this.e=0;this.f=0; }
        static fromMatrix() { return new DOMMatrix(); }
        static fromFloat32Array() { return new DOMMatrix(); }
        static fromFloat64Array() { return new DOMMatrix(); }
        multiply() { return new DOMMatrix(); }
        translate() { return new DOMMatrix(); }
        scale() { return new DOMMatrix(); }
        rotate() { return new DOMMatrix(); }
        inverse() { return new DOMMatrix(); }
        transformPoint(p) { return p || { x:0, y:0 }; }
    };
}
if (typeof globalThis.ImageData === 'undefined') {
    globalThis.ImageData = class ImageData {
        constructor(w, h) { this.width=w; this.height=h; this.data=new Uint8ClampedArray(w*h*4); }
    };
}
if (typeof globalThis.Path2D === 'undefined') {
    globalThis.Path2D = class Path2D {
        constructor() {}
        moveTo() {} lineTo() {} closePath() {} arc() {} rect() {}
        addPath() {} bezierCurveTo() {} quadraticCurveTo() {}
    };
}
// ─────────────────────────────────────────────────────────────────────────────

require('dotenv').config();
const express = require('express');
const compression = require('compression');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const sanitize = require('./middleware/sanitize');
const path = require('path');
const fs = require('fs');

// Database Connection
const connectDB = require('./config/db');

// Express App
const app = express();
const port = process.env.PORT || 3000;

function lazyRouter(loadRouter) {
    let router = null;
    return (req, res, next) => {
        try {
            if (!router) router = loadRouter();
            return router(req, res, next);
        } catch (err) {
            return next(err);
        }
    };
}

// Vercel terminates TLS and forwards the real client address in
// X-Forwarded-For. Without this, every visitor shares the proxy IP and the
// login limiter locks the whole platform out after ten attempts.
const trustProxyEnv = process.env.TRUST_PROXY;
if (trustProxyEnv) {
    app.set('trust proxy', /^\d+$/.test(trustProxyEnv) ? Number(trustProxyEnv) : trustProxyEnv);
} else if (process.env.VERCEL) {
    app.set('trust proxy', 1);
}

// Middlewares
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression()); // Gzip compression
const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map(value => value.trim()).filter(Boolean);
app.use(cors((req, callback) => {
    const origin = req.get('origin');
    // The site and API are served by the same Vercel deployment. Always
    // allow that exact origin so a stale/missing CORS_ORIGIN variable cannot
    // block login, while external origins still require an explicit allowlist.
    const forwardedProtocol = (req.get('x-forwarded-proto') || req.protocol).split(',')[0].trim();
    const requestOrigin = `${forwardedProtocol}://${req.get('host')}`;
    const isAllowed = !origin
        || origin === requestOrigin
        || allowedOrigins.includes(origin)
        || (!allowedOrigins.length && process.env.NODE_ENV !== 'production');
    callback(null, { origin: isAllowed, credentials: true });
}));
app.use(cookieParser());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(sanitize);
app.use('/api', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 500,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.method === 'OPTIONS'
}));
app.use('/api/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, skipSuccessfulRequests: true, message: { success: false, message: 'محاولات دخول كثيرة، حاول لاحقاً' } }));
app.use('/api/register', rateLimit({ windowMs: 60 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false, message: { success: false, message: 'محاولات تسجيل كثيرة، حاول لاحقاً' } }));

// Static uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
    maxAge: '7d',
    etag: true
}));
try {
    const tmpUploads = path.join('/tmp', 'uploads');
    if (fs.existsSync(tmpUploads)) {
        app.use('/uploads', express.static(tmpUploads, { maxAge: '7d', etag: true }));
    }
} catch (e) {}

// The chat assistant can enrich replies with catalogue data when Atlas is
// available, but remains reachable with a safe fallback if it is not.
// ============================================================
// CLEAN URLs: Redirect *.html, *.php, /index to clean extensionless URLs
// e.g. /courses.html -> /courses, /admin.html -> /admin, /index.html -> /
// ============================================================
app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();

    // 1. If path is /index, /index.html, /index.php -> 301 redirect to /
    if (req.path === '/index' || req.path === '/index.html' || req.path === '/index.php') {
        const queryIdx = req.url.indexOf('?');
        const query = queryIdx !== -1 ? req.url.slice(queryIdx) : '';
        return res.redirect(301, '/' + query);
    }

    // 2. If path ends with .html or .php -> 301 redirect to clean path
    if (req.path.endsWith('.html') || req.path.endsWith('.php')) {
        const cleanPath = req.path.replace(/\.(html|php)$/i, '');
        const queryIdx = req.url.indexOf('?');
        const query = queryIdx !== -1 ? req.url.slice(queryIdx) : '';
        return res.redirect(301, cleanPath + query);
    }

    // 3. Remove trailing slashes (except root /)
    if (req.path.length > 1 && req.path.endsWith('/')) {
        const cleanPath = req.path.slice(0, -1);
        const queryIdx = req.url.indexOf('?');
        const query = queryIdx !== -1 ? req.url.slice(queryIdx) : '';
        return res.redirect(301, cleanPath + query);
    }

    next();
});

// Keep existing browser URLs stable while grouping public assets on disk.
const privatePaths = /^\/(?:controllers|models|routes|middleware|config|services|utils|validators|prompts|tests|docs|templates|node_modules|scratch|scripts|public|\.git|\.impeccable)(?:\/|$)|^\/(?:server\.js|package(?:-lock)?\.json|\.env[^/]*|\.vercelignore|\.assetsignore|\.gitignore|vercel\.json|README\.md|push\.bat|auto-sync\.ps1|start-auto-sync\.bat|security-reports\.json)$|\.(?:bat|ps1|cmd)$/i;
app.use((req, res, next) => {
    if (privatePaths.test(req.path)) return res.status(404).end();
    next();
});

const publicAssetDirectories = ['css', 'js', 'images'];
const publicAssetOptions = {
    dotfiles: 'deny',
    maxAge: '1d',
    etag: true,
    lastModified: true,
    index: false,
    redirect: false,
    // Application code must update immediately after a deployment.  Images
    // can remain cached, but stale JavaScript can keep an old broken page
    // alive in the user's browser for a full day.
    setHeaders: (res, filePath) => {
        const reqUrl = res.req?.originalUrl || '';
        const hasVersionParam = /[?&]v=/.test(reqUrl);
        if (/\.html?$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'no-store');
        } else if (hasVersionParam && /\.(js|css|svg|png|jpe?g|webp|ico|woff2?|ttf|otf)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=2592000, immutable');
        } else if (/\.(woff2?|ttf|otf)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
        } else if (/\.(js|css|svg)$/i.test(filePath)) {
            // Revalidate instead of disabling caching entirely; unchanged
            // assets then return a cheap 304 instead of a full download.
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
        }
    }
};
const imagesDir = path.join(__dirname, 'public', 'assets', 'images');
function serveWebpIfSupported(req, res, next) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    const accept = req.headers.accept || '';
    if (!accept.includes('image/webp')) return next();
    const qIdx = req.url.indexOf('?');
    const urlPath = qIdx === -1 ? req.url : req.url.slice(0, qIdx);
    if (!/\.(png|jpe?g)$/i.test(urlPath)) return next();
    const relPath = urlPath.replace(/^\/+/, '');
    const webpRel = relPath.replace(/\.(png|jpe?g)$/i, '.webp');
    const resolved = path.resolve(imagesDir, webpRel);
    if (!resolved.startsWith(imagesDir + path.sep)) return next();
    if (fs.existsSync(resolved)) {
        res.vary('Accept');
        req.url = '/' + webpRel + (qIdx === -1 ? '' : req.url.slice(qIdx));
    }
    return next();
}

['css', 'js'].forEach(directory => {
    const distDir = path.join(__dirname, 'public', 'assets', 'dist', directory);
    if (fs.existsSync(distDir)) {
        app.use(express.static(distDir, publicAssetOptions));
        // Also serve under /css and /js for pages referencing root-relative paths
        // (e.g. /js/admin/core.js, /js/teacher-dashboard/dashboard.js).
        app.use(`/${directory}`, express.static(distDir, publicAssetOptions));
    }
});
app.use(serveWebpIfSupported);
publicAssetDirectories.forEach(directory => {
    const assetDir = path.join(__dirname, 'public', 'assets', directory);
    app.use(express.static(assetDir, publicAssetOptions));
    if (directory === 'css' || directory === 'js') {
        app.use(`/${directory}`, express.static(assetDir, publicAssetOptions));
    }
});
app.use('/imges', serveWebpIfSupported, express.static(imagesDir, publicAssetOptions));
app.use('/fonts', express.static(path.join(__dirname, 'public', 'assets', 'fonts'), publicAssetOptions));

const crypto = require('crypto');
const APP_VERSION = (() => {
    if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA;
    const hash = crypto.createHash('sha1');
    for (const rel of ['public/assets/dist/js/script.js', 'public/assets/dist/css/style.css', 'public/pages/home/index.html', 'package.json']) {
        try { hash.update(fs.readFileSync(path.join(__dirname, rel))); } catch (_) {}
    }
    return hash.digest('hex').slice(0, 12);
})();
app.get('/api/app-version', (_req, res) => {
    res.set('Cache-Control', 'no-store');
    res.json({ version: APP_VERSION });
});

// Let the assistant answer with its fallback when Atlas is unavailable, while
// still making a single on-demand connection attempt for live catalogue data.
app.use('/api/chat', async (req, res, next) => {
    try {
        await connectDB();
    } catch (err) {
        console.error('❌ تعذر الاتصال بقاعدة البيانات لمساعد المنصة:', err.message);
    }
    next();
}, lazyRouter(() => require('./features/assistant/routes/chat.routes')));

// Database Connection Middleware for API routes: ensures DB is connected before any query runs
app.use('/api', async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        console.error('❌ خطأ في الاتصال بقاعدة البيانات قبل تنفيذ الطلب:', err.message);
        return res.status(503).json({
            success: false,
            message: 'تعذر الاتصال بقاعدة البيانات. حاول مرة أخرى لاحقاً.'
        });
    }
});

// Static files and HTML pages never open a MongoDB pool in a serverless instance.
app.use('/api/admin/rag', lazyRouter(() => require('./features/assistant/routes/rag.routes')));
app.use('/api/admin/chat-knowledge', lazyRouter(() => require('./features/assistant/routes/chatKnowledge.routes')));
app.use('/api/site-appearance', lazyRouter(() => require('./features/catalogue/routes/siteAppearance.routes')));

// Route Definitions
app.use('/api', lazyRouter(() => require('./routes/auth.routes')));
app.use('/api/users', lazyRouter(() => require('./routes/user.routes')));
app.use('/api/wallet', lazyRouter(() => require('./features/wallet/routes/wallet.routes')));
app.use('/api/videos', lazyRouter(() => require('./features/courses/routes/video.routes')));
app.use('/api/codes', lazyRouter(() => require('./routes/code.routes')));
app.use('/api/teachers', lazyRouter(() => require('./features/teachers/routes/teacher.routes')));
app.use('/api/security', lazyRouter(() => require('./routes/security.routes')));
app.use('/api/exams', lazyRouter(() => require('./features/exams/routes/exam.routes')));
app.use('/api/banners', lazyRouter(() => require('./features/catalogue/routes/banner.routes')));
app.use('/api/courses', lazyRouter(() => require('./features/courses/routes/course.routes')));
app.use('/api/video-questions', lazyRouter(() => require('./features/courses/routes/videoQuestion.routes')));
app.use('/api/attendance', lazyRouter(() => require('./features/teachers/routes/attendance.routes')));
app.use('/api/teacher-applications', lazyRouter(() => require('./features/teachers/routes/teacherApplication.routes')));
app.use('/api/play-study', lazyRouter(() => require('./features/play-study/routes/playStudy.routes')));
app.use('/api/support', lazyRouter(() => require('./features/support/routes/support.routes')));

// Smart Page Router: Supports Clean URLs, .html, and legacy .php requests
const pagesDirectory = path.join(__dirname, 'public', 'pages');
const pageRegistry = require('./config/page-registry.json');
function resolvePageFile(name) {
    const relative = Object.prototype.hasOwnProperty.call(pageRegistry, name) && pageRegistry[name];
    return relative ? path.join(pagesDirectory, relative) : null;
}
app.use((req, res, next) => {
    // Skip API routes
    if (req.path.startsWith('/api')) {
        return next();
    }

    // Skip requests for static file extensions — already handled above
    const staticExts = /\.(css|js|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|eot|mp4|webm|pdf|json|map)$/i;
    if (staticExts.test(req.path)) {
        return next();
    }

    let reqPath = req.path;
    if (reqPath === '/' || reqPath === '') {
        res.setHeader('Cache-Control', 'no-cache');
        return res.sendFile(resolvePageFile('index'));
    }

    // Remove leading slash
    const cleanPath = reqPath.replace(/^\//, '');

    // 1. If path ends with .php, check corresponding .html file
    if (cleanPath.endsWith('.php')) {
        const fullHtmlPath = resolvePageFile(cleanPath.replace(/\.php$/, ''));
        if (fullHtmlPath && fs.existsSync(fullHtmlPath)) {
            res.setHeader('Cache-Control', 'no-cache');
            return res.sendFile(fullHtmlPath);
        }
    }

    // 2. If path is extensionless (e.g. /courses or /admin), check if .html exists
    const candidateHtml = resolvePageFile(cleanPath);
    if (candidateHtml && fs.existsSync(candidateHtml)) {
        res.setHeader('Cache-Control', 'no-cache');
        return res.sendFile(candidateHtml);
    }

    next();
});

// Fallback for 404 on frontend: send index.html or 404 json
const missingStaticExt = /\.(css|js|png|jpg|jpeg|gif|svg|ico|webp|woff|woff2|ttf|eot|mp4|webm|pdf|json|map)$/i;
app.use((req, res) => {
    if (req.path.startsWith('/api')) {
        return res.status(404).json({ success: false, message: 'المسار غير موجود' });
    }
    if (missingStaticExt.test(req.path)) {
        return res.status(404).type('text/plain').send('Not Found');
    }
    const indexPath = resolvePageFile('index');
    if (fs.existsSync(indexPath)) {
        return res.sendFile(indexPath);
    }
    res.status(404).send('الصفحة غير موجودة');
});

// Centralized Error Handler
const errorHandler = require('./middleware/error');
app.use(errorHandler);

// Local development server listener
if (!process.env.VERCEL) {
    const server = app.listen(port, () => {
        console.log(`🚀 خادم منصة EDGE Academy (Node.js) يعمل بنجاح على: http://localhost:${port}`);
    });
    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.warn(`⚠️ تنبيه: المنفذ ${port} قيد الاستخدام بالفعل من قبل نسخة سابقة من الخادم.`);
            console.log(`ℹ️ الخادم متاح وجاهز للاستخدام مباشرة على: http://localhost:${port}`);
        } else {
            console.error('❌ خطأ في تشغيل الخادم:', err.message);
        }
    });
}

module.exports = app;
