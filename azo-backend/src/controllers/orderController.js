const prisma = require('../config/database');
const { success, failure } = require('../utils/responseHandler');

async function getMyOrders(req, res) {
  try {
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user.uid } });
    if (!user) return failure(res, 'User not found', 404);

    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      include: { items: true, address: true },
      orderBy: { createdAt: 'desc' },
    });

    return success(res, orders);
  } catch (error) {
    return failure(res, 'Error fetching orders');
  }
}

module.exports = { getMyOrders };
