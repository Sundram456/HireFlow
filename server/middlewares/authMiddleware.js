const jwt = require('jsonwebtoken');
const { ClerkExpressRequireAuth } = require('@clerk/clerk-sdk-node');
const Company = require('../models/Company');

// Protect Company Routes (JWT)
const protectCompany = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            req.company = await Company.findById(decoded.id).select('-password');
            if (!req.company) {
                return res.status(401).json({ message: 'Company not found' });
            }
            next();
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// Protect User Routes (Clerk)
// This middleware will add auth to req object: req.auth = { userId, sessionId, getToken, claims }
const protectUser = ClerkExpressRequireAuth({
    // Optional: Add configuration if needed, usually picks up from env
});

module.exports = { protectCompany, protectUser };
