const WaterCan = require('../models/WaterCan');

const getWaterCans = async (req, res) => {
  try {
    const { sellerName, quantity, maxPrice } = req.query;
    let query = {};
    
    if (quantity) query.quantity = { $lte: Number(quantity) };
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const waterCans = await WaterCan.find(query).populate('seller', 'name email');

    // Filter by seller name if provided (since sellerName is in populated field)
    let filteredCans = waterCans;
    if (sellerName) {
      filteredCans = waterCans.filter(can => 
        can.seller.name.toLowerCase().includes(sellerName.toLowerCase())
      );
    }

    res.json(filteredCans);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getSellerWaterCans = async (req, res) => {
  try {
    const { quantity, maxPrice } = req.query;
    let query = { seller: req.user.id };
    
    if (quantity) query.quantity = { $lte: Number(quantity) };
    if (maxPrice) query.price = { $lte: Number(maxPrice) };

    const waterCans = await WaterCan.find(query);
    res.json(waterCans);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addWaterCan = async (req, res) => {
  try {
    const { quantity, price } = req.body;
    if (!req.file) return res.status(400).json({ message: 'Picture is required' });

    const picture = '/uploads/' + req.file.filename;

    const waterCan = await WaterCan.create({
      seller: req.user.id,
      picture,
      quantity,
      price
    });

    res.status(201).json(waterCan);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteWaterCan = async (req, res) => {
  try {
    const waterCan = await WaterCan.findById(req.params.id);
    if (!waterCan) return res.status(404).json({ message: 'Water Can not found' });

    if (waterCan.seller.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await WaterCan.deleteOne({ _id: req.params.id });
    res.json({ message: 'Water Can removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getWaterCans, getSellerWaterCans, addWaterCan, deleteWaterCan };
