import express from 'express';
import {
    createAuthor,
    getAuthors,
    getAuthor,
    updateAuthor,
    deleteAuthor
} from '../controllers/authorController.js';

const router = express.Router();

router.route('/')
    .post(createAuthor)
    .get(getAuthors);

router.route('/:id')
    .get(getAuthor)
    .put(updateAuthor)
    .delete(deleteAuthor);

export default router;