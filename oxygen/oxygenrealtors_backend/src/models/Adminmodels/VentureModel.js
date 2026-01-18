// models/Venture.js
const mongoose = require('mongoose');

const ventureSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  unitSize: {
    type: String,
    required: true,
  },
  developmentSize: {
    type: String,
    required: true,
  },
  developmentSizeType: { type: String, required: true },
  unitSizeType: { type: String, required: true },
  image: {
    type: String, // file path or URL
  },
  gallery: [String],
  description: {
    type: String,
  },
  height: { type: Number, default: 600 },
  width: { type: Number, default: 600 },
  locationUrl: { type: String },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  isLive: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Venture', ventureSchema);
