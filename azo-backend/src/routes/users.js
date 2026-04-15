const express = require('express');
const { verifyFirebaseToken } = require('../middleware/auth');
const { getMe, syncUser, verifyRole, demoLogin } = require('../controllers/userController');

const router = express.Router();

router.post('/demo-login', demoLogin);
router.get('/me', verifyFirebaseToken, getMe);
router.post('/sync', verifyFirebaseToken, syncUser);
router.post('/verify-role', verifyFirebaseToken, verifyRole);

module.exports = router;
