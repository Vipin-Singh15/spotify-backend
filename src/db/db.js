const mongoose = require("mongoose");

async function connectDB() {
  mongoose.set("strictQuery", false);
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database Connected Successfully");
  } catch (error) {
    console.error("Databse connection error: ", error);
  }
}

module.exports = connectDB;
