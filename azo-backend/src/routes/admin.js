const express = require('express');
const { verifyFirebaseToken, isAdmin } = require('../middleware/auth');
const { getDashboard } = require('../controllers/adminController');

const router = express.Router();

router.get('/dashboard', verifyFirebaseToken, isAdmin, getDashboard);

module.exports = router;
