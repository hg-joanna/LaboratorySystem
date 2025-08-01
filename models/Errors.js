const mongoose = require('mongoose');

const errorsSchema = new mongoose.Schema({
  page: { type: String, required: true },        // ex: "signup", "reserve1", etc.
  error: { type: String, required: true },       // Error message
  date: { type: Date, default: Date.now },       // Timestamp of the error
  idNumber: { type: String, default: 'unknown user' }, // ID number of the user (if applicable)
  remarks: { type: String, default: '' }         // Remarks of the error
});

module.exports = mongoose.model('Errors', errorsSchema);
