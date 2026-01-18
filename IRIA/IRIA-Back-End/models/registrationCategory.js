const mongoose = require("mongoose");

const registrationCategorySchema = new mongoose.Schema({
  regiCategoryType: {
    type: String,
    enum: ["Indian_Delegate", "Foreign_Delegate"],
    required: true,
  },
  regiCategoryName: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

const RegistrationCategory = mongoose.model(
  "RegistrationCategory",
  registrationCategorySchema
);

module.exports = RegistrationCategory;
