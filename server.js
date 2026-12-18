const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies
app.use(express.json());

// In-memory "database" for the books resource
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin" },
  { id: 2, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
];
let nextId = 3;

// Helper: validate request body
function validateBook(body) {
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return "Field 'title' is required and must be a non-empty string";
  }
  if (typeof body.author !== "string" || !body.author.trim()) {
    return "Field 'author' is required and must be a non-empty string";
  }
  return null;
}

// GET /books - list all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - get one book
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.status(200).json(book);
});

// POST /books - create a book
app.post("/books", (req, res) => {
  const error = validateBook(req.body);
  if (error) {
    return res.status(400).json({ error });
  }
  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book
app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  const error = validateBook(req.body);
  if (error) {
    return res.status(400).json({ error });
  }
  book.title = req.body.title.trim();
  book.author = req.body.author.trim();
  res.status(200).json(book);
});

// DELETE /books/:id - delete a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "Book not found" });
  }
  const [deleted] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted", book: deleted });
});

// Unknown routes -> 404 JSON
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Invalid JSON body and other errors -> JSON
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
