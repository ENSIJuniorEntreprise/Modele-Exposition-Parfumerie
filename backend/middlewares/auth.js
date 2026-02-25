const authMiddleware = (req, res, next) => {
    // Check for a simple header token
    const token = req.headers['authorization'];

    if (token === 'admin-secret-token-123') {
        next();
    } else {
        res.status(403).json({ success: false, message: 'Accès interdit. Admin uniquement.' });
    }
};

module.exports = authMiddleware;
