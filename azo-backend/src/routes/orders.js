const express = require('express');
const { verifyFirebaseToken } = require('../middleware/auth');
const { getMyOrders } = require('../controllers/orderController');

const router = express.Router();

router.get('/my', verifyFirebaseToken, getMyOrders);

module.exports = router;
