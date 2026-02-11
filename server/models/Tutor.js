const mongoose = require('mongoose');

const TutorSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    subjects: [String],
    pricePerHour: Number,
    availability: [String], // e.g., ["Monday 10am-12pm"]
    bookings: [{
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        date: Date,
        status: {
            type: String,
            enum: ['pending', 'confirmed', 'completed'],
            default: 'pending',
        },
    }],
});

module.exports = mongoose.model('Tutor', TutorSchema);
