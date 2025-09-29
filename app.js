// app.js
const express = require("express");
const bodyParser = require("body-parser");
const axios = require("axios");

const app = express();
app.use(bodyParser.json());

// =================== MOCK DATA ===================
let books = {
  "123": {
    title: "Harry Potter",
    author: "J.K. Rowling",
    reviews: { user1: "Amazing book!" }
  },
  "456": {
    title: "The Alchemist",
    author: "Paulo Coelho",
    reviews: { user2: "Inspiring read." }
  }
};

let users = {
  user1: { username: "user1", password: "12345" },
  user2: { username: "user2", password: "abcde" }
};

// =================== HOME ROUTE ===================
app.get("/", (req, res) => {
  res.send(`
    <h1>📚 Welcome to Bookstore API</h1>
    <p>Available routes:</p>
    <ul>
      <li>GET /books</li>
      <li>GET /books/isbn/:isbn</li>
      <li>GET /books/author/:author</li>
      <li>GET /books/title/:title</li>
      <li>GET /books/:isbn/reviews</li>
      <li>POST /users/register</li>
      <li>POST /users/login</li>
      <li>PUT /books/:isbn/reviews</li>
      <li>DELETE /books/:isbn/reviews</li>
    </ul>
  `);
});

// =================== TASKS 1 - 7 (General Users) ===================

// Task 1: Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
app.get("/books/isbn/:isbn", (req, res) => {
  const { isbn } = req.params;
  res.json(books[isbn] || { error: "Book not found" });
});

// Task 3: Get books by Author
app.get("/books/author/:author", (req, res) => {
  const { author } = req.params;
  let result = {};
  for (let isbn in books) {
    if (books[isbn].author.toLowerCase() === author.toLowerCase()) {
      result[isbn] = books[isbn];
    }
  }
  res.json(result);
});

// Task 4: Get books by Title
app.get("/books/title/:title", (req, res) => {
  const { title } = req.params;
  let result = {};
  for (let isbn in books) {
    if (books[isbn].title.toLowerCase() === title.toLowerCase()) {
      result[isbn] = books[isbn];
    }
  }
  res.json(result);
});

// Task 5: Get book reviews
app.get("/books/:isbn/reviews", (req, res) => {
  const { isbn } = req.params;
  res.json(books[isbn]?.reviews || { error: "No reviews found" });
});

// Task 6: Register new user
app.post("/users/register", (req, res) => {
  const { username, password } = req.body;
  if (users[username]) {
    return res.status(400).json({ error: "User already exists" });
  }
  users[username] = { username, password };
  res.json({ message: "User registered successfully" });
});

// Task 7: Login as registered user
app.post("/users/login", (req, res) => {
  const { username, password } = req.body;
  if (users[username] && users[username].password === password) {
    return res.json({ message: "Login successful", token: "FAKE-TOKEN-" + username });
  }
  res.status(401).json({ error: "Invalid credentials" });
});

// =================== TASKS 8 - 9 (Registered Users) ===================

// Task 8: Add/Modify review
app.put("/books/:isbn/reviews", (req, res) => {
  const { isbn } = req.params;
  const { user, review } = req.body;
  if (!books[isbn]) return res.status(404).json({ error: "Book not found" });
  books[isbn].reviews[user] = review;
  res.json({ message: "Review added/updated", reviews: books[isbn].reviews });
});

// Task 9: Delete review
app.delete("/books/:isbn/reviews", (req, res) => {
  const { isbn } = req.params;
  const { user } = req.body;
  if (!books[isbn]) return res.status(404).json({ error: "Book not found" });
  if (books[isbn].reviews[user]) {
    delete books[isbn].reviews[user];
    return res.json({ message: "Review deleted", reviews: books[isbn].reviews });
  }
  res.status(400).json({ error: "No review by this user" });
});

// =================== TASKS 10 - 13 (Methods with Axios) ===================
const BASE_URL = "http://localhost:3000";

// Task 10: Async callback
async function fetchAllBooks(callback) {
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    callback(null, response.data);
  } catch (err) {
    callback(err, null);
  }
}

// Task 11: Promises (ISBN)
function searchByISBN(isbn) {
  return axios.get(`${BASE_URL}/books/isbn/${isbn}`);
}

// Task 12: Author
async function searchByAuthor(author) {
  const response = await axios.get(`${BASE_URL}/books/author/${author}`);
  return response.data;
}

// Task 13: Title
async function searchByTitle(title) {
  const response = await axios.get(`${BASE_URL}/books/title/${title}`);
  return response.data;
}

// =================== START SERVER ===================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`📚 Bookstore API running at http://localhost:${PORT}`);
});

module.exports = { fetchAllBooks, searchByISBN, searchByAuthor, searchByTitle };
