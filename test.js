// test.js
const { fetchAllBooks, searchByISBN, searchByAuthor, searchByTitle } = require("./app");

// Task 10: Async callback
fetchAllBooks((err, data) => {
  if (err) console.error("Error:", err.message);
  else console.log("All Books:", data);
});

// Task 11: Promises
searchByISBN("123")
  .then(res => console.log("By ISBN:", res.data))
  .catch(err => console.error(err.message));

// Task 12: By Author
(async () => {
  try {
    const books = await searchByAuthor("J.K. Rowling");
    console.log("By Author:", books);
  } catch (err) {
    console.error(err.message);
  }
})();

// Task 13: By Title
(async () => {
  try {
    const books = await searchByTitle("Harry Potter");
    console.log("By Title:", books);
  } catch (err) {
    console.error(err.message);
  }
})();
