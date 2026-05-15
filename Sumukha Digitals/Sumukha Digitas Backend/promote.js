require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const promote = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const user = await User.findOneAndUpdate(
      { email: 'admin@sumukha.com' },
      { role: 'admin' },
      { new: true }
    );
    if (user) {
      console.log(`Success: ${user.email} is now an admin.`);
    } else {
      console.log('User not found.');
    }
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

promote();
