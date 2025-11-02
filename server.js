const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let books = [];

// GET /books
app.get('/books', (req, res) => {
  res.json(books);
});

// POST /books
app.post('/books', (req, res) => {
  const { book_id, title, author, price } = req.body;
  if (!book_id || !title || !author || !price) {
    return res.status(400).json({ error: "All fields required" });
  }
  books.push({ book_id, title, author, price });
  res.status(201).json({ message: 'Book added successfully' });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
