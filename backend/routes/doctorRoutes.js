import express from 'express';
import { getDoctorProfile, updateDoctorProfile, getDoctors } from '../controllers/doctorController.js';
import { protect, doctorOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', protect, doctorOnly, getDoctorProfile);
router.put('/profile', protect, doctorOnly, updateDoctorProfile);
router.get('/', protect, getDoctors); // patients can fetch doctors

export default router;
