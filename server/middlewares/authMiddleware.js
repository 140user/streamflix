const jwt = require('jsonwebtoken');

/**
 * Vérifie la présence et la validité du token JWT dans les cookies HttpOnly.
 */
const verifyToken = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Accès refusé. Veuillez vous connecter.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Contient { id, role }
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Session invalide ou expirée.' });
    }
};

/**
 * Vérifie que l'utilisateur connecté possède le rôle administrateur.
 */
const isAdmin = (req, res, next) => {
    if (!req.user || req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Accès interdit. Droits administrateur requis.' });
    }
    next();
};

module.exports = { verifyToken, isAdmin };
