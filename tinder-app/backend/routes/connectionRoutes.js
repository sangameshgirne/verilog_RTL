const express = require('express');
const router = express.Router();
const {
  getDiscoverUsers,
  likeUser,
  dislikeUser,
  getMatches,
  sendConnectionRequest,
  getConnectionRequests,
  respondToRequest,
  unmatch
} = require('../controllers/connectionController');
const { protect } = require('../middleware/auth');

router.get('/discover', protect, getDiscoverUsers);
router.post('/like/:userId', protect, likeUser);
router.post('/dislike/:userId', protect, dislikeUser);
router.get('/matches', protect, getMatches);
router.post('/request/:userId', protect, sendConnectionRequest);
router.get('/requests', protect, getConnectionRequests);
router.put('/request/:requestId', protect, respondToRequest);
router.delete('/match/:userId', protect, unmatch);

module.exports = router;
