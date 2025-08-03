const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // To frontend
  credentials: true                // Sending cookies with requests
}));
app.use(express.json());

// Session configuration
app.use(session({
  secret: 'cookieAPDEV',
  resave: false,
  saveUninitialized: false, // Don't save session if uninitialized
  cookie: {
    maxAge: 0,           // Set in login
    httpOnly: true,
  }
}));

// Routes
const userController = require('./controllers/userController');
app.use('/api/users', userController);

const reservationController = require('./controllers/reservationController');
app.use('/api/reservations', reservationController);

const errorController = require('./controllers/errorController');
app.use('/api/errors', errorController);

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
  app.listen(5000, () => console.log('Server running at http://localhost:5000'));
})
.catch(err => {
  console.error('MongoDB connection failed:', err);
});
