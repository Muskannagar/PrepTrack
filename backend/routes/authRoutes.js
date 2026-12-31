const express = require("express");
const router = express.Router();
const User = require("../models/User");
console.log("Imported User Model:", User);
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const cleanUsername = username?.trim();
    if (!cleanUsername || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }
    
    const existingUser = await User.findOne({ username: cleanUsername });
    console.log("Database query result:", existingUser);

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }
    const token = jwt.sign(
      { userId: existingUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );
    return res.status(200).json({
      message: "Login successful",
      token,
      username: existingUser.username,
    });
    // return res.status(200).json({
    //   message: "Login successful",
    // });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});
router.post("/signin", async (req, res) => {
  try {
    const { username, password } = req.body;
    const cleanUsername = username?.trim();
    if (!cleanUsername || !password) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/;

    if (!passwordPattern.test(password)) {
      return res.status(400).json({
        message:
          "Password must contain an uppercase letter, a number, and a special character.",
      });
    }
    // Check if username already exists
    const existingUser = await User.findOne({ username:cleanUsername });
    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
      username: cleanUsername,
      password: hashedPassword,
    });

    await newUser.save();

    return res.status(201).json({
      message: "Registration successful",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
