const express = require('express');
const router = express.Router();
const { createTransaction, getBuyerTransactions, getSellerTransactions } = require('../controllers/transactionController');
const { protect, isSeller, isBuyer } = require('../middleware/authMiddleware');

router.post('/', protect, isBuyer, createTransaction);
router.get('/buyer', protect, isBuyer, getBuyerTransactions);
router.get('/seller', protect, isSeller, getSellerTransactions);

module.exports = router;
