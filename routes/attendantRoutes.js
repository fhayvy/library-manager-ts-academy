import express from 'express';
import {
    createAttendant,
    getAttendants
} from '../controllers/attendantController.js';

const router = express.Router();

router.route('/')
    .get(getAttendants)
    .post(createAttendant);


export default router;