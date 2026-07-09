import express from 'express';
import { getAlerts, markAlertResolved, getNotifications, markNotificationRead } from '../controllers/alertController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/list', protect, getAlerts);
router.put('/:id/resolve', protect, markAlertResolved);
router.get('/notifications', protect, getNotifications);
router.put('/notification/:id/read', protect, markNotificationRead);

export default router;
