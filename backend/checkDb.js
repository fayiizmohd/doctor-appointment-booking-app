import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const checkDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medisched');
    const cols = await mongoose.connection.db.listCollections().toArray();
    console.log("Collections in 'medisched':", cols.map(c => c.name));
    
    // Count docs
    const users = await mongoose.connection.db.collection('users').countDocuments();
    const appts = await mongoose.connection.db.collection('appointments').countDocuments();
    console.log(`User count: ${users}`);
    console.log(`Appointment count: ${appts}`);
    process.exit(0);
  } catch (err) {
    console.error("Connection failed:", err);
    process.exit(1);
  }
};
checkDb();
