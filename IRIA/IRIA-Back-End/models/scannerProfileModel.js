const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const scannerProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  booth:{
    type: String
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });

scannerProfileSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('ScannerProfile', scannerProfileSchema);
