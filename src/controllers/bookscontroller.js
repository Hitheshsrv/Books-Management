

class BooksController {
    constructor() {
        this.books = [];
        this.currentId = 1;
    }

    getAllBooks(req, res) {
        res.json(this.books);
    }

    addBook(req, res) {
        const { title, author } = req.body;
        const newBook = { id: this.currentId++, title, author };
        this.books.push(newBook);
        res.status(201).json(newBook);
    }

    updateBook(req, res) {
        const { id } = req.params;
        const { title, author } = req.body;
        const bookIndex = this.books.findIndex(book => book.id === parseInt(id));

        if (bookIndex !== -1) {
            this.books[bookIndex] = { id: parseInt(id), title, author };
            res.json(this.books[bookIndex]);
        } else {
            res.status(404).send('Book not found');
        }
    }

    deleteBook(req, res) {
        const { id } = req.params;
        const bookIndex = this.books.findIndex(book => book.id === parseInt(id));

        if (bookIndex !== -1) {
            this.books.splice(bookIndex, 1);
            res.status(204).send();
        } else {
            res.status(404).send('Book not found');
        }
    }
}

export default BooksController;