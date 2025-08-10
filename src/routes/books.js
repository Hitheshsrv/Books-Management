import express from 'express';
import BooksController from '../controllers/booksController.js';

const router = express.Router();
const booksController = new BooksController();

router.get('/', booksController.getAllBooks.bind(booksController));
router.post('/', booksController.addBook.bind(booksController));
router.put('/:id', booksController.updateBook.bind(booksController));
router.delete('/:id', booksController.deleteBook.bind(booksController));

export default router;