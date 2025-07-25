const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const session = require('express-session');
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000', // Adjust to your frontend origin
  credentials: true                // Enable sending cookies with requests
}));
app.use(express.json());

// Session configuration
app.use(session({
  secret: 'cookieAPDEV', // environment variable in production
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 0,           // Default (will be conditionally set in login)
    httpOnly: true,
    sameSite: 'lax'      // Or 'none' if you're using HTTPS and cross-site cookies
  }
}));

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
  app.listen(5000, () => console.log('Server running at http://localhost:5000'));
})
.catch(err => {
  console.error('MongoDB connection failed:', err);
});
