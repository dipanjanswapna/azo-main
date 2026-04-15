const { success } = require('../utils/responseHandler');

function getDashboard(req, res) {
  return success(res, { message: 'Admin dashboard data placeholder' });
}

module.exports = { getDashboard };
