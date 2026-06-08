const express = require('express');
const router = express.Router();
const { getWaterCans, getSellerWaterCans, addWaterCan, deleteWaterCan } = require('../controllers/waterCanController');
const { protect, isSeller, isBuyer } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', protect, isBuyer, getWaterCans);
router.get('/seller', protect, isSeller, getSellerWaterCans);
router.post('/', protect, isSeller, upload.single('picture'), addWaterCan);
router.delete('/:id', protect, isSeller, deleteWaterCan);

module.exports = router;
