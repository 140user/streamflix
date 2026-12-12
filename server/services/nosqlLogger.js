const fs = require('fs/promises');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'activity.nosql.json');
const MAX_LOGS = 100;

/**
 * Composant d'accès aux données NoSQL (orienté documents JSON).
 * Stocke les événements métier (connexions, actions admin CRUD) sans schéma rigide,
 * en complément de la base relationnelle MySQL (Compétence 5 du référentiel DWWM).
 */
async function readLogs() {
    try {
        const raw = await fs.readFile(LOG_FILE, 'utf-8');
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

async function logEvent(event, metadata = {}) {
    try {
        await fs.mkdir(LOG_DIR, { recursive: true });
        const logs = await readLogs();

        const document = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            event,
            timestamp: new Date().toISOString(),
            ...metadata
        };

        logs.unshift(document);
        const trimmed = logs.slice(0, MAX_LOGS);
        await fs.writeFile(LOG_FILE, JSON.stringify(trimmed, null, 2), 'utf-8');
    } catch (err) {
        console.error('Erreur écriture log NoSQL:', err.message);
    }
}

module.exports = { readLogs, logEvent };
