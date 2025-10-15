const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, deleteProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/auth');

router.get('/:id', protect, getProfile);
router.put('/', protect, updateProfile);
router.delete('/', protect, deleteProfile);

module.exports = router;
