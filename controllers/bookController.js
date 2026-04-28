import Book from '../models/books.js';

export const createBook = async (req, res) => {
    try {
        const book = await Book.create(req.body);
        res.status(201).json({
            success: true,
            data: book
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


export const getBooks = async (req, res) => {
    try {
        const books = await Book.find();
        res.status(200).json({
            success: true,
            count: books.length,
            data: books
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


export const getBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id).populate('authors');
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found"
            })
        }
        res.status(200).json({
            success: true,
            data: book
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};


export const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );

        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found"
            })
        };
        res.status(200).json({
            success: true,
            data: book
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


export const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found"
            })
        }
        res.status(200).json({
            success: true,
            data: {}
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
}