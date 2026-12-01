const mongoose = require("mongoose");
const Book = require("./models/book");

const sampleBooks = [
  {
    title: "Foundations of Pure Mathematics",
    author: "Ian Stewart & David Tall",
    category: "Logic & Proofs",
    image: "images/book1.png",
    recommendedBy: "DevShelf Curator",
    description: "An introduction to mathematical logic, proof techniques, set theory, and abstract algebraic structures."
  },
  {
    title: "Linear Algebra & Geometry",
    author: "Gilbert Strang",
    category: "Linear Algebra",
    image: "images/book2.png",
    recommendedBy: "DevShelf Curator",
    description: "A visual and computational guide covering vector spaces, matrices, eigenvalues, and geometric transformations."
  },
  {
    title: "Calculus & Discrete Structures",
    author: "Kenneth H. Rosen",
    category: "Discrete Mathematics",
    image: "images/book3.png",
    recommendedBy: "DevShelf Curator",
    description: "Core principles of differential calculus, combinatorics, and number theory for science and engineering."
  }
];

async function seedDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/devshelfDB");
    console.log("Connected to MongoDB for seeding...");

    await Book.deleteMany({});
    await Book.insertMany(sampleBooks);

    console.log("Sample books inserted into devshelfDB!");
  } catch (err) {
    console.error("Error seeding database:", err);
  } finally {
    await mongoose.connection.close();
  }
}

seedDB();