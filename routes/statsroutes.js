// routes/stats.routes.js
import express from 'express';
import { getServicePopularity } from '../controllers/statsController.js';

const router = express.Router();

router.get('/service-popularity', getServicePopularity);

export default router;