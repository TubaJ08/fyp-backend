// routes/userRoutes.js
import express from 'express';
import { getAllUsers, getActiveUsersThisMonth } from '../controllers/userController.js';

const router = express.Router();
router.get('/', getAllUsers);
router.get('/active-monthly', getActiveUsersThisMonth);
export default router;