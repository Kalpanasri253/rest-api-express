# REST API with Express

A simple REST API built with Node.js and Express. It exposes the four standard
operations (GET, POST, PUT, DELETE) over one resource: **books**. Data is JSON in
and JSON out, and missing records return correct status codes.

## How to run

```bash
npm install
npm start
```

The server starts at `http://localhost:3000`.

## Endpoints

| Method | Route        | Description        | Success | Errors        |
|--------|--------------|--------------------|---------|---------------|
| GET    | /books       | List all books     | 200     |               |
| GET    | /books/:id   | Get one book       | 200     | 404           |
| POST   | /books       | Create a book      | 201     | 400           |
| PUT    | /books/:id   | Update a book      | 200     | 400, 404      |
| DELETE | /books/:id   | Delete a book      | 200     | 404           |

A book looks like: `{ "id": 1, "title": "Clean Code", "author": "Robert C. Martin" }`

## Try it with curl

```bash
# List all
curl http://localhost:3000/books

# Get one
curl http://localhost:3000/books/1

# Create
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Refactoring","author":"Martin Fowler"}'

# Update
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Clean Code (2nd ed)","author":"Robert C. Martin"}'

# Delete
curl -X DELETE http://localhost:3000/books/1

# Missing record -> 404
curl -i http://localhost:3000/books/999
```

## Decisions I made

- **In-memory storage:** the task only asks for an API, so books are kept in an
  array. Data resets when the server restarts. A database comes in the next task.
- **Validation:** `title` and `author` are required strings; otherwise the API
  returns `400`.
- **Status codes:** `201` for created, `404` for missing records, `400` for bad
  input or invalid JSON.
