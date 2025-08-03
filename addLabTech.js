//One time use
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
      password: 'joanna432?', 
      role: 'labtech',
      idNumber: '10341341'
    });

    await labtech.save();

    const labtech2 = new User({
      email: 'meia_go@dlsu.edu.ph',
      password: 'meia245!', 
      role: 'labtech',
      idNumber: '10321234'
    });
      
    await labtech2.save();  

  } catch (error) {
      console.error('No labtech account', error.message);
  } finally {
    mongoose.disconnect();
  }
}

addLabTech();
