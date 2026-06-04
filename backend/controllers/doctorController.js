import User from '../models/User.js';

// Get Doctor Profile
export const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await User.findById(req.user._id).select('-password');
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Doctor Profile
export const updateDoctorProfile = async (req, res) => {
  try {
    const { specialty, fees, hospital, availability } = req.body;
    const doctor = await User.findById(req.user._id);

    if (doctor) {
      doctor.specialty = specialty || doctor.specialty;
      doctor.fees = fees || doctor.fees;
      doctor.hospital = hospital || doctor.hospital;
      if (availability) doctor.availability = availability;

      const updatedDoctor = await doctor.save();
      res.json(updatedDoctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch all verified doctors
export const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor', isVerified: true }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
