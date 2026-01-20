const User = require('../models/User');
const Application = require('../models/Application');
const Job = require('../models/Job');
const cloudinary = require('cloudinary').v2;

// @desc    Apply for a job
// @route   POST /api/users/apply
// @access  Private (Clerk User)
const applyForJob = async (req, res) => {
    try {
        const { jobId } = req.body;
        const { userId } = req.auth; // From Clerk middleware

        // Find user by Clerk ID
        const user = await User.findOne({ clerkId: userId });
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found in DB' });
        }

        // Check if already applied
        const existingApplication = await Application.findOne({ userId: user._id, jobId });
        if (existingApplication) {
            return res.status(400).json({ success: false, message: 'Already applied for this job' });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({ success: false, message: 'Job not found' });
        }

        await Application.create({
            userId: user._id,
            jobId,
            companyId: job.companyId,
            status: 'Pending'
        });

        res.json({ success: true, message: 'Application submitted successfully' });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get user applications
// @route   GET /api/users/applications
// @access  Private (Clerk User)
const getUserApplications = async (req, res) => {
    try {
        const { userId } = req.auth;
        const user = await User.findOne({ clerkId: userId });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        const applications = await Application.find({ userId: user._id })
            .populate('companyId', 'name email image')
            .populate('jobId', 'title location salary level type');

        res.json({ success: true, applications });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update user profile (Resume)
// @route   POST /api/users/update-resume
// @access  Private (Clerk User)
const updateUserResume = async (req, res) => {
    try {
        const { userId } = req.auth;
        // Resume URL from Cloudinary via Multer
        const resume = req.file ? req.file.path : null;

        if (!resume) {
            return res.status(400).json({ success: false, message: 'No resume file uploaded' });
        }

        const user = await User.findOneAndUpdate(
            { clerkId: userId },
            { resume: resume },
            { new: true, upsert: true } // Create if not exists (sync)
        );

        res.json({ success: true, user });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { applyForJob, getUserApplications, updateUserResume };
