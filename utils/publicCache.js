const CACHE_MAX_ENTRIES = 200;
const store = new Map();

function pruneExpired() {
    const now = Date.now();
    for (const [key, entry] of store.entries()) {
        if (entry.expiresAt <= now) store.delete(key);
    }
    while (store.size > CACHE_MAX_ENTRIES) {
        const oldestKey = store.keys().next().value;
        if (oldestKey === undefined) break;
        store.delete(oldestKey);
    }
}

function invalidateNamespace(namespace) {
    const prefix = `${namespace}:`;
    for (const key of store.keys()) {
        if (key.startsWith(prefix)) store.delete(key);
    }
}

function cachePublic(namespace, ttlMs = 60000, options = {}) {
    const { onlyAnonymous = false, browserMaxAge = 30 } = options;
    return (req, res, next) => {
        if (req.method !== 'GET') return next();
        if (onlyAnonymous && (req.user || req.headers.authorization || req.cookies?.token)) {
            return next();
        }

        const key = `${namespace}:${req.originalUrl}`;
        const cached = store.get(key);
        if (cached && cached.expiresAt > Date.now()) {
            res.set('X-Cache', 'HIT');
            if (browserMaxAge > 0) {
                res.set('Cache-Control', `public, max-age=${browserMaxAge}, stale-while-revalidate=${browserMaxAge * 4}`);
            }
            return res.status(cached.status).json(cached.body);
        }

        const originalJson = res.json.bind(res);
        res.json = (body) => {
            if (res.statusCode >= 200 && res.statusCode < 300) {
                pruneExpired();
                store.set(key, {
                    status: res.statusCode,
                    body,
                    expiresAt: Date.now() + ttlMs
                });
                res.set('X-Cache', 'MISS');
                if (browserMaxAge > 0) {
                    res.set('Cache-Control', `public, max-age=${browserMaxAge}, stale-while-revalidate=${browserMaxAge * 4}`);
                }
            }
            return originalJson(body);
        };
        return next();
    };
}

function invalidateOnMutate(namespace) {
    return (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD' && req.method !== 'OPTIONS') {
            res.on('finish', () => {
                if (res.statusCode >= 200 && res.statusCode < 400) {
                    invalidateNamespace(namespace);
                }
            });
        }
        return next();
    };
}

module.exports = {
    cachePublic,
    invalidateOnMutate,
    invalidateNamespace
};
