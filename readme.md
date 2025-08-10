# Books Management App

This project is a simple Node.js application that manages a list of books using an Express server. It provides a RESTful API for performing CRUD (Create, Read, Update, Delete) operations on books, storing data in memory without a database.

## Project Structure

```
books-management-app
├── src
│   ├── index.js               # Entry point of the application
│   ├── routes
│   │   └── books.js           # Routes for book management
│   ├── controllers
│   │   └── booksController.js  # Logic for handling book operations
│   └── models
│       └── book.js            # Book model definition
├── package.json                # npm configuration file
└── README.md                   # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd books-management-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. The server will run on `http://localhost:3000`.

## API Endpoints

- **GET /books**: Retrieve all books.
- **POST /books**: Add a new book. Requires a JSON body with `title` and `author`.
- **PUT /books/:id**: Update a book by ID. Requires a JSON body with `title` and `author`.
- **DELETE /books/:id**: Remove a book by ID.

## Example Requests

- **Add a Book**:
   ```
   POST /books
   {
       "title": "The Great Gatsby",
       "author": "F. Scott Fitzgerald"
   }
   ```

- **Get All Books**:
   ```
   GET /books
   ```

- **Update a Book**:
   ```
   PUT /books/1
   {
       "title": "The Great Gatsby - Updated",
       "author": "F. Scott Fitzgerald"
   }
   ```

- **Delete a Book**:
   ```
   DELETE /books/1
   ```