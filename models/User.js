const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'labtech', 'admin'], required: true },
  name: { type: String, default: '' },
  birthday: { type: String, default: '' },
  idNumber: { type: String, required: true, unique: true  },
  pronouns: { type: String, default: '' },
  bio: { type: String, default: '' }
});

const SALT_WORK_FACTOR = 10;

// Password hashing before saving to db
userSchema.pre('save', async function(next) {
  const user = this;

  // if the password was changed or is new -> don't change
  if (!user.isModified('password')) 
    return next();

  try {
    const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    const hash = await bcrypt.hash(user.password, salt);
    user.password = hash;
    next();
  } catch (err) {
    console.error(err);
    next(err);
  }
});

// Password hashing before updating the existing password
userSchema.pre('findOneAndUpdate', async function(next) {
  const user = this.getUpdate();

  // if the password was changed or is new -> don't change
  if (!user || !user.password) 
    return next();

  try {
    const salt = await bcrypt.genSalt(SALT_WORK_FACTOR);
    const hash = await bcrypt.hash(user.password, salt);
    user.password = hash;
    next();
  } catch (err) {
    console.error(err);
    next(err);
  }
});

// Compare raw password with hashed password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
