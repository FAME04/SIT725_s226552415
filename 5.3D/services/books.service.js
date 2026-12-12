const mongoose = require('mongoose');
const Book = require('../models/book.model');

const ALLOWED_FIELDS = ['id', 'title', 'author', 'year', 'genre', 'summary', 'price'];
const UPDATABLE_FIELDS = ['title', 'author', 'year', 'genre', 'summary', 'price'];

function createHttpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function validatePayload(payload, { isUpdate = false } = {}) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw createHttpError(400, 'Request body must be a valid JSON object.');
  }

  const keys = Object.keys(payload);
  if (keys.length === 0) {
    throw createHttpError(400, 'Request body cannot be empty.');
  }

  // 1. Enforce id immutability on update
  if (isUpdate && Object.prototype.hasOwnProperty.call(payload, 'id')) {
    throw createHttpError(400, "Field 'id' is immutable and cannot be modified on update.");
  }

  // 2. Reject any unexpected/unknown fields
  const permittedFields = isUpdate ? UPDATABLE_FIELDS : ALLOWED_FIELDS;
  const extraFields = keys.filter((key) => !permittedFields.includes(key));
  if (extraFields.length > 0) {
    throw createHttpError(400, `Unexpected field(s) not allowed: ${extraFields.join(', ')}.`);
  }

  // 3. Ensure all required fields are present on create
  if (!isUpdate) {
    for (const field of ALLOWED_FIELDS) {
      if (payload[field] === undefined || payload[field] === null) {
        throw createHttpError(400, `Missing required field: '${field}'.`);
      }
    }
  }

  // 4. Strict type checks (prevents Mongoose from silently auto-casting wrong JSON types)
  if (Object.prototype.hasOwnProperty.call(payload, 'id')) {
    if (typeof payload.id !== 'string') {
      throw createHttpError(400, "Field 'id' must be a string.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'title')) {
    if (typeof payload.title !== 'string') {
      throw createHttpError(400, "Field 'title' must be a string.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'author')) {
    if (typeof payload.author !== 'string') {
      throw createHttpError(400, "Field 'author' must be a string.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'year')) {
    if (typeof payload.year !== 'number' || !Number.isInteger(payload.year)) {
      throw createHttpError(400, "Field 'year' must be a whole integer.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'genre')) {
    if (typeof payload.genre !== 'string') {
      throw createHttpError(400, "Field 'genre' must be a string.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'summary')) {
    if (typeof payload.summary !== 'string') {
      throw createHttpError(400, "Field 'summary' must be a string.");
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'price')) {
    const raw = payload.price;
    if (typeof raw !== 'string' && typeof raw !== 'number') {
      throw createHttpError(400, "Field 'price' must be a numeric string or number in AUD.");
    }
    const priceStr = String(raw).trim();
    if (!/^\d+(\.\d{1,2})?$/.test(priceStr)) {
      throw createHttpError(400, "Field 'price' must be a non-negative AUD number with up to 2 decimal places.");
    }
  }
}

const getAllBooks = async () => {
  return await Book.find({});
};

const getBookById = async (id) => {
  return await Book.findOne({ id });
};

const createBook = async (payload) => {
  validatePayload(payload, { isUpdate: false });

  const trimmedId = payload.id.trim();
  const existing = await Book.findOne({ id: trimmedId });
  if (existing) {
    throw createHttpError(409, `Book with id '${trimmedId}' already exists.`);
  }

  const book = new Book({
    id: trimmedId,
    title: payload.title.trim(),
    author: payload.author.trim(),
    year: payload.year,
    genre: payload.genre.trim(),
    summary: payload.summary.trim(),
    price: mongoose.Types.Decimal128.fromString(parseFloat(payload.price).toFixed(2))
  });

  return await book.save();
};

const updateBook = async (id, payload) => {
  validatePayload(payload, { isUpdate: true });

  const book = await Book.findOne({ id });
  if (!book) {
    throw createHttpError(404, `Book with id '${id}' not found.`);
  }

  if (payload.title !== undefined) book.title = payload.title.trim();
  if (payload.author !== undefined) book.author = payload.author.trim();
  if (payload.year !== undefined) book.year = payload.year;
  if (payload.genre !== undefined) book.genre = payload.genre.trim();
  if (payload.summary !== undefined) book.summary = payload.summary.trim();
  if (payload.price !== undefined) {
    book.price = mongoose.Types.Decimal128.fromString(parseFloat(payload.price).toFixed(2));
  }

  return await book.save();
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook
};