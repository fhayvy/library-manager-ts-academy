import express from 'express';
import {
    createStudent,
    getStudents,
    getStudent
} from '../controllers/studentController.js';

const router = express.Router();

router.route('/')
    .post(createStudent)
    .get(getStudents);

router.route('/:id')
    .get(getStudent);

export default router;