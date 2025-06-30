const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// CREATE a reservation
router.post('/', async (req, res) => {
  try {
    // You can generate a unique reservationID if not provided
    const reservationData = {
      ...req.body,
      reservationID: req.body.reservationID || `RES-${Date.now()}`
    };

    const newReservation = new Reservation(reservationData);
    const savedReservation = await newReservation.save();
    res.status(201).json(savedReservation);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create reservation.' });
  }
});

// GET all reservations
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reservations.' });
  }
});

// GET reservation by reservationID
router.get('/:reservationID', async (req, res) => {
  try {
    const reservation = await Reservation.findOne({ reservationID: req.params.reservationID });
    if (!reservation) return res.status(404).json({ error: 'Reservation not found' });
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reservation.' });
  }
});

// UPDATE reservation by reservationID
router.put('/:reservationID', async (req, res) => {
  try {
    const updated = await Reservation.findOneAndUpdate(
      { reservationID: req.params.reservationID },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Reservation not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update reservation.' });
  }
});

// DELETE reservation by reservationID
router.delete('/:reservationID', async (req, res) => {
  try {
    const deleted = await Reservation.findOneAndDelete({ reservationID: req.params.reservationID });
    if (!deleted) return res.status(404).json({ error: 'Reservation not found' });
    res.json({ message: 'Reservation deleted.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete reservation.' });
  }
});

module.exports = router;
