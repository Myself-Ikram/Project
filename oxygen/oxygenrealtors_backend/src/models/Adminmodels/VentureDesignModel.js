const mongoose = require('mongoose');

const pointSchema = new mongoose.Schema({
  x: { type: Number, },
  y: { type: Number,  }
}, { _id: false });

const plotSchema = new mongoose.Schema({
  label: { type: String },
  type: { type: String, },
  status: {
    type: String,
    enum: ['unsold', 'token', 'agreement', 'sold'],
    default: 'unsold'
  },
  buyer: {
    type: Object, // You can also define sub-schema if buyer has fixed fields
    default: {}
  },
  points: [pointSchema]
},);

const ventureDesignSchema = new mongoose.Schema({
  venture_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Venture',
    required: true
  },
  plot: [plotSchema]
}, { timestamps: true });

module.exports = mongoose.model('VentureDesign', ventureDesignSchema);
