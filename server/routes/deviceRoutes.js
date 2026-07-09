import express from 'express';
import { createDevice, listDevices, updateDevice } from '../controllers/deviceController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, listDevices);
router.post('/', protect, createDevice);
router.put('/:id', protect, updateDevice);

export default router;
