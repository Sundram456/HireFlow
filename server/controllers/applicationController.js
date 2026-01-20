// This can be part of companyRoutes or separate.
// I'll put company specific application management in companyRoutes for now or create applicationRoutes.
// User application routes are in userRoutes.
// Company needs to see applications for their jobs.

// Re-using companyRoutes for company-side usage is cleaner, or separate applicationRoutes.
// Let's create a dedicated controller for application status changes.

const Application = require('../models/Application');

// @desc    Get applications for company
// @route   GET /api/applications/company
// @access  Private (Company)
const getCompanyApplications = async (req, res) => {
    try {
        const applications = await Application.find({ companyId: req.company._id })
            .populate('userId', 'name email resume image')
            .populate('jobId', 'title');

        res.json({ success: true, applications });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Change application status
// @route   POST /api/applications/status
// @access  Private (Company)
const changeApplicationStatus = async (req, res) => {
    try {
        const { id, status } = req.body;

        const application = await Application.findById(id);
        if (!application) {
            return res.status(404).json({ success: false, message: 'Application not found' });
        }

        // Check if company owns the job
        if (application.companyId.toString() !== req.company._id.toString()) {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        application.status = status;
        await application.save();

        res.json({ success: true, application });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getCompanyApplications, changeApplicationStatus };
