const mongoose = require("mongoose");
const URL = process.env.MONGO_URI;
const connectDB = async () => {
  try {
    const connection = await mongoose.connect(URL);

    console.log("MongoDB Connected Successfully");
    console.log("Host:", connection.connection.host);
    console.log("Database:", connection.connection.name);
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
