const express = require('express');
const router = express.Router();
const Coupon = require('../../models/adminModels/CouponsModel');

// Create a new coupon
exports.CreateCoupons = async (req, res) => {
  try {
    const newCoupon = new Coupon(req.body);
    await newCoupon.save();
    res.status(201).json({ success: true, message: 'Coupon created successfully', coupon: newCoupon });
  } catch (err) {
    console.error('Create Coupon Error:', err);
    res.status(400).json({ success: false, error: err.message });
  }
}

// Get all coupons
exports.GetAllcoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch coupons' });
  }
}

exports.GetCouponsWithValid = async (req, res) => {
  try {
    const now = new Date();
    const { type } = req.query; // read type from query string
    const query = {
      status: true,
      startDate: { $lte: now },
      endDate: { $gte: now }
    };
    if (type === 'shop' || type === 'wallet') {
      query.type = type;
    }
    const coupons = await Coupon.find(query).sort({ createdAt: -1 });
    res.status(200).json(coupons);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch coupons' });
  }
};

// Update a coupon
exports.UpdateCoupons =  async (req, res) => {
  try {
    const updated = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: 'Coupon updated', coupon: updated });
  } catch (err) {
    res.status(400).json({ error: 'Update failed', details: err.message });
  }
}
// Delete a coupon
exports.DeleteCoupons = async (req, res) => {
  try {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Coupon deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed', details: err.message });
  }
}
