const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, default: "images/book1.png" },
  recommendedBy: { type: String, default: "DevShelf Curator" },
  description: { type: String, required: true }
});

module.exports = mongoose.model("Book", BookSchema);