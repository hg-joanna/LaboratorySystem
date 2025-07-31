// THIS FILE MUST BE HIDDEN / REMOVED AFTER TO PROTECT ADMIN DETAILS (ONE - TIME USE)

const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/CCAPDEV', {
  useNewUrlParser: true, //String parser
  useUnifiedTopology: true //new connection
});

async function addLabTech() {
  try {
    const labtech = new User({
      email: 'joanna_z_hong@dlsu.edu.ph',
      password: 'joanna4', //To be automatically hashed
      role: 'labtech',
      idNumber: '12341389'
    });

    const saved = await labtech.save();
  } catch (error) {
      console.error('No labtech account', error.message);
  } finally {
    mongoose.disconnect();
  }
}

addLabTech();
