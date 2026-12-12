/**
 * Middleware anti-force brute léger en mémoire (sans dépendance externe).
 * Limite le nombre de tentatives d'authentification par adresse IP.
 */
const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 20;

function authRateLimiter(req, res, next) {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const now = Date.now();
    const record = attempts.get(ip);

    if (!record || now - record.startTime > WINDOW_MS) {
        attempts.set(ip, { count: 1, startTime: now });
        return next();
    }

    if (record.count >= MAX_ATTEMPTS) {
        return res.status(429).json({
            message: 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.'
        });
    }

    record.count += 1;
    next();
}

module.exports = { authRateLimiter };
