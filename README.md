# REST API using Node.js and Express

## Project Description
This project is a simple REST API built using Node.js and Express.js to perform CRUD (Create, Read, Update, Delete) operations on books.

The API stores book details in an in-memory array.

## Technologies Used
- Node.js
- Express.js
- JavaScript

## Features
- **GET /books** – Retrieve all books.
- **GET /books/:id** – Retrieve a book by ID.
- **POST /books** – Add a new book.
- **PUT /books/:id** – Update an existing book.
- **DELETE /books/:id** – Delete a book by ID.
- Input validation and error handling.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd rest-api-express
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

5. Open the API:

   ```text
   http://localhost:3000
   ```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /books | Get all books |
| GET | /books/:id | Get a book by ID |
| POST | /books | Add a new book |
| PUT | /books/:id | Update a book |
| DELETE | /books/:id | Delete a book |

## Sample Book Data

```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin"
}
```

## Testing
The API endpoints were tested using PowerShell REST requests.

## Note
This project uses in-memory storage. Book data resets whenever the server restarts.

## Author
Your Name