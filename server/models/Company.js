const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    image: {
        type: String, // URL to Cloudinary (Logo)
        default: ""
    }
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
