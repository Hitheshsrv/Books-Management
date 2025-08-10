import express from 'express';
import booksRouter from './routes/books.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/books', booksRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});