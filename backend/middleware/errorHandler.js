// Handle unmatched routes
const notFound = (req, res, next) => {
  const error = new Error('Route not found');

  error.statusCode = 404;

  next(error);
};

// Centralized error handling middleware
const errorHandler = (err, req, res, next) => {
  // Avoid sending a response twice
  if (res.headersSent) {
    return next(err);
  }

  // Determine HTTP status code
  const providedStatus = err.statusCode || err.status;

  let statusCode =
    Number.isInteger(providedStatus) &&
    providedStatus >= 400 &&
    providedStatus <= 599
      ? providedStatus
      : 500;

  let message = 'Internal Server Error';
  let details;

  // Handle malformed JSON
  if (err.type === 'entity.parse.failed') {
    statusCode = 400;
    message = 'Malformed JSON request';
  }

  // Handle request validation errors
  else if (
    err.statusCode === 400 &&
    Array.isArray(err.details)
  ) {
    statusCode = 400;
    message = 'Request validation failed';

    details = err.details.filter(
      (detail) => typeof detail === 'string'
    );
  }

  // Handle Mongoose validation errors
  else if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Database validation failed';

    details = Object.keys(err.errors || {}).map(
      (field) => `Invalid value for ${field}`
    );
  }

  // Handle Mongoose cast errors
  else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid data format';
  }

  // Handle MongoDB duplicate key errors
  else if (err.code === 11000) {
    statusCode = 409;
    message = 'A record with this value already exists';
  }

  // Handle known client errors
  else if (statusCode >= 400 && statusCode < 500) {
    message = err.message || 'Invalid request';
  }

  // Log unexpected server errors
  if (statusCode >= 500) {
    console.error('Server error:', err.stack || err.message);

    message = 'Internal Server Error';
  }

  // Prepare consistent JSON response
  const response = {
    success: false,
    message,
  };

  // Include validation details when available
  if (details && details.length > 0) {
    response.details = details;
  }

  // Send error response
  return res.status(statusCode).json(response);
};

// Export middleware functions
module.exports = {
  notFound,
  errorHandler,
};