import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import User from './models/User.js';
import Appointment from './models/Appointment.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medisched');

    // Clear existing data
    await User.deleteMany();
    await Appointment.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('123456', salt);

    // Create Admin
    await User.create({
      name: 'System Admin',
      email: 'admin@test.com',
      password,
      role: 'admin'
    });

    // Create Verified Doctor
    await User.create({
      name: 'Gregory House',
      email: 'doctor@test.com',
      password,
      role: 'doctor',
      specialty: 'Diagnostic Medicine',
      fees: 150,
      hospital: 'Princeton-Plainsboro',
      isVerified: true // Admin already verified this one
    });

    // Create Unverified Doctor (to show in Admin panel)
    await User.create({
      name: 'James Wilson',
      email: 'wilson@test.com',
      password,
      role: 'doctor',
      specialty: 'Oncology',
      fees: 200,
      hospital: 'Princeton-Plainsboro',
      isVerified: false 
    });

    // Create Patient
    await User.create({
      name: 'John Patient',
      email: 'patient@test.com',
      password,
      role: 'patient'
    });

    console.log('Database seeded successfully! You can now log in.');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
