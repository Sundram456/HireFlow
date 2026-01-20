const express = require('express');
const router = express.Router();
const { applyForJob, getUserApplications, updateUserResume } = require('../controllers/userController');
const { protectUser } = require('../middlewares/authMiddleware');
const upload = require('../config/cloudinary');

router.post('/apply', protectUser, applyForJob);
router.get('/applications', protectUser, getUserApplications);
router.post('/update-resume', protectUser, upload.single('resume'), updateUserResume);

module.exports = router;
