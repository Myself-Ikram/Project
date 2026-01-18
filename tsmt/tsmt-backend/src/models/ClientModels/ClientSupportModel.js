const mongoose = require("mongoose");

const ClientSupportSchema = new mongoose.Schema({
  email: { type: String, required: true},
  callusOn: { type: Number, required: true },
  whatsappNumber: { type: Number },
  address: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('ClientSupport', ClientSupportSchema);
