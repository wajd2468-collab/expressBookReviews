
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password required"
        });
    }

    if (users.some(user => user.username === username)) {
        return res.status(409).json({
            message: "User already exists"
        });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered"
    });
});

// Get the book list available in the shop

public_users.get('/', function (req, res) {
    return res.status(200).json(books);
});
// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn]);
});
  
// Get book details based on author

public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    const result = Object.values(books).filter(
        book => book.author === author
    );
    return res.status(200).json(result);
});
// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    const result = Object.values(books).filter(
        book => book.title === title
    );
    return res.status(200).json(result);
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    return res.status(200).json(books[isbn].reviews);
});
module.exports.general = public_users;

const axios = require('axios');
const BASE_URL = 'http://localhost:5001';

// Task 10: Get all books using Promises
function getAllBooks() {
    return axios.get(`${BASE_URL}/`)
        .then(response => response.data);
}

// Task 11: Search by ISBN
async function getBookByISBN(isbn) {
    const response = await axios.get(
        `${BASE_URL}/isbn/${isbn}`
    );
    return response.data;
}

// Task 12: Search by Author
async function getBooksByAuthor(author) {
    const response = await axios.get(
        `${BASE_URL}/author/${encodeURIComponent(author)}`
    );
    return response.data;
}

// Task 13: Search by Title
async function getBooksByTitle(title) {
    const response = await axios.get(
        `${BASE_URL}/title/${encodeURIComponent(title)}`
    );
    return response.data;
}



const axios = require('axios');
const BASE = 'http://localhost:5001';

// All books
const getAllBooks = async () => {
  try {
    const res = await axios.get(`${BASE}/`);
    console.log(res.data);
  } catch (e) { console.error(e.message); }
};

// By ISBN (Promise callbacks)
const getByISBN = (isbn) => {
  axios.get(`${BASE}/isbn/${isbn}`)
    .then(res => console.log(res.data))
    .catch(e => console.error(e.message));
};

// By author
const getByAuthor = async (author) => {
  try {
    const res = await axios.get(`${BASE}/author/${encodeURIComponent(author)}`);
    console.log(res.data);
  } catch (e) { console.error(e.message); }
};

// By title
const getByTitle = async (title) => {
  try {
    const res = await axios.get(`${BASE}/title/${encodeURIComponent(title)}`);
    console.log(res.data);
  } catch (e) { console.error(e.message); }
};


module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
