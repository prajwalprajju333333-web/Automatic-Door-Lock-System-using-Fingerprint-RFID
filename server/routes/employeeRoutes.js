import express from 'express';
import { createEmployee, deleteEmployee, listEmployees, updateEmployee } from '../controllers/employeeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, listEmployees);
router.post('/', protect, createEmployee);
router.put('/:id', protect, updateEmployee);
router.delete('/:id', protect, deleteEmployee);

export default router;
