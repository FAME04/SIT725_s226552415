const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const booksRoutes = require('./routes/books.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Hardcoded MongoDB URI matching seed.js
const MONGO_URI = 'mongodb://127.0.0.1:27017/booksCatalogDB';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Mount API routes
app.use('/api/books', booksRoutes);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB (booksCatalogDB)');
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });