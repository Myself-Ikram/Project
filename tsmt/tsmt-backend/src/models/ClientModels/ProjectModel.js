    // models/Project.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  Id: { type: String, required: true },
  name: { type: String, required: true },
  total: { type: Number, required: true },
  type: { type: String, enum: ['assets', 'vehicles'], required: true },
  totalPlaces: { type: Number, required: true },
  mode: { type: String, enum: ['full', 'partial'] },
  partialterms: { type: Number },
  numberOfPayments: { type: Number }, 
  payment: [{
    term: { type: Number },
    date: { type: Date, default: Date.now },
    amount: { type: Number },
    status: { type: String, enum: ['pending', 'paid'], default: 'paid' }
  }],
  startdate: { type: Date, default: Date.now },
  enddate: { type: Date },
  instructions: { type: String },
  managerId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdminStaff' },
  isApproved :{type:Boolean, default:false},
  projectStatus :{type:String, enum:["notapproved","processing","approved","completed"], default:"notapproved"},
  phase:{type:Number, default:1},
  deleted: { type: Boolean, default: false }

}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
