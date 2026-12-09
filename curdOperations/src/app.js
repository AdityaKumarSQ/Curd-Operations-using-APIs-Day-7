const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./config/db");
const morgan = require("morgan");
const productRouter = require("./routes/product.route");
const errorHandler = require("./middleware/errorHandlers");
const logger =require("./middleware/logger");
const app = express();

// Middleware
app.use(morgan("dev"));
app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health route
app.get("/", (req, res) => {
  res.send("Server is Healthy");
});

// Register API routes
app.use("/api", productRouter);

// 404 handler
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is Running on Port ${PORT}`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();