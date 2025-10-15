const User = require('../models/User');

// @desc    Get potential matches (users to swipe)
// @route   GET /api/connections/discover
// @access  Private
const getDiscoverUsers = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    
    // Get users that current user hasn't liked or disliked
    const excludedIds = [
      req.user._id,
      ...currentUser.likes,
      ...currentUser.dislikes,
      ...currentUser.matches.map(m => m.user)
    ];

    const users = await User.find({
      _id: { $nin: excludedIds },
      age: {
        $gte: currentUser.preferences.ageRange.min,
        $lte: currentUser.preferences.ageRange.max
      }
    })
    .select('-password -connectionRequests -likes -dislikes')
    .limit(20);

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like a user (swipe right)
// @route   POST /api/connections/like/:userId
// @access  Private
const likeUser = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    const likedUser = await User.findById(req.params.userId);

    if (!likedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already liked
    if (currentUser.likes.includes(req.params.userId)) {
      return res.status(400).json({ message: 'Already liked this user' });
    }

    // Add to likes
    currentUser.likes.push(req.params.userId);

    // Check if it's a match (the other user also liked)
    let isMatch = false;
    if (likedUser.likes.includes(req.user._id)) {
      isMatch = true;
      
      // Add to matches for both users
      currentUser.matches.push({ user: likedUser._id });
      likedUser.matches.push({ user: currentUser._id });
      
      await likedUser.save();
    }

    await currentUser.save();

    res.json({ 
      message: isMatch ? 'It\'s a match!' : 'User liked',
      isMatch,
      user: {
        _id: likedUser._id,
        name: likedUser.name,
        photos: likedUser.photos
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Dislike a user (swipe left)
// @route   POST /api/connections/dislike/:userId
// @access  Private
const dislikeUser = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);

    if (!currentUser.dislikes.includes(req.params.userId)) {
      currentUser.dislikes.push(req.params.userId);
      await currentUser.save();
    }

    res.json({ message: 'User disliked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all matches
// @route   GET /api/connections/matches
// @access  Private
const getMatches = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('matches.user', 'name age bio photos');

    res.json(user.matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Send connection request
// @route   POST /api/connections/request/:userId
// @access  Private
const sendConnectionRequest = async (req, res) => {
  try {
    const targetUser = await User.findById(req.params.userId);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if request already exists
    const existingRequest = targetUser.connectionRequests.find(
      req => req.from.toString() === req.user._id.toString()
    );

    if (existingRequest) {
      return res.status(400).json({ message: 'Connection request already sent' });
    }

    targetUser.connectionRequests.push({
      from: req.user._id,
      status: 'pending'
    });

    await targetUser.save();

    res.json({ message: 'Connection request sent successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get connection requests
// @route   GET /api/connections/requests
// @access  Private
const getConnectionRequests = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('connectionRequests.from', 'name age bio photos');

    const pendingRequests = user.connectionRequests.filter(
      req => req.status === 'pending'
    );

    res.json(pendingRequests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Respond to connection request
// @route   PUT /api/connections/request/:requestId
// @access  Private
const respondToRequest = async (req, res) => {
  try {
    const { action } = req.body; // 'accept' or 'reject'
    const user = await User.findById(req.user._id);

    const requestIndex = user.connectionRequests.findIndex(
      req => req._id.toString() === req.params.requestId
    );

    if (requestIndex === -1) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (action === 'accept') {
      user.connectionRequests[requestIndex].status = 'accepted';
      
      // Add to matches
      user.matches.push({
        user: user.connectionRequests[requestIndex].from
      });

      // Add current user to the other user's matches
      const otherUser = await User.findById(user.connectionRequests[requestIndex].from);
      otherUser.matches.push({ user: req.user._id });
      await otherUser.save();
    } else {
      user.connectionRequests[requestIndex].status = 'rejected';
    }

    await user.save();

    res.json({ 
      message: `Connection request ${action}ed`,
      status: user.connectionRequests[requestIndex].status
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unmatch with a user
// @route   DELETE /api/connections/match/:userId
// @access  Private
const unmatch = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    const otherUser = await User.findById(req.params.userId);

    if (!otherUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Remove from matches
    currentUser.matches = currentUser.matches.filter(
      m => m.user.toString() !== req.params.userId
    );
    
    otherUser.matches = otherUser.matches.filter(
      m => m.user.toString() !== req.user._id.toString()
    );

    await currentUser.save();
    await otherUser.save();

    res.json({ message: 'Unmatched successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDiscoverUsers,
  likeUser,
  dislikeUser,
  getMatches,
  sendConnectionRequest,
  getConnectionRequests,
  respondToRequest,
  unmatch
};
