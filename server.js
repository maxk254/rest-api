// server.js

// Import required packages
require("dotenv").config({ path: "./config/.env" }); // Load environment variables from config/.env
const express = require("express");
const mongoose = require("mongoose");
const User = require("./User"); // Import the User 

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("Could not connect to MongoDB...", err));

// Routes

// GET: RETURN ALL USERS
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: ADD A NEW USER TO THE DATABASE
app.post("/users", async (req, res) => {
  // Create a new user instance from the request body
  const newUser = new User({
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  });

  try {
    const savedUser = await newUser.save(); // Save the new user to the database
    res.status(201).json(savedUser); // Respond with the created user
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT: EDIT A USER BY ID
app.put("/users/:id", async (req, res) => {
  try {
    // Find the user by ID and update their information
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body, // The data to update
      { new: true, runValidators: true } // Return the new document and run validation
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE: REMOVE A USER BY ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
