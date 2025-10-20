const mongoose = require('mongoose');

const IncomeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxLength: 50,  // This is fine, max length for a string is okay
    },
    amount: {
        type: Number,
        required: true,
        max: 9999999999,  // Set a maximum for the amount (not maxLength)
    },
    type: {
        type: String,
        default: "income",
    },
    date: {
        type: Date,
        required: true,
        trim: true,
    },
    category: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        maxLength: 255,  // Increased length (you can adjust this as needed)
        trim: true,
    },
}, { timestamps: true });

module.exports = mongoose.model('Income', IncomeSchema);
