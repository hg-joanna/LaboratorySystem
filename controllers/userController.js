const express = require('express');
const router = express.Router();
const User = require('../models/User');

// CREATE a new user (Sign up)
router.post('/', async (req, res) => {
  try {
    // Extract user details from the request body
    const { email, password, role, idNumber } = req.body; 

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already registered.' });
    }

    const existingIdNumber = await User.findOne({ idNumber });
    if (existingIdNumber) {
      return res.status(409).json({ error: 'ID number already registered.' }); 
    }

    const newUser = new User({ email, password, role, idNumber });
    const savedUser = await newUser.save(); //Save to database

    res.status(201).json({ user: savedUser }); // Return the created user

  } catch (err) { 
    res.status(500).json({ error: 'Failed to create user.' });
  }
});

// LOGIN user
router.post('/login', async (req, res) => {
  const { email, password } = req.body; // Extract email and password from request body

  try {
    const users = await User.find();

    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(404).json({ message: "No users found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    res.status(200).json({ user }); // Return user data on successful login
  } catch (err) {
    res.status(500).json({ message: "Server error" });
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
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user.' });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findOne({ idNumber: req.params.id });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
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
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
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
    if (!updatedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ user: updatedUser });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update user.' });
  }
});

// DELETE user by email
router.delete('/email/:email', async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ email: req.params.email });
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
});

// DELETE user by school ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ idNumber: req.params.id });
    if (!deletedUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user.' });
  }
});


module.exports = router;
