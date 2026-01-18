const mongoose = require('mongoose');

const auditSectionSchema = new mongoose.Schema({
  image: String, // or [String] if multiple images allowed
  checked: { type: Boolean, default: false }
});

const vehicleSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  location: { type: mongoose.Schema.Types.ObjectId, required: true },
  assignedAuditor: { type: mongoose.Schema.Types.ObjectId, ref: 'AdminStaff' },
  brand: String,
  model: String,
  engineNo: String,
  chasisNo: String,
  registrationNo: String,
  regisDate: Date,  
  financier: String,
  purchaseBillNo: String,
  purchaseDate: Date,
  costPrice: Number,
  vehicleUser: String,
  ageing: String,
  details: String,
  colour: String,
  status: { type: String, enum: ['draft', 'pending', 'completed','auditCompleted'], default: 'pending' },
  floortosheet: { type: Boolean, default: false },
  deleted: { type: Boolean, default: false },

  // 🆕 Inventory Audit Section
  audit: {
  chasisNo: String,
  chassisNoImage: [auditSectionSchema],
  frontCarImage: [auditSectionSchema],
  stepney: [auditSectionSchema],
  toolKit: [auditSectionSchema],
  speedoMeter: [auditSectionSchema],
  battery: [auditSectionSchema],
  bumperDamage: [auditSectionSchema],
  windshieldDamage: [auditSectionSchema],
  bodyScratches: [auditSectionSchema],
  bodyDamage: [auditSectionSchema],
  remarks: String
}


}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
