const ClientStaff = require('../../models/ClientModels/ClientStaffModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

// Create staff (POST)
exports.createStaff = async (req, res) => {
  try {
    const clientId = req.user.id; // from token

    const newStaff = new ClientStaff({...req.body,clientId});
    const savedStaff = await newStaff.save();
    const { password, ...rest } = savedStaff.toObject();
    res.status(201).json(rest);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getStaffByClient = async (req, res) => {
  try {
    const clientId = req.user.id; // from token
    const staffList = await ClientStaff.find({ clientId, isDeleted: false }).select('-password');
    res.status(200).json(staffList);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update staff (PATCH)
exports.updateStaff = async (req, res) => {
  try {
    const { staffId } = req.params;
    const updates = req.body;
    if (updates.password) delete updates.password; // Block password changes here

    const updated = await ClientStaff.findOneAndUpdate(
      { _id: staffId, isDeleted: false },
      updates,
      { new: true }
    ).select('-password');

    if (!updated) return res.status(404).json({ message: 'Staff not found' });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Soft delete staff (DELETE)
exports.deleteStaff = async (req, res) => {
  try {
    const { staffId } = req.params;
    const staff = await ClientStaff.findByIdAndUpdate(
      staffId,
      { isDeleted: true },
      { new: true }
    );

    if (!staff) return res.status(404).json({ message: 'Staff not found' });
    res.status(200).json({ message: 'Staff deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.loginStaff = async (req, res) => {
  try {
    const { email, password } = req.body;

    const staff = await ClientStaff.findOne({ email, isDeleted: false });
    if (!staff) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: staff.clientId, role: 'staff', staffId: staff._id },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    const { password: _, ...staffData } = staff.toObject(); // remove password from response
    res.status(200).json({ token, staff: staffData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.GetClientstaffwithId = async (req, res) => {
 const { clientId } = req.params;
  console.log("clientId",clientId)
  if (!mongoose.Types.ObjectId.isValid(clientId)) {
    return res.status(400).json({ message: 'Invalid clientId format' });
  }

  try {
    const staffList = await ClientStaff.find({ clientId, isDeleted: false }).select('-password');

    if (!staffList || staffList.length === 0) {
      return res.status(404).json({ message: 'No staff found for this client' });
    }

    return res.status(200).json({ staff: staffList });
  } catch (err) {
    console.error('Error fetching staff:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}