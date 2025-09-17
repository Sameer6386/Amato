const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(
      "mongodb+srv://sameer:sameer@skillfordge.semtfe1.mongodb.net/?retryWrites=true&w=majority&appName=SkillFordge"
    )
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.log("Failed to connect to MongoDB", err);
    });
}
module.exports = connectDB;
