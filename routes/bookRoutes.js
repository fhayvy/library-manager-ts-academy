import express from 'express';
import {
    createBook,
    getBooks,
    getBook,
    updateBook,
    deleteBook
} from '../controllers/bookController.js';

const router = express.Router();

router.route('/')
    .post(createBook)
    .get(getBooks);

router.route('/:id')
    .get(getBook)
    .put(updateBook)
    .delete(deleteBook);
    
export default router;