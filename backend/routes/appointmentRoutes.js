import express from 'express';
import { 
  bookAppointment, 
  getPatientAppointments, 
  getDoctorAppointments, 
  updateAppointmentStatus 
} from '../controllers/appointmentController.js';
import { protect, doctorOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, bookAppointment);
router.get('/patient', protect, getPatientAppointments);
router.get('/doctor', protect, doctorOnly, getDoctorAppointments);
router.put('/:id/status', protect, doctorOnly, updateAppointmentStatus);

export default router;
