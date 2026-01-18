const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require('../../models/Adminmodels/AdminRegisterModel');

exports.adminRegister = async (req, res) => {
    const { phoneNumber, email, password, username, role } = req.body;
  

    try {
      // Check if the user already exists
      const existingUser = await Admin.findOne({ $or: [{ phoneNumber }, { email }] });
      if (existingUser) {
        return res.status(400).json({ message: 'User with this phone number or email already exists' });
      }
  
      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);
  
      // Create a new user
      const newAdmin = new Admin({
        phoneNumber,
        email,
        password: hashedPassword,
        username,
        role: role || 'admin', // Default to 'admin' if no role is provided
      });
  
      // Save the user to the database
      await newAdmin.save();
  
      // Generate a JWT token
      const token = jwt.sign(
        { id: newAdmin?._id, phoneNumber: newAdmin.phoneNumber, email: newAdmin.email },
        process.env.JWT_SECRET || 'your_jwt_secret_key',
        { expiresIn: '2160h' }
      );
  
      // Respond with the new user details and token
      res.status(201).json({
        message: 'User registered successfully!',
        token,
        user: {
          id: newAdmin?._id,
          username: newAdmin.username,
          phoneNumber: newAdmin.phoneNumber,
          email: newAdmin.email,
          role: newAdmin.role,
        },
      });
    } catch (error) {
      console.error('Error during registration:', error);
      res.status(500).json({ message: 'Server error. Please try again later.' });
    }
  }

  exports.adminLogin = async (req, res) => {
    const { email, password } = req.body;
  
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
  
    try {
      // Find admin by email only
      const admin = await Admin.findOne({ email });
  
      // If admin is not found, return error
      if (!admin) {
        return res.status(400).json({ message: 'Email is not registered' });
      }
  
      // Check if the password is correct
      const isPasswordCorrect = await bcrypt.compare(password, admin.password);
      if (!isPasswordCorrect) {
        return res.status(400).json({ message: 'Invalid password' });
      }
  
      // Generate a JWT token
      const token = jwt.sign(
        { id: admin._id, email: admin.email, phoneNumber: admin.phoneNumber,username:admin.username },
        process.env.JWT_SECRET || 'your_jwt_secret_key',
        { expiresIn: '2160h' }
      );
  
      // Return response with token, and admin data (email, phone number, role)
      res.status(200).json({
        message: 'Signin successful!',
        token,
        user: {
          id :admin._id,
          username:admin.username,
          email: admin.email,
          phoneNumber: admin.phoneNumber,
          role: admin.role,  // Include role in the response
        },
      });
    } catch (error) {
      console.error('Error during signin:', error);
      res.status(500).json({ message: 'Server error. Please try again later.' });
    }
  }

  exports.AlladminDetails = async (req, res) => {
    try {
      const adminList = await Admin.find(); // Fetch all admins
      if (!adminList.length) {
        return res.status(404).json({ message: 'No admins found' });
      }
  
      res.json(adminList); // Return all admin details in an array
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  }
  
  // Update Admin Route
  exports.EditAdminDetails = async (req, res) => {
    const { email, phoneNumber, username, password, role } = req.body;
  const adminId = req.params.id;

  try {
    // Find admin by ID
    const admin = await Admin.findById(adminId);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    // Update admin details
    admin.email = email || admin.email;
    admin.phoneNumber = phoneNumber || admin.phoneNumber;
    admin.username = username || admin.username;
    admin.role = role || admin.role;  // Update the role if provided

    // Only update the password if it's provided
    if (password) {
      admin.password = await bcrypt.hash(password, 10); // Hash the new password
    }

    await admin.save(); // Save the updated admin
    res.json({ message: 'Admin updated successfully', admin });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

exports.DeleteAdmin = async (req, res) => {
  const adminId = req.params.id;

  try {
    // Find and delete the admin by ID
    const admin = await Admin.findByIdAndDelete(adminId);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    res.json({ message: 'Admin deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
}

