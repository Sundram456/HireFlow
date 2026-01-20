const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    clerkId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    resume: {
        type: String, // URL to Cloudinary
        default: ""
    },
    image: {
        type: String,
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
