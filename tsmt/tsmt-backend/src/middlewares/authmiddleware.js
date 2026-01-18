// middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT and check user roles
 * @param  {...string} allowedRoles - Roles allowed to access the route (e.g., 'admin', 'client')
 */
const authMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Extract token from Authorization header
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET); // Ensure this secret is set in .env

      req.user = decoded; // Attach user payload to request

      // Role check
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Forbidden. You do not have access.' });
      }

      next(); // Token valid and role authorized
    } catch (err) {
      console.error('Auth middleware error:', err);
      return res.status(401).json({ message: 'Invalid or expired token' });
    }
  };
};

module.exports = authMiddleware;
