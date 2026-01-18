const mongoose = require('mongoose');

const downloadSchema = new mongoose.Schema({
  title: { type: String, required: true },
  file: { type: String, required: true },
}, { timestamps: true });

const Download = mongoose.model('Download', downloadSchema);
module.exports = Download;
