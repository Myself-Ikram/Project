const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const StaffSchema = new mongoose.Schema({
  clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  password: { type: String, required: true },
   role: {
    type: String,
    default: 'staff'
  },
  isDeleted: { type: Boolean, default: false }
}, { timestamps: true });

StaffSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = mongoose.model('ClientStaff', StaffSchema);
