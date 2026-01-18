const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
   type: {
    type: String,
    enum: ['wallet', 'shop'], // New field
    required: true,
  },
  code: {
    type: String,
    required: true,
    uppercase: true,
    unique: true,
    trim: true,
  },
  discountValue: {
    type: Number,
    required: true,
  },
  minOrderValue: {
    type: Number,
    default: 0, // Optional
  },
  maxDiscount: {
    type: Number,
    default: null, // Only for % type
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  status: {
    type: Boolean,
    default: true, // Active by default
  },
}, {
  timestamps: true
});

module.exports = mongoose.model('Coupon', couponSchema);
