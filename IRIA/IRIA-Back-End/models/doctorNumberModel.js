const mongoose = require("mongoose");

const doctorNumSchema = new mongoose.Schema({
  doctorNumber: {
    type: String,
    unique: true,
    required: true,
  },
});

const DoctorNumber = mongoose.model("DoctorNumber", doctorNumSchema);

module.exports = DoctorNumber;
