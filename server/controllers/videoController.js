const pool = require('../config/db');
const { readLogs, logEvent } = require('../services/nosqlLogger');

const SAFE_URL_REGEX = /^https?:\/\/.+/i;

/**
 * Validation stricte des données d'une vidéo (création & modification).
 * Empêche notamment l'injection d'URLs malveillantes (ex: schéma javascript: -> protection XSS).
 */
function validateVideoPayload(body) {
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const description = typeof body.description === 'string' ? body.description.trim() : '';
    const type = body.type === 'serie' ? 'serie' : 'film';
    const release_year = Number(body.release_year);
    const duration_minutes = Number(body.duration_minutes);
    const poster_url = typeof body.poster_url === 'string' ? body.poster_url.trim() : '';
    const video_url = typeof body.video_url === 'string' ? body.video_url.trim() : '';
    const category_id = Number(body.category_id);

    if (!title || !description || !poster_url || !video_url || !category_id) {
        return { error: 'Tous les champs obligatoires doivent être renseignés.' };
    }
    if (!Number.isInteger(release_year) || release_year < 1901 || release_year > 2100) {
        return { error: 'Année de sortie invalide (entre 1901 et 2100).' };
    }
    if (!Number.isInteger(duration_minutes) || duration_minutes < 1 || duration_minutes > 1200) {
        return { error: 'Durée invalide (en minutes).' };
    }
    if (!SAFE_URL_REGEX.test(poster_url) || !SAFE_URL_REGEX.test(video_url)) {
        return { error: 'Les URLs de l’affiche et de la vidéo doivent commencer par http:// ou https://.' };
    }

    return {
        data: { title, description, type, release_year, duration_minutes, poster_url, video_url, category_id }
    };
}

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

        if (search && search.trim()) {
            const term = `%${search.trim()}%`;
            sql += ' AND (v.title LIKE ? OR v.description LIKE ?)';
            params.push(term, term);
        }

        if (category) {
            sql += ' AND c.slug = ?';
            params.push(category);
        }

        if (type && (type === 'film' || type === 'serie')) {
            sql += ' AND v.type = ?';
            params.push(type);
        }

        sql += ' ORDER BY v.release_year DESC, v.id DESC';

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
        const videoId = Number(req.params.id);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        const [videos] = await pool.query(
            `SELECT v.*, c.name AS category_name, c.slug AS category_slug
             FROM videos v
             JOIN categories c ON v.category_id = c.id
             WHERE v.id = ?`,
            [videoId]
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

// [ADMIN] Consulter le journal d'activité NoSQL (MongoDB / Mongoose)
exports.getAuditLogs = async (req, res) => {
    try {
        const { event = '', limit = 15 } = req.query;
        const { logs, storageEngine } = await readLogs({ event, limit });
        res.json({ logs, storageEngine });
    } catch (error) {
        console.error('Erreur getAuditLogs:', error);
        res.status(500).json({ message: 'Erreur lecture des journaux NoSQL.' });
    }
};

// [ADMIN] Ajouter une vidéo
exports.createVideo = async (req, res) => {
    try {
        const { error, data } = validateVideoPayload(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const [result] = await pool.query(
            `INSERT INTO videos (title, description, type, release_year, duration_minutes, poster_url, video_url, category_id)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [data.title, data.description, data.type, data.release_year, data.duration_minutes, data.poster_url, data.video_url, data.category_id]
        );

        await logEvent('VIDEO_CREATED', { adminId: req.user.id, videoId: result.insertId, title: data.title });

        res.status(201).json({ message: 'Vidéo ajoutée avec succès.', videoId: result.insertId });
    } catch (error) {
        console.error('Erreur createVideo:', error);
        res.status(500).json({ message: 'Erreur lors de l’ajout de la vidéo.' });
    }
};

// [ADMIN] Modifier une vidéo
exports.updateVideo = async (req, res) => {
    try {
        const videoId = Number(req.params.id);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        const { error, data } = validateVideoPayload(req.body);
        if (error) {
            return res.status(400).json({ message: error });
        }

        const [result] = await pool.query(
            `UPDATE videos
             SET title = ?, description = ?, type = ?, release_year = ?, duration_minutes = ?,
                 poster_url = ?, video_url = ?, category_id = ?
             WHERE id = ?`,
            [data.title, data.description, data.type, data.release_year, data.duration_minutes, data.poster_url, data.video_url, data.category_id, videoId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        await logEvent('VIDEO_UPDATED', { adminId: req.user.id, videoId, title: data.title });

        res.json({ message: 'Vidéo mise à jour avec succès.' });
    } catch (error) {
        console.error('Erreur updateVideo:', error);
        res.status(500).json({ message: 'Erreur lors de la modification.' });
    }
};

// [ADMIN] Supprimer une vidéo
exports.deleteVideo = async (req, res) => {
    try {
        const videoId = Number(req.params.id);
        if (!Number.isInteger(videoId) || videoId < 1) {
            return res.status(400).json({ message: 'Identifiant vidéo invalide.' });
        }

        const [result] = await pool.query('DELETE FROM videos WHERE id = ?', [videoId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Vidéo introuvable.' });
        }

        await logEvent('VIDEO_DELETED', { adminId: req.user.id, videoId });

        res.json({ message: 'Vidéo supprimée avec succès.' });
    } catch (error) {
        console.error('Erreur deleteVideo:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression.' });
    }
};
