const Transaction = require('../models/Transaction');
const WaterCan = require('../models/WaterCan');

const createTransaction = async (req, res) => {
  try {
    const { items } = req.body; // Array of { waterCanId, numbers }
    
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items to process' });
    }

    const transactions = [];

    for (let item of items) {
      const waterCan = await WaterCan.findById(item.waterCanId);
      if (!waterCan) continue;

      const totalPrice = waterCan.price * item.numbers;

      const transaction = await Transaction.create({
        buyer: req.user.id,
        seller: waterCan.seller,
        waterCan: waterCan._id,
        numbers: item.numbers,
        totalPrice
      });
      transactions.push(transaction);
    }

    res.status(201).json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getBuyerTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ buyer: req.user.id })
      .populate('seller', 'name')
      .populate('waterCan')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getSellerTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ seller: req.user.id })
      .populate('buyer', 'name')
      .populate('waterCan')
      .sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createTransaction, getBuyerTransactions, getSellerTransactions };
