const express = require("express");
const router = express.Router();

// Temporary in-memory data
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { id: 2, title: "You Don’t Know JS", author: "Kyle Simpson", year: 2015 }
];

// GET all books
router.get("/", (req, res) => {
  res.json(books);
});

// GET book by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// POST add new book
router.post("/", (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ message: "title, author, and year required" });
  }
  const newId = books.length ? Math.max(...books.map(b => b.id)) + 1 : 1;
  const newBook = { id: newId, title, author, year };
  books.push(newBook);
  res.status(201).json({ message: "Book added", book: newBook });
});

// PUT update book (replace all fields)
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return res.status(404).json({ message: "Book not found" });

  const { title, author, year } = req.body;
  if (!title || !author || !year) {
    return res.status(400).json({ message: "All fields required for PUT" });
  }

  books[index] = { id, title, author, year };
  res.json({ message: "Book updated", book: books[index] });
});

// DELETE book
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const exists = books.some(b => b.id === id);
  if (!exists) return res.status(404).json({ message: "Book not found" });

  books = books.filter(b => b.id !== id);
  res.json({ message: "Book deleted", remaining: books });
});

module.exports = router;