const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  startTime: Date,
  endTime: Date,
  status: {
    type: String,
    enum: ["available", "booked"],
    default: "available",
  },
});

const daySchema = new mongoose.Schema({
  dayNumber: Number,
  slots: [slotSchema],
});

const workshopSchema = new mongoose.Schema({
  name: String,
  description: String,
  days: [daySchema],
});

const Workshop = mongoose.model("Workshop", workshopSchema);
module.exports = Workshop;
