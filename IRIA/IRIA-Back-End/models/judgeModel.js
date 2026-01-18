const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema({
  groupName: { type: String, required: true },
  judges: [{ type: mongoose.Schema.Types.ObjectId, ref: "Judge" }],
});

const judgeSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phoneNumber: String,
  memShipId: String,
  hospitalName: String,
  password: { type: String, required: true },
  verificationCode: String,
  verificationCodeExpires: Date,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  role: {
    type: String,
    default: "judge",
  },
  lastLogin: { type: Date },
});

const Judge = mongoose.model("Judge", judgeSchema);
const GroupName = mongoose.model("GroupName", groupSchema);

module.exports = { Judge, GroupName };
