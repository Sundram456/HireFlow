const express = require('express');
const router = express.Router();
const { registerCompany, loginCompany, getCompanyProfile } = require('../controllers/companyController');
const { protectCompany } = require('../middlewares/authMiddleware');
const upload = require('../config/cloudinary');

// Register with image upload
router.post('/register', upload.single('image'), registerCompany);
router.post('/login', loginCompany);
router.get('/me', protectCompany, getCompanyProfile);

module.exports = router;
