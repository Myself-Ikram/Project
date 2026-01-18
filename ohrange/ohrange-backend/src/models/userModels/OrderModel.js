const mongoose = require('mongoose');

const generateOrderNumber = () => {
  return Math.floor(100000 + Math.random() * 900000); // 6-digit random number
};

const OrderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  },
  orderNumber: {
    type: Number,
    default: generateOrderNumber,
    unique: true,
  },
  address: {
    type: { type: String },
    fullName: { type: String },
    phoneNumber: { type: String },
    houseNo: { type: String },
    area: { type: String },
    city: { type: String },
    pincode: { type: String },
    landmark: { type: String },
    state: { type: String },
    country: { type: String },
  },
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
      },
      quantity: {
        type: Number,
        default: 1
      },
    }
  ],
  subtotal: { type: Number, required: true },
  grandTotal: { type: Number, required: true },
  promoCodeAmount: { type: Number, default: 0 },
  deliveryType: { type: String, enum: ['delivery', 'pickup'], default: 'delivery' },
  deliveryCharges: { type: Number, default: 0 },
  handlingFee: { type: Number, default: 0 },
  platformFee: { type: Number, default: 0 },
  gst: { type: Number, default: 0 },
  paymentMode: { type: String, enum: ["wallet", "online"], required: true },
  tip: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  deliveryBoyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'DeliveryUser',
    // required: true
  },
  orderStatus: {
    type: String,
    enum: ['orderplaced', 'processing', 'assigned', 'outfordelivery', 'delivered'],
    default: 'orderplaced'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', OrderSchema);
