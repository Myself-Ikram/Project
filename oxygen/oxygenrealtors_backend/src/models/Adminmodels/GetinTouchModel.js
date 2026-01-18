const mongoose = require('mongoose');

const getInTouchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    match: [/\S+@\S+\.\S+/, 'Please enter a valid email address'],
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  isCleared: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('GetInTouch', getInTouchSchema);
