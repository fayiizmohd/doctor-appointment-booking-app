import User from '../models/User.js';

// Get Patient Profile
export const getPatientProfile = async (req, res) => {
  try {
    const patient = await User.findById(req.user._id).select('-password');
    if (patient) {
      res.json(patient);
    } else {
      res.status(404).json({ message: 'Patient not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
