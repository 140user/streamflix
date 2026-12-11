const pool = require('../config/db');

// Récupérer la liste des favoris de l'utilisateur connecté
exports.getFavorites = async (req, res) => {
    try {
        const [favorites] = await pool.query(
            `SELECT v.*, c.name AS category_name, f.added_at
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
        const { videoId } = req.params;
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
        const { videoId } = req.params;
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

// Récupérer l'historique de visionnage
exports.getHistory = async (req, res) => {
    try {
        const [history] = await pool.query(
            `SELECT v.*, c.name AS category_name, h.watched_at
             FROM watch_history h
             JOIN videos v ON h.video_id = v.id
             JOIN categories c ON v.category_id = c.id
             WHERE h.user_id = ?
             ORDER BY h.watched_at DESC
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
        const { videoId } = req.params;
        await pool.query(
            'INSERT INTO watch_history (user_id, video_id) VALUES (?, ?)',
            [req.user.id, videoId]
        );
        res.status(201).json({ message: 'Historique mis à jour.' });
    } catch (error) {
        console.error('Erreur addToHistory:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};
