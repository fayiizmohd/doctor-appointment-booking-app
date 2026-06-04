import express from 'express';
import { getPatientProfile } from '../controllers/patientController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', protect, getPatientProfile);

export default router;
