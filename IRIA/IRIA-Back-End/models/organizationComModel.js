const mongoose = require('mongoose');

const organizationComSchema = new mongoose.Schema({
  profilePic: { type: String },
  name: { type: String, required: true },
  category:{ type: String, required: true},
  type: { type: String, required: true },
  country: { type: String, required: true },
}, { timestamps: true });

const OrganizationCom = mongoose.model('OrganizationCom', organizationComSchema);

module.exports = OrganizationCom;
