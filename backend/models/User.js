import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['patient', 'doctor', 'admin'], 
    default: 'patient' 
  },
  
  // Doctor specific fields:
  specialty: { type: String },
  fees: { type: Number },
  hospital: { type: String },
  availability: [
    {
      day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
      startTime: { type: String },
      endTime: { type: String },
      isHoliday: { type: Boolean, default: false }
    }
  ],
  isVerified: { type: Boolean, default: false }, // Admin needs to verify Doctors
  isBlocked: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
