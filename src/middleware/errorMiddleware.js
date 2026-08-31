const { sendError } = require('../utils/response');

const errorMiddleware = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  sendError(res, statusCode, err.message || 'Internal Server Error');
};

module.exports = {
  errorMiddleware
};
