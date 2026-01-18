const mongoose = require("mongoose");

const mobileUserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phoneNumber: { type: String, unique: true, sparse: true },
  profilePic:{ type: String },
  password: String,
  gender: String,
  country: String,
}, {timestamps: true});

const MobileUser = mongoose.model("MobileUser", mobileUserSchema);

module.exports = MobileUser;
