const express = require('express');
const { verifyFirebaseToken } = require('../middleware/auth');
const {
  getFeed,
  createPost,
  getStories,
  getReels,
} = require('../controllers/studioController');

const router = express.Router();

router.get('/feed', getFeed);
router.get('/stories', getStories);
router.get('/reels', getReels);
router.post('/posts', verifyFirebaseToken, createPost);

module.exports = router;
