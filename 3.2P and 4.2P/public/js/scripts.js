const postBook = (bookData) => {
  fetch("/api/books", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(bookData)
  })
    .then((res) => res.json())
    .then((response) => {
      if (response.statusCode === 201) {
        M.toast({ html: "Book saved to DevShelf!", classes: "teal darken-2" });
        document.getElementById("bookForm").reset();
        const modalInstance = M.Modal.getInstance(document.getElementById("modal1"));
        modalInstance.close();
        getBooks();
      } else {
        M.toast({ html: "Error: " + response.message, classes: "red darken-2" });
      }
    })
    .catch((err) => console.error("Error saving book:", err));
};

const submitForm = () => {
  const formData = {
    title: document.getElementById("book_title").value.trim(),
    author: document.getElementById("book_author").value.trim(),
    category: document.getElementById("book_category").value.trim(),
    recommendedBy: document.getElementById("recommended_by").value.trim() || "Anonymous",
    description: document.getElementById("book_description").value.trim(),
    image: "images/book1.png"
  };

  if (!formData.title || !formData.author || !formData.category || !formData.description) {
    M.toast({ html: "Please fill in all required fields.", classes: "orange darken-3" });
    return;
  }

  postBook(formData);
};

const addCards = (items) => {
  const cardSection = document.getElementById("card-section");
  cardSection.innerHTML = "";
  items.forEach((item) => {
    cardSection.innerHTML += `
      <div class="col s12 m4 center-align">
        <div class="card medium">
          <div class="card-image waves-effect waves-block waves-light">
            <img class="activator" src="${item.image}" alt="${item.title}">
          </div>
          <div class="card-content">
            <span class="card-title activator grey-text text-darken-4">
              ${item.title}<i class="material-icons right">more_vert</i>
            </span>
            <p class="teal-text text-darken-2"><strong>${item.author}</strong> &bull; ${item.category}</p>
          </div>
          <div class="card-reveal">
            <span class="card-title grey-text text-darken-4">
              ${item.title}<i class="material-icons right">close</i>
            </span>
            <p class="grey-text text-darken-1"><em>Recommended by ${item.recommendedBy}</em></p>
            <p class="card-text">${item.description}</p>
          </div>
        </div>
      </div>`;
  });
};

const getBooks = () => {
  fetch("/api/books")
    .then((res) => res.json())
    .then((response) => {
      if (response.statusCode === 200) {
        addCards(response.data);
      }
    })
    .catch((err) => console.error("Error loading books:", err));
};

document.addEventListener("DOMContentLoaded", () => {
  M.Materialbox.init(document.querySelectorAll(".materialboxed"));
  M.Modal.init(document.querySelectorAll(".modal"));
  document.getElementById("formSubmit").addEventListener("click", submitForm);
  getBooks();
});