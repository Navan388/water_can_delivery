const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  waterCan: { type: mongoose.Schema.Types.ObjectId, ref: 'WaterCan', required: true },
  numbers: { type: Number, required: true }, // How many cans bought
  totalPrice: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
