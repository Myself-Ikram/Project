const mongoose = require("mongoose");

const ClientSupportSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  message: { type: String, required: true },
  status: {type:String, enum:['pending', 'cleared'],default:'pending'}
}, { timestamps: true });

module.exports = mongoose.model('ClientSupportMessage', ClientSupportSchema);
