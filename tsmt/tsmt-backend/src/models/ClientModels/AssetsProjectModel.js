// models/Asset.js
const mongoose = require('mongoose');

const auditSectionSchema = new mongoose.Schema({
  image: String, // or [String] if multiple images allowed
  checked: { type: Boolean, default: false }
});


const assetSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  location: { type: mongoose.Schema.Types.ObjectId, required: true },
  category :{ type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  assignedAuditor: { type: mongoose.Schema.Types.ObjectId, ref: 'AdminStaff' },
  assetCode: String,
  description: String,
  modelMake: String,
  barcodeSerialOn: String,
  location: String,
  actualLocation: String,
  departmentUser: String,
  acquisitionDate: Date,
  physicalCondition: String,
  cost: Number,
  lastVerification: Date,
  disposed: { type: String, enum: ['yes', 'no'] },
  disposalDate: {type:Date},
  remarks: String,
  floortosheet: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'pending', 'completed','auditCompleted'], default:'pending' },
  deleted: { type: Boolean, default: false },

  audit: {
  serialNo: String,
  serialNoimage: [auditSectionSchema],
  DamageImage: [auditSectionSchema],
  AssetImage: [auditSectionSchema],
  remarks: String
}
}, { timestamps: true });

module.exports = mongoose.model('Asset', assetSchema);
