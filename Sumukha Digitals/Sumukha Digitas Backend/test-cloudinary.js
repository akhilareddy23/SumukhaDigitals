require('dotenv').config();
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function testCloudinary() {
  console.log('--- Cloudinary Test ---');
  console.log('Cloud Name:', process.env.CLOUDINARY_CLOUD_NAME);
  console.log('API Key:', process.env.CLOUDINARY_API_KEY);
  
  try {
    const result = await cloudinary.api.ping();
    console.log('\n✅ SUCCESS: Cloudinary is connected and working!');
    console.log('Ping Result:', result);
  } catch (error) {
    console.log('\n❌ ERROR: Cloudinary connection failed.');
    console.log('Reason:', error.message);
    console.log('\nTIP: Make sure you didn\'t copy the stars (*********) from the Cloudinary dashboard. You must click the "eye" icon to see the real secret.');
  }
  process.exit();
}

testCloudinary();
