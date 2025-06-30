const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    reservationID: String,
    studentID: String,
    labNo: String,
    date: String,
    timeSlot: String,
    qty: Number,
    selectedSeats: [String],
    anonymous: Number
});

module.exports = mongoose.model('Reservation', reservationSchema);
