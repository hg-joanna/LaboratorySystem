const ErrorLog = require("./models/Errors");

const errorLogger = async ({ page, error, userId, remarks }) => {
  try {
    await ErrorLog.create({
      page,
      error: error.toString(),
      idNumber: userId, // ID number of the user
      date: new Date(),
      remarks
    });
  } catch (err) {
    console.error("Failed to log error:", err); // Should be the only one not logged since its fail in logging.
  }
};

module.exports = errorLogger;