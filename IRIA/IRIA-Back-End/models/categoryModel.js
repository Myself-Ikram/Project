const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
  catName: String,
});

const SubCategorySchema = new mongoose.Schema({
  subCatUnder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  subCatName: String,
});

const Category = mongoose.model("Category", CategorySchema);
const SubCategory = mongoose.model("SubCategory", SubCategorySchema);

module.exports = { Category, SubCategory };
