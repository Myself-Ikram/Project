const mongoose = require('mongoose');

const contactUsSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  number: {
    type: Number,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: Boolean,
    default: true 
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ContactUs', contactUsSchema);
