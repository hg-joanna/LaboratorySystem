const mongoose = require('mongoose');

const errorsSchema = new mongoose.Schema({
  page: { type: String, required: true },        // ex: "signup", "reserve1", etc.
  error: { type: String, required: true },       // Error message
  date: { type: Date, default: Date.now },       // Timestamp of the error
  idNumber: { type: String, default: 'unknown user' }, // ID number of the user (if applicable)
  remarks: { type: String, default: '' }         // Remarks of the error
});

const ErrorLog = mongoose.model('Error', errorsSchema);

const errorLogger = async ({ page, error, userId, remarks }) => {
  try {
    await ErrorLog.create({
      page,
      error: error.toString(),
      idNumber: userId || 'unknown user',
      remarks: remarks || '',
      date: new Date()
    });

  } catch (err) {
    console.error("Failed to log error: ", err);
    console.log("Since the error failed to be logged into the database, it won't be properly and securely be stored allowing it to be prone to data loss.");
  }
};

module.exports = errorLogger;
