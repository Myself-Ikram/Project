const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  orderId: { type: String },
  transactionId: { type: String },
  firstName: { type: String },
  lastName: { type: String },
  email: { type: String },
  phoneNumber: { type: String },
  amount: { type: Number },
  trasactionType: { type: String },
  pointsAdded: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ["PAID", "NOT PAID", "PENDING", "OCCUPIED", "EXPIRED"],
  },
  date: { type: Date, default: Date.now },
});

const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
