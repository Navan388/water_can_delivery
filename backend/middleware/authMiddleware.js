const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token = req.headers.authorization;
  if (token && token.startsWith('Bearer')) {
    try {
      token = token.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // Contains id and role
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

const isSeller = (req, res, next) => {
  if (req.user && req.user.role === 'Seller') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a Seller' });
  }
};

const isBuyer = (req, res, next) => {
  if (req.user && req.user.role === 'Buyer') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a Buyer' });
  }
};

module.exports = { protect, isSeller, isBuyer };
