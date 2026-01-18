const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const VendorSchema = new mongoose.Schema({
  username: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  phoneNumber: { type: String },
  gstNumber: { type: String },
  panCardImage: { type: String }, 
  latitude: { type: String, required: true },
  longitude: { type: String, required: true },
  bankDetails: {
    accountNumber: { type: String },
    ifscCode: { type: String },
    bankName: { type: String }
  },
  isApproved: { type: Boolean, default: false },
  isBlocked: { type: Boolean, default: false },
}, 
{ timestamps: true });

// Hash password
VendorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare password
VendorSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password);
};

module.exports = mongoose.model('Vendor', VendorSchema);
