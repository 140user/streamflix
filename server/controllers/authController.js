const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { logEvent } = require('../services/nosqlLogger');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getCookieOptions = () => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
});

// Inscription d'un nouvel utilisateur
exports.register = async (req, res) => {
    try {
        const rawUsername = typeof req.body.username === 'string' ? req.body.username.trim() : '';
        const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (rawUsername.length < 2 || rawUsername.length > 50 || !EMAIL_REGEX.test(rawEmail) || password.length < 6) {
            return res.status(400).json({
                message: 'Veuillez fournir un pseudo (2 à 50 car.), un email valide et un mot de passe (6 caractères min).'
            });
        }

        // Vérifier si l'email ou le pseudo existe déjà (requête préparée)
        const [existing] = await pool.query(
            'SELECT id FROM users WHERE email = ? OR username = ?',
            [rawEmail, rawUsername]
        );

        if (existing.length > 0) {
            return res.status(409).json({ message: 'Cet email ou pseudo est déjà utilisé.' });
        }

        // Hachage sécurisé du mot de passe (coût 10)
        const passwordHash = await bcrypt.hash(password, 10);

        const [result] = await pool.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [rawUsername, rawEmail, passwordHash, 'user']
        );

        await logEvent('USER_REGISTERED', { userId: result.insertId, username: rawUsername });

        res.status(201).json({
            message: 'Compte créé avec succès !',
            userId: result.insertId
        });
    } catch (error) {
        console.error('Erreur register:', error);
        res.status(500).json({ message: 'Erreur serveur lors de l’inscription.' });
    }
};

// Connexion et envoi du JWT dans un cookie HttpOnly
exports.login = async (req, res) => {
    try {
        const rawEmail = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const password = typeof req.body.password === 'string' ? req.body.password : '';

        if (!rawEmail || !password) {
            return res.status(400).json({ message: 'Email et mot de passe requis.' });
        }

        const [users] = await pool.query(
            'SELECT id, username, email, password_hash, role FROM users WHERE email = ?',
            [rawEmail]
        );

        if (users.length === 0) {
            return res.status(401).json({ message: 'Identifiants incorrects.' });
        }

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            return res.status(401).json({ message: 'Identifiants incorrects.' });
        }

        // Génération du token JWT
        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Stockage du token en cookie HttpOnly (inaccessible au JavaScript client -> protection XSS)
        res.cookie('token', token, {
            ...getCookieOptions(),
            maxAge: 24 * 60 * 60 * 1000 // 24 heures
        });

        await logEvent('USER_LOGIN', { userId: user.id, username: user.username, role: user.role });

        res.json({
            message: 'Connexion réussie',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Erreur login:', error);
        res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
    }
};

// Déconnexion
exports.logout = (req, res) => {
    res.clearCookie('token', getCookieOptions());
    res.json({ message: 'Déconnexion réussie.' });
};

// Récupérer le profil de l'utilisateur connecté
exports.getMe = async (req, res) => {
    try {
        const [users] = await pool.query(
            'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: 'Utilisateur introuvable.' });
        }

        res.json({ user: users[0] });
    } catch (error) {
        console.error('Erreur getMe:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};
