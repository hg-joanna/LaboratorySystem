const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serve static frontend from "public" folder

// Routes
const userController = require('./controllers/userController');
app.use('/api/users', userController);

const reservationController = require('./controllers/reservationController');
app.use('/api/reservations', reservationController);


// Base route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// MongoDB Connection and Server Startup
mongoose.connect('mongodb://localhost:27017/CCAPDEV', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  app.listen(3000, () => console.log('Server running at http://localhost:3000'));
})
.catch(err => {
  console.error('MongoDB connection failed:', err);
});
