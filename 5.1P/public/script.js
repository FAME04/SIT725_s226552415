document.addEventListener('DOMContentLoaded', () => {
  fetch('/api/books')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }
      return response.json();
    })
    .then((result) => {
      const booksList = document.getElementById('books-list');
      const books = result.data || result;

      books.forEach((book) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="book-title">${book.title}</span> — <span class="book-author">${book.author}</span>`;
        booksList.appendChild(li);
      });
    })
    .catch((error) => {
      console.error('Error loading books:', error);
    });
});