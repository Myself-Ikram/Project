const express = require('express');
const jwt = require('jsonwebtoken');
const Vendor = require('../../models/vendorModels/VendorregisterModel');
const router = express.Router();
const mongoose = require('mongoose');

exports.VendorRegister = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      phoneNumber,
      gstNumber,
      bankDetails,
      latitude,
      longitude
    } = req.body;

    console.log('Received reg istration data:', req.body);
    console.log('Registering vendor:', { username, email });

    // Check if email or username already exists
    const existingUser = await Vendor.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({ message: 'Username or email already exists' });
    }

    // Parse bankDetails if it's a string
    let parsedBankDetails = {};
    try {
      parsedBankDetails = typeof bankDetails === 'string'
        ? JSON.parse(bankDetails)
        : bankDetails;
    } catch (parseErr) {
      return res.status(400).json({ message: 'Invalid bankDetails format' });
    }

    const panCardImage = req.file
      ? `/uploads/pancardimages/${req.file.filename}`
      : null;

    const newVendor = new Vendor({
      username,
      email,
      password,
      phoneNumber,
      gstNumber,
      panCardImage,
      bankDetails: {
        accountNumber: parsedBankDetails?.accountNumber,
        ifscCode: parsedBankDetails?.ifscCode,
        bankName: parsedBankDetails?.bankName
      },
      latitude,
      longitude,
      isApproved: false
    });

    await newVendor.save();

    // JWT token
    const token = jwt.sign(
      { id: newVendor._id, email: newVendor.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Vendor data to return
    const vendorData = {
      id: newVendor._id,
      username: newVendor.username,
      email: newVendor.email,
      phoneNumber: newVendor.phoneNumber,
      gstNumber: newVendor.gstNumber,
      panCardImage: newVendor.panCardImage,
      bankDetails: newVendor.bankDetails,
      isApproved: newVendor.isApproved,
      latitude: newVendor.latitude,
      longitude: newVendor.longitude
    };

    res.status(201).json({
      message: 'Vendor registered successfully',
      token,
      vendor: vendorData
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
exports.VendorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({ email });
    if (!vendor || !(await vendor.comparePassword(password))) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Check approval status
    if (!vendor.isApproved) {
      return res.status(403).json({ message: 'Your account is not yet approved by the admin' });
    }
    if (vendor.isBlocked) {
      return res.status(405).json({ message: 'Your account has blocked!. Contact to admin' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: vendor._id, email: vendor.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    // Return vendor data (excluding password)
    const vendorData = {
      id: vendor._id,
      username: vendor.username,
      email: vendor.email
    };

    res.json({
      message: 'Login successful',
      token,
      vendor: vendorData
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Assuming you have access to Vendor model and express request/response

exports.VendorApprove = async (req, res) => {
  try {
    const { vendorId } = req.params;  // vendor ID from URL params
    const { isApproved } = req.body;  // boolean from request body
     console.log("vendorId", vendorId)
    if (typeof isApproved !== 'boolean') {
      return res.status(400).json({ message: 'isApproved must be a boolean' });
    }

    const vendor = await Vendor.findByIdAndUpdate(
      vendorId,
      { isApproved },
      { new: true }  // Return updated document
    );

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json({
      message: `Vendor has been ${isApproved ? 'approved' : 'disapproved'}.`,
      vendor: {
        id: vendor._id,
        username: vendor.username,
        email: vendor.email,
        isApproved: vendor.isApproved
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllVendors=  async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.status(200).json(vendors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

exports.GetSpecificVendor = async (req, res) => {
  try {
    const vendorId = req.params.vendorId;
    const vendor = await Vendor.findById(vendorId).select('-password'); // hide password
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
}

// PATCH: Update specific vendor fields

exports.EditVendor = async (req, res) => {
  try { 
    const vendorId = req.params.vendorId; // or req.params.id, based on your route

    console.log("Vendor ID param:", vendorId);
    console.log("Update body:", req.body);

    if (!mongoose.Types.ObjectId.isValid(vendorId)) {
      return res.status(400).json({ message: 'Invalid vendor ID format' });
    }

    const updates = req.body;

    if (updates.password) {
      return res.status(400).json({ message: 'Use dedicated route to update password securely' });
    }

    const updatedVendor = await Vendor.findByIdAndUpdate(vendorId, updates, {
      new: true,
      runValidators: true
    });

    if (!updatedVendor) {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    res.json(updatedVendor);
  } catch (error) {
    console.error("Error updating vendor:", error);
    res.status(500).json({ message: 'Update failed', error });
  }
};