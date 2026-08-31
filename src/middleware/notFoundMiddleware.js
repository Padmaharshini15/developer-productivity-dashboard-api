const { sendError } = require('../utils/response');

const notFoundMiddleware = (req, res, next) => {
  sendError(res, 404, `Not Found - ${req.originalUrl}`);
};

module.exports = {
  notFoundMiddleware
};
