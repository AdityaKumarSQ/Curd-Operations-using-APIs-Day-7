function errorHandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  // Mongoose schema validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Database validation failed",
    });
  }

  // Invalid MongoDB data type or ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid data format",
    });
  }

  // Duplicate unique field
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate resource already exists",
    });
  }

  // Database connectivity errors
  if (
    err.name === "MongooseServerSelectionError" ||
    err.name === "MongoServerSelectionError" ||
    err.name === "MongoNetworkError"
  ) {
    return res.status(503).json({
      success: false,
      message: "Database temporarily unavailable",
    });
  }

  // Default error
  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}

module.exports = errorHandler;