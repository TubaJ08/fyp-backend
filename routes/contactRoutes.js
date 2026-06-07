import express from 'express';
import { submitContact } from '../controllers/contactController.js';
import protect from '../middleware/authMiddleware.js';   // ✅ Import protect

const router = express.Router();

// ✅ Protect route to get logged-in user (req.user)
router.post('/submit', protect, submitContact);

export default router;
