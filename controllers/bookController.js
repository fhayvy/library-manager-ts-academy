import Book from '../models/books.js';
import Student from '../models/students.js';
import Attendant from '../models/attendants.js';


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

        const filter = {};
        if (req.query.author) {
            filter.authors = req.query.author;
        };

        const books = await Book.find(filter).populate('authors', 'name');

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


// Logic to borrow a book
export const borrowBook = async (req, res) => {
    try {

        const { studentId, attendantId, returnDate } = req.body;

        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found"
            })
        };

        if (book.status === "OUT") {
            return res.status(400).json({
                success: false,
                error: "Book is currently out"
            })
        };

        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({
                success: false,
                error: "Student not found"
            })
        };

        const attendant = await Attendant.findById(attendantId);
        if (!attendant) {
            return res.status(404).json({
                success: false,
                error: "Attendant not found"
            })
        };

        book.status = "OUT";
        book.borrowedBy = studentId;
        book.issuedBy = attendantId;
        book.returnDate = returnDate;

        await book.save();
        res.status(200).json({
            success: true,
            data: book
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        })
    };
};


// Logic to return book
export const returnBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

    if (!book) {
        return res.status(404).json({
            success: false,
            error: "Book not found"
        })
    };

    if (book.status === "IN") {
        return res.status(400).json({
            success: false,
            error: "Book is currently in"
        })
    };
   
    book.status = "IN";
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();
    res.status(200).json({
        success: true,
        data: book
    });

    } catch (error) {
        res.status(500).json({
        success: false,
        error: error.message
        })
    };  
};