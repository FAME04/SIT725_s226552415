document.addEventListener('DOMContentLoaded', () => {
  const getBooksBtn = document.getElementById('get-books-btn');
  const booksList = document.getElementById('books-list');
  const bookDetails = document.getElementById('book-details');

  getBooksBtn.addEventListener('click', () => {
    fetch('/api/books')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        return response.json();
      })
      .then((result) => {
        const books = result.data || result;
        booksList.innerHTML = '';
        bookDetails.classList.add('hidden');

        books.forEach((book) => {
          const li = document.createElement('li');
          li.textContent = `${book.title} ${book.price} AUD`;
          li.addEventListener('click', () => {
            document
              .querySelectorAll('#books-list li')
              .forEach((item) => item.classList.remove('active'));
            li.classList.add('active');
            loadBookDetails(book.id);
          });
          booksList.appendChild(li);
        });
      })
      .catch((error) => {
        console.error('Error fetching books:', error);
      });
  });

  function loadBookDetails(id) {
    fetch(`/api/books/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch book details');
        }
        return response.json();
      })
      .then((result) => {
        const book = result.data || result;
        document.getElementById('detail-title').textContent = book.title;
        document.getElementById('detail-author').textContent = book.author;
        document.getElementById('detail-year').textContent = book.year;
        document.getElementById('detail-genre').textContent = book.genre;
        document.getElementById('detail-summary').textContent = book.summary;
        document.getElementById('detail-price').textContent = book.price;
        bookDetails.classList.remove('hidden');
      })
      .catch((error) => {
        console.error('Error fetching book details:', error);
      });
  }
});