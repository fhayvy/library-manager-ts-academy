import mongoose from 'mongoose';

const bookSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required']
    },
    isbn: {
        type: String,
        unique: true
    },
    authors: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author",
        required: true
    }],
    status: {
        type: String,
        enum: ['IN', 'OUT'],
        default: 'IN'
    },
    borrowedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        default: null
    },
    issuedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Attendant",
        default: null
    },
    returnDate: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
})

const Book = mongoose.model('Book', bookSchema);
export default Book
