const mongoose = require('mongoose');

const abstractSchema = new mongoose.Schema({
  document: { type: String },
  title: { type: String, required: true },
}, { timestamps: true });

const Abstract = mongoose.model('Abstract', abstractSchema);

module.exports = Abstract;
