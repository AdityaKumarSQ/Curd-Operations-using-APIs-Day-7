const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const connectDB = require("./config/db");
const morgan=require("morgan");
const productRouter=require("./routes/product.route");

const app = express();


//middleware
app.use(express.json());
app.use(express.urlencoded());
app.use(morgan('dev'));

//health route
app.get("/", (req, res) => {
  res.send("Server is Healthy");
});

//register API
app.use("/api",productRouter);


// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});



//start server
const PORT = process.env.PORT || 8080;
const startServer = async () => {
  await connectDB();

  app.listen(PORT, (req, res) => {
    console.log(`Server is Running on Port ${PORT}`);
  });
};

startServer();
