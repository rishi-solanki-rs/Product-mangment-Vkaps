const { ZodError } = require('zod');
const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError.js');

const errorMiddleware = (error, req, res, next) => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let details = undefined;

  if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    details = error.details;
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = error.issues.map((issue) => issue.message).join(', ');
    details = error.flatten();
  } else if (error?.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(', ');
  } else if (error?.name === 'CastError' || error?.name === 'BSONError') {
    statusCode = 400;
    message = 'Invalid resource id';
  } else if (error?.code === 'LIMIT_FILE_SIZE') {
    statusCode = 400;
    message = 'Image must be smaller than 5MB';
  } else if (error?.message === 'Only image files are allowed') {
    statusCode = 400;
    message = error.message;
  } else if (mongoose.Error && error instanceof mongoose.Error) {
    statusCode = 400;
    message = error.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
  });
};

module.exports = errorMiddleware;
