const mongoose = require('mongoose');

const quickLinkSchema = new mongoose.Schema({
  title: { type: String, required: true },
  file: { type: String, required: true },
}, { timestamps: true });

const QuickLink = mongoose.model('QuickLink', quickLinkSchema);
module.exports = QuickLink;
