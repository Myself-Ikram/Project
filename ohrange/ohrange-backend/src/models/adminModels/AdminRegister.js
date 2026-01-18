const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true },
    phoneNumber: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { 
      type: String, 
      enum: ['vendor', 'superadmin'], 
      default: 'vendor' // Default role is 'admin'
    },
  }, { timestamps: true });

  module.exports = mongoose.model('Admin', adminSchema);
  
