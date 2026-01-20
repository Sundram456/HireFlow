const express = require('express');
const router = express.Router();
const { getCompanyApplications, changeApplicationStatus } = require('../controllers/applicationController');
const { protectCompany } = require('../middlewares/authMiddleware');

router.get('/company', protectCompany, getCompanyApplications);
router.post('/status', protectCompany, changeApplicationStatus);

module.exports = router;
