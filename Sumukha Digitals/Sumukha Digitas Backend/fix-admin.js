require('dotenv').config();
const mongoose = require('mongoose');

async function fixAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const db = mongoose.connection.db;
    const result = await db.collection('users').updateOne(
      { email: 'admin@sumukha.com' },
      { $set: { role: 'admin' } }
    );
    console.log(`Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);
    
    const user = await db.collection('users').findOne({ email: 'admin@sumukha.com' });
    console.log('Final User State:', JSON.stringify(user, null, 2));
    
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

fixAdmin();
