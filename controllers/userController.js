const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const errorLogger = require('../errorLogger');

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
      await errorLogger({
        page: 'signup',
        error: err,
        userId: req.body.idNumber || 'new acc', // Use 'new acc' since it's a new account they might've not entered the form
        remarks: 'Server error during user creation.'
      });
    
    res.status(500).json({ error: 'Server error during user creation. Try Again.' });
  }
});

// LOGIN user
router.post('/login', async (req, res) => {
  const { email, password, rememberMe } = req.body;

  try {
    const users = await User.find();

    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No users found" });
    }

    //Compare stored hash password and input password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    // Set session user data
    req.session.user = {
      id: user._id,
      email: user.email,
      role: user.role,
    };

    if (rememberMe) {
    // Chose to be remembered: Start 3 week timer countdown
      req.session.cookie.maxAge = 1000 * 60 * 60 * 24 * 21; // 3 weeks
      req.session.remembered = true;
      req.session.emailToRemember = email;
  } else {
      // Didn't choose to be remembered: Let existing countdown continue
      if (req.session.emailToRemember) {
        // continue the original 3 week countdown: maxAge is already set previously
        req.session.remembered = true;
      } else {
        // No remembered session so regular session
        req.session.cookie.expires = false;
        req.session.remembered = false;
      }
  }

    res.status(200).json({ user });

  } catch (err) {
    await errorLogger({
        page: 'login',
        error: err,
        userId: req.body.idNumber,
        remarks: 'Server error during login.'
    });
    res.status(500).json({ error: "Server error. Try again" });
  }
});

// CHECK if session exists (for "Remember Me" pre-fill of user email)
router.get('/session', (req, res) => {
  if (req.session.user) { 
    return res.status(200).json({ loggedIn: true, user: req.session.user });
  } else {
    return res.status(200).json({ loggedIn: false });
  }
});


// LOGOUT user - without removing cookie
router.post('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) 
      return res.status(500).json({ message: "Logout failed" });
    res.status(200).json({ message: "Logged out" });
  });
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

    await errorLogger({
        page: 'updateBySchoolID',
        error: err,
        userId: req.body.idNumber || '',
        remarks: 'Server error while updating user.'
    });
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
