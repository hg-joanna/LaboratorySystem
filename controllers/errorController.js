const express = require('express');
const router = express.Router();
const errorLogger = require('../models/Errors');

// LOG error to the db
router.post('/logError', async (req, res) => {
  const { page, error, userId, remarks } = req.body;

  try {
    await errorLogger({ page, error, userId, remarks });
    res.status(200).json({ message: "Logged an error." });
  } catch (err) {
    console.error("Failed to log error:", err);
    res.status(500).json({ error: "Failed to log an error." });
  }
});

module.exports = router;
