const booksService = require('../services/books.service');

const DEVELOPED_BY = 's226552415';

const getAllBooks = async (req, res) => {
  try {
    const books = await booksService.getAllBooks();
    res.status(200).json({
      statusCode: 200,
      data: books,
      message: 'Books retrieved successfully',
      developedBy: DEVELOPED_BY
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: 'Error retrieving books',
      error: error.message,
      developedBy: DEVELOPED_BY
    });
  }
};

const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await booksService.getBookById(id);

    if (!book) {
      return res.status(404).json({
        statusCode: 404,
        message: `Book with id '${id}' not found`,
        developedBy: DEVELOPED_BY
      });
    }

    res.status(200).json({
      statusCode: 200,
      data: book,
      message: 'Book retrieved successfully',
      developedBy: DEVELOPED_BY
    });
  } catch (error) {
    res.status(500).json({
      statusCode: 500,
      message: 'Error retrieving book',
      error: error.message,
      developedBy: DEVELOPED_BY
    });
  }
};

const createBook = async (req, res) => {
  try {
    const createdBook = await booksService.createBook(req.body);
    return res.status(201).json({
      statusCode: 201,
      data: createdBook,
      message: 'Book created successfully',
      developedBy: DEVELOPED_BY
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        statusCode: error.statusCode,
        message: error.message,
        developedBy: DEVELOPED_BY
      });
    }
    if (error.code === 11000) {
      return res.status(409).json({
        statusCode: 409,
        message: 'Conflict: Duplicate book id',
        developedBy: DEVELOPED_BY
      });
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        statusCode: 400,
        message: error.message,
        developedBy: DEVELOPED_BY
      });
    }
    return res.status(500).json({
      statusCode: 500,
      message: 'Error creating book',
      error: error.message,
      developedBy: DEVELOPED_BY
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBook = await booksService.updateBook(id, req.body);
    return res.status(200).json({
      statusCode: 200,
      data: updatedBook,
      message: 'Book updated successfully',
      developedBy: DEVELOPED_BY
    });
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({
        statusCode: error.statusCode,
        message: error.message,
        developedBy: DEVELOPED_BY
      });
    }
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({
        statusCode: 400,
        message: error.message,
        developedBy: DEVELOPED_BY
      });
    }
    return res.status(500).json({
      statusCode: 500,
      message: 'Error updating book',
      error: error.message,
      developedBy: DEVELOPED_BY
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook
};