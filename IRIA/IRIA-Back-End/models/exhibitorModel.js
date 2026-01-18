const mongoose = require('mongoose');

const exhibitorSchema = new mongoose.Schema({
  profilePic: { type: String },
  name: { type: String, required: true },
  type: { type: String, required: true },
  country: { type: String, required: true },
  desc: {type:String, required:true}
}, { timestamps: true });

const Exhibitor = mongoose.model('Exhibitor', exhibitorSchema);

module.exports = Exhibitor;
