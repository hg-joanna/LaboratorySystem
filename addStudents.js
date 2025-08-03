//One time use
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/CCAPDEV', {
  useNewUrlParser: true, //String parser
  useUnifiedTopology: true //new connection
});

async function addStudents() {
  try {
    const student = new User({
      email: 'marr@dlsu.edu.ph',
      password: 'marr123!', 
      role: 'student',
      idNumber: '12336789'
    });

    await student.save();

    const student2 = new User({
      email: 'tremayne@dlsu.edu.ph',
      password: 'tremayne321!', 
      role: 'student',
      idNumber: '12457890'
    });
      
    await student2.save();  

  } catch (error) {
      console.error('No student account', error.message);
  } finally {
    mongoose.disconnect();
  }
}

addStudents();
