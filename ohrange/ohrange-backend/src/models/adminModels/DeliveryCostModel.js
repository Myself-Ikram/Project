// models/DeliveryCost.js

const mongoose = require('mongoose');

const DeliveryCostSchema = new mongoose.Schema({
  standardDeliveryCost: {
    type: Number,
    required: true
  },
  expressDeliveryCost: {
    type: Number,
    required: true
  },
  under199Cost: {
    type: Number,
    required: true
  },
  handlingFee:{type:Number, required:true},
  platformFee:{type:Number, required:true}

}, {
  timestamps: true
});

module.exports = mongoose.model('DeliveryCost', DeliveryCostSchema);
