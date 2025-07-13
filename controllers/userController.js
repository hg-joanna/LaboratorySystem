const express = require('express');
const router = express.Router();
const User = require('../models/User');

// CREATE a new user (Sign up)
router.post('/', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    console.log("[DEBUG] Sign up attempt:", email);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log("[DEBUG] Email already exists:", email);
      return res.status(409).json({ error: 'Email already registered.' });
    }

    const newUser = new User({ email, password, role });
    const savedUser = await newUser.save();

    console.log("[DEBUG] New user created:", savedUser.email);
    res.status(201).json({ user: savedUser });
  } catch (err) {
    console.error("[ERROR] Signup failed:", err);
    res.status(500).json({ error: 'Failed to create user.' });
  }
});

// LOGIN user
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  console.log("[DEBUG] Login attempt:", email);

  try {
    const users = await User.find();

    if (users.length === 0) {
      console.log("[DEBUG] No users exist in the database.");
      return res.status(404).json({ message: "No users found" });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      console.log("[DEBUG] Email not found:", email);
      return res.status(404).json({ message: "No users found" });
    }

    if (user.password !== password) {
      console.log("[DEBUG] Incorrect password for:", email);
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    console.log("[DEBUG] Login successful:", email);
    res.status(200).json({ user });
  } catch (err) {
    console.error("[ERROR] Login failed:", err);
    res.status(500).json({ message: "Server error during login" });
  }
});

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users.' });
  }
});

// GET user by email
router.get('/email/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user.' });
  }
});

// GET user by school ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findOne({ idNumber: req.params.id });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user by ID.' });
  }
});

// UPDATE user by school ID
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { idNumber: req.params.id },
      req.body,
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ error: 'User not found' });
    res.json({ user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user.' });
  }
});

// UPDATE user by email
router.put('/email/:email', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { email: req.params.email },
      req.body,
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ error: 'User not found' });
    res.json({ user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user.' });
  }
});

// DELETE user by email
router.delete('/email/:email', async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ email: req.params.email });
    if (!deletedUser) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
});

// DELETE user by school ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ idNumber: req.params.id });
    if (!deletedUser) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
});

module.exports = router;
