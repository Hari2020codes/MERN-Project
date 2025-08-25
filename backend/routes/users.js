// routes/users.js
import express from "express";
import User from "../models/Users.js";  // make sure your model file also uses export default

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, password, email, role } = req.body;
    const newUser = new User({ username, password, email, role });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ error: "User not found" });
    if (user.password !== password) return res.status(400).json({ error: "Invalid password" });
    res.json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
