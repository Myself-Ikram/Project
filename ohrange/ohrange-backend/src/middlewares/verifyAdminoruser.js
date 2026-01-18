const jwt = require('jsonwebtoken');
const Admin = require('../models/adminModels/AdminRegister');
const User = require('../models/userModels/UserRegister');
const Vendor = require('../models/vendorModels/VendorregisterModel'); // Adjust path as needed

const verifyAdminOrUserOrVendor = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  } else if (req.body && req.body.token) {
    token = req.body.token;
  }
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key');
    const { id, role, sessionId } = decoded;
    console.log(decoded, 'decode');

    let user;

    if (role === 'admin') {
      user = await Admin.findById(id);
    } else if (role === 'user') {
      user = await User.findById(id);
      if (user && user.sessionId && sessionId !== user.sessionId) {
        return res.status(401).json({ error: 'Unauthorized: Session mismatch' });
      }
    } else if (role === 'vendor') {
      user = await Vendor.findById(id);
    }

    req.user = user;
    req.userType = role;
    req.decoded = decoded
    next();
  } catch (err) {
    console.error('Token error:', err.message);
    return res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = verifyAdminOrUserOrVendor;
