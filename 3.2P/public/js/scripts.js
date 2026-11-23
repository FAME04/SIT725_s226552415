const submitForm = () => {
  const formData = {
    first_name: document.getElementById("first_name").value,
    last_name: document.getElementById("last_name").value,
    book_title: document.getElementById("book_title").value,
    email: document.getElementById("email").value
  };
  console.log("Form Data Submitted: ", formData);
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
            <p><a href="#!">${item.link}</a></p>
          </div>
          <div class="card-reveal">
            <span class="card-title grey-text text-darken-4">
              ${item.title}<i class="material-icons right">close</i>
            </span>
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