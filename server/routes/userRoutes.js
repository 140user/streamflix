const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middlewares/authMiddleware');

// Toutes ces routes nécessitent d'être connecté
router.use(verifyToken);

router.get('/favorites', userController.getFavorites);
router.post('/favorites/:videoId', userController.addFavorite);
router.delete('/favorites/:videoId', userController.removeFavorite);

router.get('/history', userController.getHistory);
router.post('/history/:videoId', userController.addToHistory);

module.exports = router;
