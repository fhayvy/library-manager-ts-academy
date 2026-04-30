import Author from "../models/authors.js";
import Book from "../models/books.js";

// Creating an Author in the database
export const createAuthor = async (req, res) => {
    try {
        const author = await Author.create(req.body);
        res.status(201).json({
            success: true,
            data: author
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


export const getAuthors = async (req, res) => {
    try {
        const authors = await Author.find();
        res.status(200).json({
            success: true,
            count: authors.length,
            data: authors
        })      
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};


export const getAuthor = async (req, res) => {
    try {
        const author = await Author.findById(req.params.id);
        if (!author) {
            return res.status(404).json({
                success: false,
                error: "Author not found"
            })
        }
        res.status(200).json({
            success: true,
            data: author
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
}


export const updateAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true, runValidators: true}
        );

        if (!author) {
            return res.status(404).json({
                success: false,
                error: "Author not found"
            })
        }
        res.status(200).json({
            success: true,
            data: author
        })
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        })
    }
};


export const deleteAuthor = async (req, res) => {
    try {
        const author = await Author.findByIdAndDelete(req.params.id);
        if (!author) {
            res.status(404).json({
                success: false,
                error: "Author not found"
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
};