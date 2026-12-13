const pool = require('../config/db');
const { logEvent } = require('../services/nosqlLogger');

// Récupérer la liste des favoris de l'utilisateur connecté
exports.getFavorites = async (req, res) => {
    try {
        const [favorites] = await pool.query(
            `SELECT v.*, c.name AS category_name, c.slug AS category_slug, f.added_at
             FROM favorites f
             JOIN videos v ON f.video_id = v.id
             JOIN categories c ON v.category_id = c.id
             WHERE f.user_id = ?
             ORDER BY f.added_at DESC`,
            [req.user.id]
        );
        res.json({ favorites });
    } catch (error) {
        console.error('Erreur getFavorites:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// Ajouter une vidéo aux favoris
exports.addFavorite = async (req, res) => {
    try {
        const videoId = Number(req.params.videoId);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        const [exists] = await pool.query('SELECT id FROM videos WHERE id = ?', [videoId]);
        if (exists.length === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        await pool.query(
            'INSERT IGNORE INTO favorites (user_id, video_id) VALUES (?, ?)',
            [req.user.id, videoId]
        );
        res.status(201).json({ message: 'Ajouté à Ma Liste.' });
    } catch (error) {
        console.error('Erreur addFavorite:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// Retirer une vidéo des favoris
exports.removeFavorite = async (req, res) => {
    try {
        const videoId = Number(req.params.videoId);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        await pool.query(
            'DELETE FROM favorites WHERE user_id = ? AND video_id = ?',
            [req.user.id, videoId]
        );
        res.json({ message: 'Retiré de Ma Liste.' });
    } catch (error) {
        console.error('Erreur removeFavorite:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// Récupérer l'historique de visionnage (dédoublonné par vidéo, trié du plus récent au plus ancien)
exports.getHistory = async (req, res) => {
    try {
        const [history] = await pool.query(
            `SELECT v.*, c.name AS category_name, c.slug AS category_slug, MAX(h.watched_at) AS watched_at
             FROM watch_history h
             JOIN videos v ON h.video_id = v.id
             JOIN categories c ON v.category_id = c.id
             WHERE h.user_id = ?
             GROUP BY v.id, c.name, c.slug
             ORDER BY watched_at DESC
             LIMIT 20`,
            [req.user.id]
        );
        res.json({ history });
    } catch (error) {
        console.error('Erreur getHistory:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// Enregistrer un visionnage dans l'historique
exports.addToHistory = async (req, res) => {
    try {
        const videoId = Number(req.params.videoId);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        const [exists] = await pool.query('SELECT id, title FROM videos WHERE id = ?', [videoId]);
        if (exists.length === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        await pool.query(
            'INSERT INTO watch_history (user_id, video_id) VALUES (?, ?)',
            [req.user.id, videoId]
        );

        await logEvent('VIDEO_WATCHED', {
            userId: req.user.id,
            videoId,
            title: exists[0].title
        });

        res.status(201).json({ message: 'Historique mis à jour.' });
    } catch (error) {
        console.error('Erreur addToHistory:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};
