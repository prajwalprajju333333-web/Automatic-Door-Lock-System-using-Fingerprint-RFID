import express from 'express';
import { createVisitor, deleteVisitor, listVisitors, updateVisitor } from '../controllers/visitorController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, listVisitors);
router.post('/', protect, createVisitor);
router.put('/:id', protect, updateVisitor);
router.delete('/:id', protect, deleteVisitor);

export default router;
