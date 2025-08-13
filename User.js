//User.js

const mongoose = require("mongoose");

// Define the User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // Ensures email is unique
  },
  age: {
    type: Number,
  },
});

// Create and export the User model
module.exports = mongoose.model("User", userSchema);
