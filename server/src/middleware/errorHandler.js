function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  let status = error.statusCode || error.status || 500;
  let message = error.message;
  let details;

  if (error.name === 'ValidationError') {
    status = 400;
    message = 'Validation failed';
    details = Object.fromEntries(
      Object.entries(error.errors).map(([field, issue]) => [field, issue.message])
    );
  } else if (error.name === 'CastError') {
    status = 400;
    message = 'Invalid value';
  } else if (error.code === 11000) {
    status = 409;
    message = 'A record with these values already exists';
  }

  if (!Number.isInteger(status) || status < 400 || status > 599) {
    status = 500;
  }

  if (status >= 500) {
    console.error(error);
    message = 'Internal server error';
  }

  const response = { success: false, message };
  if (details) {
    response.errors = details;
  }

  res.status(status).json(response);
}

module.exports = errorHandler;
