const getFirebaseAdmin = require('../config/firebase');
const prisma = require('../config/database');
const jwt = require('jsonwebtoken');

function isDemoAuthEnabled() {
  return process.env.ALLOW_DEMO_AUTH === 'true' || process.env.NODE_ENV !== 'production';
}

async function verifyFirebaseToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    const token = authHeader.split('Bearer ')[1];

    if (isDemoAuthEnabled()) {
      try {
        const demoSecret = process.env.DEMO_AUTH_SECRET || 'demo-dev-secret';
        const decodedDemo = jwt.verify(token, demoSecret);
        if (decodedDemo?.mode === 'demo') {
          req.user = {
            uid: decodedDemo.uid,
            email: decodedDemo.email,
            email_verified: true,
            role: decodedDemo.role || 'USER',
            source: 'demo',
          };
          return next();
        }
      } catch (error) {
        // Ignore and continue to Firebase verification.
      }
    }

    const admin = getFirebaseAdmin();

    if (!admin.apps.length) {
      return res.status(500).json({
        success: false,
        message: 'Firebase Admin is not configured. Set FIREBASE_* env vars.',
      });
    }

    const decodedToken = await admin.auth().verifyIdToken(token);

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      email_verified: decodedToken.email_verified,
    };

    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
}

async function isAdmin(req, res, next) {
  try {
    if (req.user?.role === 'ADMIN') {
      return next();
    }

    const user = await prisma.user.findUnique({
      where: { firebaseUid: req.user.uid },
    });

    if (!user || user.role !== 'ADMIN') {
      return res.status(403).json({ success: false, message: 'Admin access required' });
    }

    return next();
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error checking admin status' });
  }
}

async function isAdminOrOutlet(req, res, next) {
  try {
    if (req.user?.role === 'ADMIN' || req.user?.role === 'OUTLET') {
      return next();
    }

    const user = await prisma.user.findUnique({
      where: { firebaseUid: req.user.uid },
    });

    if (!user || (user.role !== 'ADMIN' && user.role !== 'OUTLET')) {
      return res.status(403).json({ success: false, message: 'Admin or Outlet access required' });
    }

    req.dbUser = user;
    return next();
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error checking role' });
  }
}

async function isOutlet(req, res, next) {
  try {
    if (req.user?.role === 'OUTLET') {
      return next();
    }

    const user = await prisma.user.findUnique({
      where: { firebaseUid: req.user.uid },
    });

    if (!user || user.role !== 'OUTLET') {
      return res.status(403).json({ success: false, message: 'Outlet access required' });
    }

    req.dbUser = user;
    return next();
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Error checking outlet status' });
  }
}

module.exports = { verifyFirebaseToken, isAdmin, isAdminOrOutlet, isOutlet };
