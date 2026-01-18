const mongoose = require("mongoose");

const hotelFormSchema = new mongoose.Schema(
  {
    name: { type: String },
    mobile: { type: String, match: /^[0-9]{10}$/ },
    email: { type: String, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    occupancy: { type: String, enum: ["Single", "Double"] },
    state: { type: String },
    city: { type: String },
    checkin: { type: Date },
    checkout: { type: Date },
    hotelName: { type: String },
  },
  { timestamps: true }
);

const HotelForm = mongoose.model("HotelForm", hotelFormSchema);

module.exports = HotelForm;
