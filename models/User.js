const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'labtech'], required: true },
  name: { type: String, default: '' },
  birthday: { type: String, default: '' },
  idNumber: { type: String, required: true, unique: true  },
  pronouns: { type: String, default: '' },
  bio: { type: String, default: '' }
});

module.exports = mongoose.model('User', userSchema);
