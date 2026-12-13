require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/authRoutes');
const videoRoutes = require('./routes/videoRoutes');
const userRoutes = require('./routes/userRoutes');
const { connectMongoDB, isMongoConnected } = require('./config/mongodb');

const app = express();
const PORT = process.env.PORT || 5000;

// Masquer la signature Express (durcissement sécurité)
app.disable('x-powered-by');

// En-têtes de sécurité HTTP essentiels (protection MIME-sniffing, clickjacking)
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
});

// Middlewares globaux
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true // Indispensable pour autoriser l'envoi des cookies HttpOnly
}));
app.use(express.json({ limit: '50kb' }));
app.use(cookieParser());

// Route d'accueil informative de l'API
app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        service: 'StreamFlix REST API',
        health: '/api/health',
        endpoints: ['/api/auth', '/api/videos', '/api/user']
    });
});

// Route de test de santé de l'API
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'API StreamFlix opérationnelle',
        nosqlMongoConnected: isMongoConnected()
    });
});

// Routes métier
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/user', userRoutes);

// Gestion propre des routes API inexistantes (404 JSON)
app.use('/api', (req, res) => {
    res.status(404).json({ message: 'Route API introuvable.' });
});

// Connexion au SGBD NoSQL MongoDB puis démarrage du serveur HTTP
connectMongoDB().finally(() => {
    app.listen(PORT, () => {
        console.log(`Serveur StreamFlix démarré sur http://localhost:${PORT}`);
    });
});
