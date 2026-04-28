import mongoose from 'mongoose';

const attendantSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    staffId: {
        type: String,
        required: true
    }
}, {
    timestamps: true
})

const Attendant = mongoose.model('Attendant', attendantSchema);
export default Attendant;