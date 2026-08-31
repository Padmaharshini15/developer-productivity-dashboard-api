const sendSuccess = (res, statusCode, message, data = null, count = null) => {
  const response = {
    success: true,
    message
  };

  if (count !== null) {
    response.count = count;
  }

  if (data !== null) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

const sendError = (res, statusCode, message, errors = null) => {
  const response = {
    success: false,
    message
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

module.exports = {
  sendSuccess,
  sendError
};
