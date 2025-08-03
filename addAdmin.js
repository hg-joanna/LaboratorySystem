// One time use

const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/CCAPDEV', {
  useNewUrlParser: true, //String parser
  useUnifiedTopology: true //new connection
});

async function addAdmin() {
  try {
    const admin = new User({
      email: 'admin@dlsu.edu.ph',
      password: 'd1suSm1sk1_!@', 
      role: 'admin',
      idNumber: 'adminDLSU00'
    });

    const saved = await admin.save();
  } catch (error) {
      console.error('No admin account', error.message);
  } finally {
    mongoose.disconnect();
  }
}

addAdmin();
