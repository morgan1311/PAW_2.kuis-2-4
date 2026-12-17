const express = require('express');
const router = express.Router();
const mahasiswaController = require('../controllers/mahasiswaController');
const { authenticateToken, requireRole } = require('../middlewares/authMiddleware');

router.get('/', mahasiswaController.getAll);
router.get('/:id', mahasiswaController.getById);
router.post('/', authenticateToken, mahasiswaController.create);
router.put('/:id', authenticateToken, mahasiswaController.update);
router.delete('/:id', authenticateToken, requireRole('admin'), mahasiswaController.remove);

module.exports = router;
