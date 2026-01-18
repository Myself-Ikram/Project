const mongoose = require('mongoose');

const VendorSupportSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  message: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'cleared'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('VendorSupport', VendorSupportSchema);
