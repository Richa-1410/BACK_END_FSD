import { Router } from 'express';
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  updateStudent
} from '../controllers/studentController.js';

const router = Router();

router.post('/', createStudent);
router.get('/', getAllStudents);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;
