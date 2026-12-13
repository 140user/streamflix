const mongoose = require('mongoose');

/**
 * Modèle de document NoSQL MongoDB (Collection : activity_logs).
 * Stocke les journaux d'audit métier (authentification, CRUD catalogue, visionnages)
 * avec un sous-document polymorphe `metadata` adapté aux événements hétérogènes.
 */
const activityLogSchema = new mongoose.Schema(
    {
        event: {
            type: String,
            required: true,
            trim: true,
            enum: [
                'USER_REGISTERED',
                'USER_LOGIN',
                'VIDEO_CREATED',
                'VIDEO_UPDATED',
                'VIDEO_DELETED',
                'VIDEO_WATCHED'
            ],
            index: true
        },
        timestamp: {
            type: Date,
            default: Date.now,
            index: true
        },
        userId: { type: Number, default: null },
        adminId: { type: Number, default: null },
        username: { type: String, default: null },
        role: { type: String, default: null },
        videoId: { type: Number, default: null },
        title: { type: String, default: null },
        metadata: {
            type: mongoose.Schema.Types.Mixed,
            default: {}
        }
    },
    {
        collection: 'activity_logs',
        versionKey: false
    }
);

// Index composé descendant pour accélérer la lecture des derniers événements par type
activityLogSchema.index({ timestamp: -1, event: 1 });

// Index TTL (Time-To-Live) : purge automatique des journaux d'audit après 90 jours (conformité RGPD)
activityLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
