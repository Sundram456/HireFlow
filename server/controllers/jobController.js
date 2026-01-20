const Job = require('../models/Job');

// @desc    Post a new job
// @route   POST /api/jobs/post
// @access  Private (Company)
const postJob = async (req, res) => {
    try {
        const { title, description, location, category, level, salary } = req.body;

        const job = await Job.create({
            title,
            description,
            location,
            category,
            level,
            salary,
            companyId: req.company._id
        });

        res.status(201).json({ success: true, job });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all jobs (with filters)
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
    try {
        // Basic filtering can be added here
        const jobs = await Job.find({ visible: true }).populate('companyId', 'name image email');
        res.json({ success: true, jobs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id).populate('companyId', 'name image email');
        if (job) {
            res.json({ success: true, job });
        } else {
            res.status(404).json({ success: false, message: 'Job not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get company jobs
// @route   GET /api/jobs/company/posted
// @access  Private (Company)
const getCompanyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ companyId: req.company._id });
        res.json({ success: true, jobs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Change job visibility
// @route   POST /api/jobs/visibility
// @access  Private (Company)
const toggleJobVisibility = async (req, res) => {
    try {
        const { id } = req.body;
        const job = await Job.findOne({ _id: id, companyId: req.company._id });

        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        job.visible = !job.visible;
        await job.save();
        res.json({ success: true, job });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { postJob, getJobs, getJobById, getCompanyJobs, toggleJobVisibility };
