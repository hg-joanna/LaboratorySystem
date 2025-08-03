const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const errorLogger = require('../models/Errors');

// CREATE a reservation
router.post('/', async (req, res) => {
  try {
    const reservationData = {
      ...req.body,
      reservationID: req.body.reservationID || `RSV-${Date.now()}`
    };

    const newReservation = new Reservation(reservationData);
    const savedReservation = await newReservation.save();
    res.status(201).json(savedReservation);
  } catch (err) {
    await errorLogger({
            page: 'CTRLreserve1-create',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while creating reservation.'
     });
    res.status(500).json({ error: 'Failed to create reservation.' });
  }
});


// GET all reservations
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    await errorLogger({
            page: 'CTRLgetAllReservations',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while fetching reservation.'
     });
    res.status(500).json({ error: 'Failed to fetch reservations.' });
  }
});

// GET booked seats for a specific lab, date, and time
router.get('/booked-seats', async (req, res) => {
  const { lab, date, time } = req.query;

  if (!lab || !date || !time) {
    return res.status(400).json({ error: 'Missing lab, date, or time query parameters' });
  }

  try {
    const reservations = await Reservation.find({ labNo: lab.trim(), date: date.trim(), timeSlot: time.trim() });

    const bookedSeats = reservations.flatMap(r =>
      r.selectedSeats.map(seat => ({
        seatNo: Number(seat),
        studentID: r.studentID,
        anonymous: r.anonymous
      }))
    );

    res.json({ bookedSeats });
  } catch (err) {
    console.error('Error fetching booked seats:', err);
    await errorLogger({
            page: 'CTRLgetbookedSeats',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while fetching booked Seats.'
    });
    res.status(500).json({ error: 'Failed to fetch booked seats.' });
  }
});

// GET reservation for specific user (school ID)
router.get('/user/:schoolID', async (req, res) => {
  try {
    const reservation = await Reservation.find({ studentID: req.params.schoolID });
    if (!reservation) {
      return res.status(404).json({ error: 'The user ' + req.params.schoolID + ' has no reservations' });
    }
     res.json(reservation);
  } catch (err) {
    await errorLogger({
            page: 'CTRLgetReservationforAUserbyID',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while fetching reservation for user.'
     });
    res.status(500).json({ error: 'Failed to fetch reservation for the user ' + req.params.schoolID + '.' });
  }
});

// GET reservation by reservationID
router.get('/:reservationID', async (req, res) => {
  try {
    const reservation = await Reservation.findOne({ reservationID: req.params.reservationID });
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json(reservation);
  } catch (err) {
    await errorLogger({
            page: 'CTRLgetReservationByResID',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while fetching reservation by ResID.'
     });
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
    if (!updated) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json(updated);
  } catch (err) {
    await errorLogger({
            page: 'CTRLupdateReservationByResID',
            error: err,
            userId: req.body.idNumber|| 'uknown user',
            remarks: 'Server error while updating reservation.'
     });
    res.status(500).json({ error: 'Failed to update reservation.' });
  }
});

// DELETE reservation by reservationID
router.delete('/:reservationID', async (req, res) => {
  try {
    const deleted = await Reservation.findOneAndDelete({ reservationID: req.params.reservationID });
    if (!deleted) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json({ message: 'Reservation deleted.' });
  } catch (err) {
    await errorLogger({
            page: 'CTRLdeletelReservationbyResID',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while deleting reservation by ResID.'
     });
    res.status(500).json({ error: 'Failed to delete reservation.' });
  }
});

// DELETE all reservations associated to a specific user (school ID)
router.delete('/user/:schoolID', async (req, res) => {
  try {
    const deleted = await Reservation.deleteMany({ studentID: req.params.schoolID });
    if (!deleted) {
      return res.status(404).json({ error: 'The user ' + req.params.schoolID + ' does not have any reservations.' });
    }
    res.json({ message: 'All reservations for user ' + req.params.schoolID + ' has been sucessfully deleted.' });
  } catch (err) {
    await errorLogger({
            page: 'CTRLdeleteAllReservationsforUserbyID',
            error: err,
            userId: req.body.idNumber|| 'unknown user',
            remarks: 'Server error while deleting reservation for a specific user.'
     });
    res.status(500).json({ error: 'Failed to delete reservation for user ' + req.params.schoolID + '.' });
  }
});


module.exports = router;