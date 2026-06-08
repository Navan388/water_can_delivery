const mongoose = require('mongoose');

const waterCanSchema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  picture: { type: String, required: true },
  quantity: { type: Number, required: true }, // Size or stock of the can
  price: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('WaterCan', waterCanSchema);
