const prisma = require('../config/database');
const { success, failure } = require('../utils/responseHandler');
const jwt = require('jsonwebtoken');

const ROLE_VALUES = ['USER', 'ADMIN', 'SALESMAN', 'AFFILIATE', 'OUTLET'];

function parseRoleList(value) {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function resolveRoleFromEmail(email) {
  const lowerEmail = (email || '').toLowerCase();
  if (!lowerEmail) return 'USER';

  const roleByList = [
    { role: 'ADMIN', list: parseRoleList(process.env.ADMIN_EMAILS) },
    { role: 'SALESMAN', list: parseRoleList(process.env.SALESMAN_EMAILS) },
    { role: 'AFFILIATE', list: parseRoleList(process.env.AFFILIATE_EMAILS) },
    { role: 'OUTLET', list: parseRoleList(process.env.OUTLET_EMAILS) },
  ];

  const matched = roleByList.find((item) => item.list.includes(lowerEmail));
  return matched ? matched.role : 'USER';
}

function isDemoAuthEnabled() {
  return process.env.ALLOW_DEMO_AUTH === 'true' || process.env.NODE_ENV !== 'production';
}

async function demoLogin(req, res) {
  try {
    if (!isDemoAuthEnabled()) {
      return failure(res, 'Demo login is disabled', 403);
    }

    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email) return failure(res, 'Email is required', 400);

    const requestedRole = String(req.body?.role || '').toUpperCase();
    const roleFromEmail = resolveRoleFromEmail(email);
    const role = ROLE_VALUES.includes(requestedRole) ? requestedRole : roleFromEmail;
    const uid = `demo:${email}`;

    let user;
    try {
      user = await prisma.user.upsert({
        where: { firebaseUid: uid },
        create: {
          firebaseUid: uid,
          email,
          name: req.body?.name || email.split('@')[0],
          role,
        },
        update: {
          email,
          name: req.body?.name || undefined,
          role,
        },
      });
    } catch (dbError) {
      user = {
        firebaseUid: uid,
        email,
        name: req.body?.name || email.split('@')[0],
        role,
      };
    }

    const token = jwt.sign(
      { mode: 'demo', uid, email, role },
      process.env.DEMO_AUTH_SECRET || 'demo-dev-secret',
      { expiresIn: '8h' }
    );

    return success(
      res,
      {
        token,
        user: { uid, email, role, name: user.name || email.split('@')[0] },
      },
      'Demo login successful'
    );
  } catch (error) {
    return failure(res, 'Error creating demo session');
  }
}

async function syncUser(req, res) {
  try {
    const email = req.user.email || req.body?.email || null;
    const roleHint = resolveRoleFromEmail(email);

    const user = await prisma.user.upsert({
      where: { firebaseUid: req.user.uid },
      create: {
        firebaseUid: req.user.uid,
        email: email || `${req.user.uid}@firebase.local`,
        name: req.body?.name || null,
        role: roleHint,
      },
      update: {
        email: email || undefined,
        name: req.body?.name || undefined,
      },
    });

    return success(res, user, 'User synchronized');
  } catch (error) {
    if (req.user?.source === 'demo') {
      return success(
        res,
        {
          firebaseUid: req.user.uid,
          email: req.user.email,
          role: req.user.role || 'USER',
          name: req.body?.name || req.user.email?.split('@')[0],
        },
        'Demo user synchronized without database'
      );
    }
    return failure(res, 'Error synchronizing user');
  }
}

async function getMe(req, res) {
  try {
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user.uid } });
    if (!user) return failure(res, 'User not found', 404);
    return success(res, user);
  } catch (error) {
    return failure(res, 'Error fetching user');
  }
}

async function verifyRole(req, res) {
  try {
    const requiredRole = String(req.body?.requiredRole || '').toUpperCase();
    if (!ROLE_VALUES.includes(requiredRole)) {
      return failure(res, 'Invalid required role', 400);
    }

    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user.uid } });
    if (!user) return failure(res, 'User profile not found', 404);

    if (user.role !== requiredRole) {
      return failure(res, `${requiredRole} access required`, 403, { currentRole: user.role });
    }

    return success(res, { role: user.role, email: user.email }, 'Role verified');
  } catch (error) {
    if (req.user?.source === 'demo') {
      const currentRole = (req.user.role || 'USER').toUpperCase();
      if (currentRole !== requiredRole) {
        return failure(res, `${requiredRole} access required`, 403, { currentRole });
      }
      return success(res, { role: currentRole, email: req.user.email }, 'Role verified (demo)');
    }
    return failure(res, 'Error verifying role');
  }
}

module.exports = { getMe, syncUser, verifyRole, demoLogin, resolveRoleFromEmail };
