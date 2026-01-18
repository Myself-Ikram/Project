// models/Client.js
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const AddressSchema = new mongoose.Schema({
  name: { type: String },
  address: { type: String },
  state: { type: String },
  city: { type: String},
  isDeleted: { type: Boolean, default: false }
},{_id:true});

const ClientSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  number: { type: String, required: true }, 
  companyName: { type: String, required: true },
  companyType: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  mainAddress: { type: AddressSchema },
  locations: [AddressSchema],

  role: { type: String, enum: ['staff', 'client'], default: 'client' },
  isActive: { type: Boolean, default: true },
  isBlocked: { type: Boolean, default: false }
});

ClientSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    return next();
  } catch (err) {
    return next(err);
  }
});

module.exports = mongoose.model('Client', ClientSchema);
 