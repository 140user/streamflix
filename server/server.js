require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/authRoutes');
const videoRoutes = require('./routes/videoRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globaux
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true // Indispensable pour autoriser l'envoi des cookies HttpOnly
}));
app.use(express.json());
app.use(cookieParser());

// Route de test de santé de l'API
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'API StreamFlix opérationnelle' });
});

// Routes métier
app.use('/api/auth', authRoutes);
app.use('/api/videos', videoRoutes);
app.use('/api/user', userRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur StreamFlix démarré sur http://localhost:${PORT}`);
});
