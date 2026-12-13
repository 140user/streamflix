const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/streamflix_logs';

let mongoConnected = false;

/**
 * Initialise la connexion au SGBD NoSQL MongoDB via l'ODM Mongoose.
 * En cas d'absence du démon mongod local, l'API conserve une haute disponibilité
 * grâce au basculement gracieux (fallback) géré par le service nosqlLogger.
 */
async function connectMongoDB() {
    try {
        await mongoose.connect(MONGO_URI, {
            serverSelectionTimeoutMS: 2000
        });
        mongoConnected = true;
        console.log(`SGBD NoSQL MongoDB connecté (${MONGO_URI})`);
    } catch (error) {
        mongoConnected = false;
        console.warn(`MongoDB non détecté sur ${MONGO_URI} (${error.message}) — mode tampon JSON actif.`);
    }
}

function isMongoConnected() {
    return mongoConnected && mongoose.connection.readyState === 1;
}

module.exports = { connectMongoDB, isMongoConnected, MONGO_URI };
