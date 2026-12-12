const mongoose = require('mongoose');

const CURRENT_YEAR = new Date().getFullYear();

const ALLOWED_GENRES = [
  'Classic',
  'Historical Fiction',
  'Science Fiction',
  'Fantasy',
  'Fiction',
  'Non-Fiction',
  'Mystery',
  'Biography',
  'History',
  'Technology',
  'Other'
];

const bookSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: [true, 'Book id is required.'],
      unique: true,
      immutable: true,
      trim: true,
      minlength: [2, 'Book id must be at least 2 characters long.'],
      maxlength: [30, 'Book id cannot exceed 30 characters.'],
      match: [/^[a-zA-Z0-9_-]+$/, 'Book id may only contain letters, numbers, hyphens, and underscores.']
    },
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
      minlength: [2, 'Title must be at least 2 characters long.'],
      maxlength: [150, 'Title cannot exceed 150 characters.']
    },
    author: {
      type: String,
      required: [true, 'Author is required.'],
      trim: true,
      minlength: [2, 'Author must be at least 2 characters long.'],
      maxlength: [100, 'Author cannot exceed 100 characters.']
    },
    year: {
      type: Number,
      required: [true, 'Publication year is required.'],
      min: [1450, 'Publication year cannot be earlier than 1450.'],
      max: [CURRENT_YEAR, `Publication year cannot be in the future (max ${CURRENT_YEAR}).`],
      validate: {
        validator: Number.isInteger,
        message: 'Publication year must be a whole integer.'
      }
    },
    genre: {
      type: String,
      required: [true, 'Genre is required.'],
      trim: true,
      enum: {
        values: ALLOWED_GENRES,
        message: `Genre must be one of: ${ALLOWED_GENRES.join(', ')}.`
      }
    },
    summary: {
      type: String,
      required: [true, 'Summary is required.'],
      trim: true,
      minlength: [10, 'Summary must be at least 10 characters long.'],
      maxlength: [1000, 'Summary cannot exceed 1000 characters.']
    },
    price: {
      type: mongoose.Schema.Types.Decimal128,
      required: [true, 'Price (AUD) is required.'],
      validate: {
        validator: function (val) {
          if (val === null || val === undefined) return false;
          const num = parseFloat(val.toString());
          return !Number.isNaN(num) && num >= 0.01 && num <= 9999.99;
        },
        message: 'Price must be a valid AUD amount between 0.01 and 9999.99.'
      }
    }
  },
  {
    toJSON: {
      getters: true,
      transform: (doc, ret) => {
        if (ret.price && ret.price.toString) {
          ret.price = ret.price.toString();
        }
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

const Book = mongoose.model('Book', bookSchema);
Book.ALLOWED_GENRES = ALLOWED_GENRES;
Book.CURRENT_YEAR = CURRENT_YEAR;

module.exports = Book;