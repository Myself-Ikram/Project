const jwt = require('jsonwebtoken');
const Admin = require('../models/adminModels/AdminRegister')
const verifyAdminToken = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', ''); // Get token from headers
  if (!token) {
    return res.status(403).json({ message: 'Access Denied' }); // No token found
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key');
    req.user = decoded; // Attach user data to request object
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid Token' }); // Token invalid
  }
};

module.exports = verifyAdminToken