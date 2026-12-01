const express = require("express");
const mongoose = require("mongoose");
const Book = require("./models/book");

const app = express();

app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/devshelfDB");

mongoose.connection.on("connected", () => {
  console.log("Connected to MongoDB (devshelfDB)!");
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

// GET all books from MongoDB
app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find({});
    res.json({ statusCode: 200, data: books, message: "Success" });
  } catch (err) {
    res.status(500).json({ statusCode: 500, message: err.message });
  }
});

// POST a new book recommendation to MongoDB
app.post("/api/books", async (req, res) => {
  try {
    const { title, author, category, image, recommendedBy, description } = req.body;
    const newBook = new Book({
      title,
      author,
      category,
      image: image || "images/book1.png",
      recommendedBy,
      description
    });
    const savedBook = await newBook.save();
    res.status(201).json({
      statusCode: 201,
      data: savedBook,
      message: "Book added successfully"
    });
  } catch (err) {
    res.status(400).json({ statusCode: 400, message: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("App listening to: " + port);
});