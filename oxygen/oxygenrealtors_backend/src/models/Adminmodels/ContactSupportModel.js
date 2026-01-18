const mongoose = require('mongoose');

const contactSupportSchema = new mongoose.Schema({
  address: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String, 
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  linkedin: {
    type: String,
  },
  instagram: {
    type: String,
  },
  twitter: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('ContactSupport', contactSupportSchema);
