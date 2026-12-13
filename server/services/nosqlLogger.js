const fs = require('fs/promises');
const path = require('path');
const ActivityLog = require('../models/ActivityLog');
const { isMongoConnected } = require('../config/mongodb');

const LOG_DIR = path.join(__dirname, '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'activity.nosql.json');
const MAX_FALLBACK_LOGS = 100;

/**
 * Composant d'accès aux données NoSQL orienté documents (Compétence 5 REAC DWWM).
 * - Moteur principal : SGBD NoSQL MongoDB via Mongoose (collection `activity_logs`, index B-Tree & TTL).
 * - Résilience : Basculement automatique vers un magasin JSON local si le service `mongod` est hors ligne.
 */
async function readFallbackLogs() {
    try {
        const raw = await fs.readFile(LOG_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

/**
 * Lecture des journaux d'activité NoSQL avec filtrage optionnel et pagination.
 * @param {Object} options - Critères de requête ({ event?: string, limit?: number })
 * @returns {Promise<{ logs: Array, storageEngine: string }>}
 */
async function readLogs({ event = '', limit = 15 } = {}) {
    const safeLimit = Math.min(Math.max(Number(limit) || 15, 1), 100);

    // 1. Requête native sur le SGBD NoSQL MongoDB lorsque la connexion est active
    if (isMongoConnected()) {
        try {
            const filter = {};
            if (event && typeof event === 'string') {
                filter.event = event.trim();
            }

            const docs = await ActivityLog.find(filter)
                .sort({ timestamp: -1 })
                .limit(safeLimit)
                .lean();

            const logs = docs.map((doc) => ({
                id: String(doc._id),
                event: doc.event,
                timestamp: doc.timestamp instanceof Date ? doc.timestamp.toISOString() : doc.timestamp,
                userId: doc.userId,
                adminId: doc.adminId,
                username: doc.username,
                role: doc.role,
                videoId: doc.videoId,
                title: doc.title,
                ...(doc.metadata || {})
            }));

            return { logs, storageEngine: 'MongoDB (Mongoose / collection activity_logs)' };
        } catch (err) {
            console.error('Erreur requête MongoDB readLogs:', err.message);
        }
    }

    // 2. Mode dégradé (fallback local) si MongoDB n'est pas démarré sur le poste hôte
    const allLogs = await readFallbackLogs();
    const filtered = event ? allLogs.filter((item) => item.event === event) : allLogs;
    return {
        logs: filtered.slice(0, safeLimit),
        storageEngine: 'MongoDB (mode tampon local JSON actif)'
    };
}

/**
 * Insertion asynchrone d'un document d'audit dans la base NoSQL MongoDB.
 * Une erreur d'écriture de log est capturée afin de ne jamais interrompre la transaction métier SQL.
 * @param {string} event - Type d'événement métier (ex: 'USER_LOGIN', 'VIDEO_CREATED')
 * @param {Object} payload - Attributs contextuels associés à l'événement
 */
async function logEvent(event, payload = {}) {
    const {
        userId = null,
        adminId = null,
        username = null,
        role = null,
        videoId = null,
        title = null,
        ...extraMetadata
    } = payload;

    // 1. Insertion BSON dans MongoDB via le modèle Mongoose ActivityLog
    if (isMongoConnected()) {
        try {
            await ActivityLog.create({
                event,
                timestamp: new Date(),
                userId,
                adminId,
                username,
                role,
                videoId,
                title,
                metadata: extraMetadata
            });
            return;
        } catch (err) {
            console.error('Erreur insertion MongoDB logEvent:', err.message);
        }
    }

    // 2. Persistance locale de secours
    try {
        await fs.mkdir(LOG_DIR, { recursive: true });
        const logs = await readFallbackLogs();

        const document = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            event,
            timestamp: new Date().toISOString(),
            userId,
            adminId,
            username,
            role,
            videoId,
            title,
            ...extraMetadata
        };

        logs.unshift(document);
        await fs.writeFile(LOG_FILE, JSON.stringify(logs.slice(0, MAX_FALLBACK_LOGS), null, 2), 'utf-8');
    } catch (err) {
        console.error('Erreur écriture log NoSQL de secours:', err.message);
    }
}

module.exports = { readLogs, logEvent };
