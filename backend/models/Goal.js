const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        maxlength: 100 // keep it short as per design
    },
    completed: {
        type: Boolean,
        default: false
    },
    date: {
        type: String, // Store as YYYY-MM-DD for easy querying per day
        required: true,
        index: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Goal', GoalSchema);
