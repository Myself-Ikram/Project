
const mongoose = require('mongoose');

const banner1Schema = new mongoose.Schema({
  bannerType: { type: String, required: true },
  images: [
    {
      url: { type: String, required: true }
    }
  ]
}, {
  timestamps: true
});

module.exports = mongoose.model('Banner1', banner1Schema);
