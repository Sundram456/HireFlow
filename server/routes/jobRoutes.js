const express = require('express');
const router = express.Router();
const { postJob, getJobs, getJobById, getCompanyJobs, toggleJobVisibility } = require('../controllers/jobController');
const { protectCompany } = require('../middlewares/authMiddleware');

router.post('/post', protectCompany, postJob);
router.get('/', getJobs);
router.get('/company/posted', protectCompany, getCompanyJobs);
router.get('/:id', getJobById);
router.post('/visibility', protectCompany, toggleJobVisibility);

module.exports = router;
