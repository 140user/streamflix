const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Routes publiques (lecture du catalogue)
router.get('/categories', videoController.getCategories);
router.get('/', videoController.getAllVideos);

// Route Admin pour le journal NoSQL (placée avant /:id)
router.get('/admin/logs', verifyToken, isAdmin, videoController.getAuditLogs);

router.get('/:id', videoController.getVideoById);

// Routes protégées Admin (CRUD complet : Create, Update, Delete)
router.post('/', verifyToken, isAdmin, videoController.createVideo);
router.put('/:id', verifyToken, isAdmin, videoController.updateVideo);
router.delete('/:id', verifyToken, isAdmin, videoController.deleteVideo);

module.exports = router;
