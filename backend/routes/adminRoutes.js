import express from 'express';
import { getAllDoctors, verifyDoctor, getAnalytics, getAllUsers, toggleBlockUser } from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/doctors', protect, adminOnly, getAllDoctors);
router.put('/doctors/:id/verify', protect, adminOnly, verifyDoctor);
router.get('/analytics', protect, adminOnly, getAnalytics);
router.get('/users', protect, adminOnly, getAllUsers);
router.put('/users/:id/block', protect, adminOnly, toggleBlockUser);

export default router;
