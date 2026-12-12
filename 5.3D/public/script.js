document.addEventListener('DOMContentLoaded', () => {
  const getBooksBtn = document.getElementById('get-books-btn');
  const booksList = document.getElementById('books-list');
  const bookDetails = document.getElementById('book-details');
  const statusBanner = document.getElementById('status-banner');
  const createForm = document.getElementById('create-book-form');
  const updateForm = document.getElementById('update-book-form');

  function showStatus(message, isError = false) {
    statusBanner.textContent = message;
    statusBanner.classList.remove('hidden', 'success', 'error');
    statusBanner.classList.add(isError ? 'error' : 'success');
  }

  function parseYearInput(raw) {
    const trimmed = raw.trim();
    if (trimmed === '') return undefined;
    const num = Number(trimmed);
    return Number.isNaN(num) ? trimmed : num;
  }

  function fetchAllBooks() {
    fetch('/api/books')
      .then((res) => res.json())
      .then((result) => {
        const books = result.data || [];
        booksList.innerHTML = '';

        books.forEach((book) => {
          const li = document.createElement('li');
          li.textContent = `${book.title} (${book.id}) — $${book.price} AUD`;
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
        showStatus(`Error loading books: ${error.message}`, true);
      });
  }

  function loadBookDetails(id) {
    fetch(`/api/books/${encodeURIComponent(id)}`)
      .then((res) => res.json())
      .then((result) => {
        if (result.statusCode !== 200) {
          showStatus(`HTTP ${result.statusCode}: ${result.message}`, true);
          return;
        }
        const book = result.data;
        document.getElementById('detail-id').textContent = book.id;
        document.getElementById('detail-title').textContent = book.title;
        document.getElementById('detail-author').textContent = book.author;
        document.getElementById('detail-year').textContent = book.year;
        document.getElementById('detail-genre').textContent = book.genre;
        document.getElementById('detail-summary').textContent = book.summary;
        document.getElementById('detail-price').textContent = book.price;
        bookDetails.classList.remove('hidden');

        // Pre-fill the Update form with the selected book
        document.getElementById('update-id').value = book.id;
        document.getElementById('update-title').value = book.title;
        document.getElementById('update-author').value = book.author;
        document.getElementById('update-year').value = book.year;
        document.getElementById('update-genre').value = book.genre;
        document.getElementById('update-price').value = book.price;
        document.getElementById('update-summary').value = book.summary;
      })
      .catch((error) => {
        showStatus(`Error loading book details: ${error.message}`, true);
      });
  }

  getBooksBtn.addEventListener('click', () => {
    statusBanner.classList.add('hidden');
    fetchAllBooks();
  });

  createForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      id: document.getElementById('create-id').value,
      title: document.getElementById('create-title').value,
      author: document.getElementById('create-author').value,
      year: parseYearInput(document.getElementById('create-year').value),
      genre: document.getElementById('create-genre').value,
      price: document.getElementById('create-price').value,
      summary: document.getElementById('create-summary').value
    };

    try {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json();

      if (res.status === 201) {
        showStatus(`HTTP 201 Created: ${result.message} (ID: ${result.data.id})`, false);
        createForm.reset();
        fetchAllBooks();
      } else {
        showStatus(`HTTP ${res.status}: ${result.message}`, true);
      }
    } catch (error) {
      showStatus(`Network error: ${error.message}`, true);
    }
  });

  updateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('update-id').value.trim();
    if (!id) {
      showStatus('Select a book from the list above before updating.', true);
      return;
    }

    const payload = {
      title: document.getElementById('update-title').value,
      author: document.getElementById('update-author').value,
      year: parseYearInput(document.getElementById('update-year').value),
      genre: document.getElementById('update-genre').value,
      price: document.getElementById('update-price').value,
      summary: document.getElementById('update-summary').value
    };

    try {
      const res = await fetch(`/api/books/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json();

      if (res.status === 200) {
        showStatus(`HTTP 200 OK: ${result.message} (ID: ${result.data.id})`, false);
        fetchAllBooks();
        loadBookDetails(id);
      } else {
        showStatus(`HTTP ${res.status}: ${result.message}`, true);
      }
    } catch (error) {
      showStatus(`Network error: ${error.message}`, true);
    }
  });
});