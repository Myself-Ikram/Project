const mongoose = require('mongoose');

const bankDetailsSchema = new mongoose.Schema({
  accountnumber: { type: String, required: true },
  name: { type: String, required: true },
  ifsc: { type: String, required: true }
});

const DeliveryuserSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true, unique: true },
  username: { type: String },
  email: { type: String },
  aadharimage: { type: String },
  drivinglicense: { type: String },
  bankdetails: { type: [bankDetailsSchema], default: [] },
  profileImage: { type: String },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    // required: true
  },
  salaryType: {
    type: String,
    enum: ['salary', 'order'] // Only allows 'salary' or 'order'
  }, deviceToken: { type: String },
  isApproved: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('DeliveryUser', DeliveryuserSchema);
