const express = require('express');
const router = express.Router();
const prodiController = require('../controllers/prodiController');
const { authenticateToken, requireRole } = require('../middlewares/authMiddleware');

router.get('/', prodiController.getAll);
router.post('/', authenticateToken, prodiController.create);
router.put('/:id', authenticateToken, prodiController.update);
router.delete('/:id', authenticateToken, requireRole('admin'), prodiController.remove);

module.exports = router;
