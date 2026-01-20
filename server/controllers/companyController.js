const Company = require('../models/Company');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register a new company
// @route   POST /api/company/register
// @access  Public
const registerCompany = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // Image should be handled by multer middleware before this and available in req.file.path or req.file.secure_url
        // With multer-storage-cloudinary, req.file.path is the url
        const image = req.file ? req.file.path : '';

        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide all fields' });
        }

        const companyExists = await Company.findOne({ email });
        if (companyExists) {
            return res.status(400).json({ success: false, message: 'Company already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const company = await Company.create({
            name,
            email,
            password: hashedPassword,
            image
        });

        if (company) {
            res.status(201).json({
                success: true,
                _id: company._id,
                name: company.name,
                email: company.email,
                image: company.image,
                token: generateToken(company._id)
            });
        } else {
            res.status(400).json({ success: false, message: 'Invalid company data' });
        }

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Auth company & get token
// @route   POST /api/company/login
// @access  Public
const loginCompany = async (req, res) => {
    try {
        const { email, password } = req.body;
        const company = await Company.findOne({ email });

        if (company && (await bcrypt.compare(password, company.password))) {
            res.json({
                success: true,
                _id: company._id,
                name: company.name,
                email: company.email,
                image: company.image,
                token: generateToken(company._id)
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get company profile
// @route   GET /api/company/me
// @access  Private
const getCompanyProfile = async (req, res) => {
    try {
        const company = await Company.findById(req.company._id).select('-password');
        res.json({ success: true, company });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { registerCompany, loginCompany, getCompanyProfile };
