import express from 'express';
import { createLog, listLogs } from '../controllers/logController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, listLogs);
router.post('/', protect, createLog);

export default router;
