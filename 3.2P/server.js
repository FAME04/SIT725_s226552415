const express = require("express");
const app = express();

app.use(express.static(__dirname + "/public"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const cardList = [
  {
    title: "Foundations of Pure Mathematics",
    image: "images/book1.png",
    link: "About Pure Mathematics",
    description: "An introduction to mathematical logic, proof techniques, set theory, and abstract algebraic structures."
  },
  {
    title: "Linear Algebra & Geometry",
    image: "images/book2.png",
    link: "About Linear Algebra",
    description: "A visual and computational guide covering vector spaces, matrices, eigenvalues, and geometric transformations."
  },
  {
    title: "Calculus & Discrete Structures",
    image: "images/book3.png",
    link: "About Calculus & Discrete Math",
    description: "Core principles of differential calculus, combinatorics, and number theory for science and engineering."
  }
];

app.get("/api/books", (req, res) => {
  res.json({ statusCode: 200, data: cardList, message: "Success" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("App listening to: " + port);
});