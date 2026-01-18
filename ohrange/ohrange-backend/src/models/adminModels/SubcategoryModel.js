const mongoose = require('mongoose');

const SubcategoryItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
    image: { type: String, required: true }
}, { _id: true });

const SubcategorySchema = new mongoose.Schema({
  categoryId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Category', 
    required: true 
  },
  subcategoryName: [SubcategoryItemSchema], 
   
}, {
  timestamps: true
});

// Export the model (use mongoose.models to prevent overwrite errors)
module.exports = mongoose.models.SubCategories || mongoose.model('SubCategories', SubcategorySchema);
  