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
      name: 'Marr Salcedo',
      birthday: '2004-09-17',
      idNumber: '12336789',
      pronouns: 'he/him',
      bio: 'I like computers'
    });

    await student.save();

    const student2 = new User({
      email: 'tremayne@dlsu.edu.ph',
      password: 'tremayne321!', 
      role: 'student',
      name: 'Tremayne Dela Cruz',
      birthday: '2006-07-29',
      idNumber: '12457890',
      pronouns: 'he/him',
      bio: 'CCS!'
    });
      
    await student2.save();  

    const student3 = new User({
      email: 'juan@dlsu.edu.ph',
      password: 'delacruz012!', 
      role: 'student',
      name: 'Juan Dela Cruz',
      birthday: '2003-12-10',
      idNumber: '12345456',
      pronouns: 'he/him',
      bio: 'I love programming',
    });
      
    await student3.save();  

    const student4 = new User({
      email: 'jane@dlsu.edu.ph',
      password: 'doe098!', 
      role: 'student',
      name: 'Jane Doe',
      birthday: '2002-03-02',
      idNumber: '12468911',
      pronouns: 'she/her',
      bio: 'I enjoy coding'
    });
      
    await student4.save(); 

  } catch (error) {
      console.error('No student account', error.message);
  } finally {
    mongoose.disconnect();
  }
}

addStudents();
