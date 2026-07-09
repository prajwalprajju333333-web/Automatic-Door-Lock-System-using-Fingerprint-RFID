import express from 'express';
import { triggerEmergency } from '../controllers/emergencyController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/trigger', protect, authorize('admin', 'security'), triggerEmergency);

export default router;
