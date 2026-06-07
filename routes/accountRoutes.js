import express from 'express';
import { getProfile, updateProfile, changePassword, getUserBookings, updateBookingStatus, cancelBooking } from '../controllers/accountController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/profile').get(protect, getProfile).put(protect, updateProfile);
router.route('/change-password').put(protect, changePassword);
router.get('/bookings', protect, getUserBookings);

// ✅ NEW ROUTES
router.patch('/bookings/:id/status', protect, updateBookingStatus);
router.delete('/bookings/:id', protect, cancelBooking);

export default router;
