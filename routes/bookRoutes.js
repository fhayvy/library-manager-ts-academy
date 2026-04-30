import express from 'express';
import {
    createBook,
    getBooks,
    getBook,
    updateBook,
    deleteBook,
    borrowBook,
    returnBook
} from '../controllers/bookController.js';

const router = express.Router();

router.route('/')
    .post(createBook)
    .get(getBooks);

router.route('/:id')
    .get(getBook)
    .put(updateBook)
    .delete(deleteBook);

router.route('/:id/borrow')
    .post(borrowBook);

router.route('/:id/return')
    .post(returnBook);
    
export default router;