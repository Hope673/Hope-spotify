const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to mogodb");
  } catch (err) {
    console.log(`Connection to mongodb failed ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
