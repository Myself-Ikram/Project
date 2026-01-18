const mongoose = require("mongoose");

const foodCategories = ["Vegetarian", "Non-Vegetarian", "Jain_food"];

const userSchema = new mongoose.Schema(
  {
    salutation: { type: String, enum: ["Dr.", "Mr.", "Mrs.", "Ms.", "Prof."] },
    category: { type: String, enum: ["Indian_Delegate", "Foreign_Delegate"] },
    firstName: String,
    middleName: String,
    lastName: String,
    gender: String,
    designation: String,
    institute: String,
    address: String,
    country: String,
    state: String,
    city: String,
    pincode: String,
    foodCategory: { type: String, enum: foodCategories },
    passportNo: String,
    email: { type: String, unique: true },
    phoneNumber: { type: String, unique: true, sparse: true },
    registrationCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RegistrationCategory",
    },
    password: String,
    userId: { type: String },
    additionalPeople: [
      {
        name: String,
        foodCategory: { type: String, enum: foodCategories },
        gender: String,
        registrationCategory: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "RegistrationCategory",
        },
        paymentStatus: {
          type: String,
          enum: ["pending", "paid", "failed"],
          default: "pending",
        },
        userId: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    paymentChecksum: String,
    bookings: [
      {
        workshopId: { type: mongoose.Schema.Types.ObjectId, ref: "Workshop" },
        dayNumber: Number,
        slotId: mongoose.Schema.Types.ObjectId,
      },
    ],
    paymentHistory: [{ type: mongoose.Schema.Types.ObjectId, ref: "Payment" }],
    orderId: String,
    paymentDetails: Object,
    transactionDetails: Object,
    documents: {
      taxInvoice: [{ type: String }],
      paymentReceipt: [{ type: String }],
      confirmation: [{ type: String }],
      delegation: [{ type: String }],
    },
    verificationCode: String,
    verificationCodeExpires: Date,
    facebookLink: {type: String},
    instagramLink: {type:String},
    linkedinLink: {type:String},
    profilePic: {type:String},
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

userSchema.index({ role: 1 });
userSchema.index({ registrationCategory: 1 });
// Virtual for full name
userSchema.virtual("name").get(function () {
  return [this.firstName, this.middleName, this.lastName]
    .filter(Boolean)
    .join(" ");
});

// Ensure virtuals are included when converting to JSON or Object
userSchema.set("toJSON", { virtuals: true });
userSchema.set("toObject", { virtuals: true });

const User = mongoose.model("User", userSchema);

module.exports = User;
