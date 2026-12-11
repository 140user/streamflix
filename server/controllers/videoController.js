const pool = require('../config/db');

// Récupérer toutes les vidéos avec filtres optionnels (search, category, type)
exports.getAllVideos = async (req, res) => {
    try {
        const { search, category, type } = req.query;

        let sql = `
            SELECT v.*, c.name AS category_name, c.slug AS category_slug
            FROM videos v
            JOIN categories c ON v.category_id = c.id
            WHERE 1=1
        `;
        const params = [];

        if (search) {
            sql += ' AND (v.title LIKE ? OR v.description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        if (category) {
            sql += ' AND c.slug = ?';
            params.push(category);
        }

        if (type && (type === 'film' || type === 'serie')) {
            sql += ' AND v.type = ?';
            params.push(type);
        }

        sql += ' ORDER BY v.created_at DESC';

        const [videos] = await pool.query(sql, params);
        res.json({ videos });
    } catch (error) {
        console.error('Erreur getAllVideos:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération du catalogue.' });
    }
};

// Récupérer une vidéo par son ID
exports.getVideoById = async (req, res) => {
    try {
        const [videos] = await pool.query(
            `SELECT v.*, c.name AS category_name, c.slug AS category_slug
             FROM videos v
             JOIN categories c ON v.category_id = c.id
             WHERE v.id = ?`,
            [req.params.id]
        );

        if (videos.length === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        res.json({ video: videos[0] });
    } catch (error) {
        console.error('Erreur getVideoById:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// Récupérer toutes les catégories
exports.getCategories = async (req, res) => {
    try {
        const [categories] = await pool.query('SELECT * FROM categories ORDER BY name ASC');
        res.json({ categories });
    } catch (error) {
        console.error('Erreur getCategories:', error);
        res.status(500).json({ message: 'Erreur serveur.' });
    }
};

// [ADMIN] Ajouter une vidéo
exports.createVideo = async (req, res) => {
    try {
        const { title, description, type, release_year, duration_minutes, poster_url, video_url, category_id } = req.body;

        if (!title || !description || !release_year || !duration_minutes || !poster_url || !video_url || !category_id) {
            return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
        }

        const [result] = await pool.query(
            `INSERT INTO videos (title, description, type, release_year, duration_minutes, poster_url, video_url, category_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, description, type || 'film', release_year, duration_minutes, poster_url, video_url, category_id]
        );

        res.status(201).json({ message: 'Vidéo ajoutée avec succès.', videoId: result.insertId });
    } catch (error) {
        console.error('Erreur createVideo:', error);
        res.status(500).json({ message: 'Erreur lors de l’ajout de la vidéo.' });
    }
};

// [ADMIN] Modifier une vidéo
exports.updateVideo = async (req, res) => {
    try {
        const { title, description, type, release_year, duration_minutes, poster_url, video_url, category_id } = req.body;

        const [result] = await pool.query(
            `UPDATE videos
             SET title = ?, description = ?, type = ?, release_year = ?, duration_minutes = ?,
                 poster_url = ?, video_url = ?, category_id = ?
             WHERE id = ?`,
            [title, description, type || 'film', release_year, duration_minutes, poster_url, video_url, category_id, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        res.json({ message: 'Vidéo mise à jour avec succès.' });
    } catch (error) {
        console.error('Erreur updateVideo:', error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// [ADMIN] Supprimer une vidéo
exports.deleteVideo = async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM videos WHERE id = ?', [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        res.json({ message: 'Vidéo supprimée avec succès.' });
    } catch (error) {
        console.error('Erreur deleteVideo:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression.' });
    }
};
