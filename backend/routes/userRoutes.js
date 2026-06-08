const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, deleteAccount } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/profile')
  .get(protect, getProfile)
  .put(protect, upload.single('profilePicture'), updateProfile)
  .delete(protect, deleteAccount);

module.exports = router;
