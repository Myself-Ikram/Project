// models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subcategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategories',
    required: true
  },
    subcategoryItem: { 
    _id: mongoose.Schema.Types.ObjectId,
    name: String
  },
  productName: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  unit: { type: String, required: true },
  stockQuantity: { type: Number, required: true },
  minQtyPerOrder: { type: Number, required: true },
  maxQtyPerOrder: { type: Number, required: true },
  productImages: [{ type: String, required: true }], // <-- Array of image URLs
  tags:[{type:String}],
  adminPercentage:{type:Number, default:0},
  gstPercentage :{type:Number, default:0},
  productDetails:{type:String, required:true},
  adminAccepted: { type: Boolean, default: false },
  isDeleted: {type:Boolean, default:false}
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
