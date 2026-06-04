import Appointment from '../models/Appointment.js';

// Book an appointment (Patient)
export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, timeSlot } = req.body;
    const patientId = req.user._id;

    // Concurrency / Check if slot is taken
    const existingAppointment = await Appointment.findOne({ doctorId, date, timeSlot });
    if (existingAppointment) {
      return res.status(400).json({ message: 'Time slot is already booked' });
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      timeSlot,
    });

    res.status(201).json(appointment);
  } catch (error) {
    
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Time slot is already booked concurrently.' });
    }
    res.status(500).json({ message: error.message });
  }
};

// Get Patient Appointments
export const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user._id })
      .populate('doctorId', 'name specialty hospital fees')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Doctor Appointments
export const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.user._id })
      .populate('patientId', 'name email')
      .sort({ date: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Appointment Status (Doctor)
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, doctorReason } = req.body;
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    appointment.status = status;
    if (doctorReason) appointment.doctorReason = doctorReason;

    await appointment.save();
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
