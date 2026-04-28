import mongoose from 'mongoose';

const authorSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    bio: {
        type: String
    }
}, {
    timestamps: true
});

const Author = mongoose.model('Author', authorSchema);
export default Author;