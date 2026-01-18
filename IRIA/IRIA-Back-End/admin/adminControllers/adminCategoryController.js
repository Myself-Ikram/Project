const { Category, SubCategory } = require("../../models/categoryModel");

// Category
exports.createCategory = async (req, res) => {
  try {
    const { catName } = req.body;
    const newCategory = new Category({ catName });
    await newCategory.save();
    res
      .status(201)
      .json({ message: "Category created successfully", newCategory });
  } catch (error) {
    console.error("Error creating category:", error);
    res
      .status(500)
      .json({ message: "Error creating category", error: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Error fetching categories", error });
  }
};

exports.editCategory = async (req, res) => {
  try {
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { catName: req.body.catName },
      { new: true }
    );
    if (!updatedCategory) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ message: "Category updated", updatedCategory });
  } catch (error) {
    res.status(500).json({ message: "Error updating category", error });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting category", error });
  }
};

exports.searchCategories = async (req, res) => {
  try {
    const { query } = req.query;
    const categories = await Category.find({
      catName: { $regex: query, $options: "i" },
    });
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Error searching categories", error });
  }
};

//Sub Category
exports.createSubCategory = async (req, res) => {
  try {
    const { subCatName, subCatUnder } = req.body;

    const category = await Category.findById(subCatUnder);
    if (!category) {
      return res.status(400).json({ message: "Category not found" });
    }

    const newSubCategory = new SubCategory({ subCatName, subCatUnder });
    await newSubCategory.save();
    res
      .status(201)
      .json({ message: "SubCategory created successfully", newSubCategory });
  } catch (error) {
    res.status(500).json({ message: "Error creating subcategory", error });
  }
};

exports.getSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find().populate(
      "subCatUnder",
      "catName"
    );
    res.status(200).json(subCategories);
  } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Error fetching subcategories", error });
  }
};

exports.editSubCategory = async (req, res) => {
  try {
    const { subCatName, subCatUnder } = req.body;

    const category = await Category.findById(subCatUnder);
    if (!category) {
      return res.status(400).json({ message: "Category not found" });
    }

    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      { subCatName, subCatUnder },
      { new: true }
    );
    if (!updatedSubCategory) {
      return res.status(404).json({ message: "SubCategory not found" });
    }
    res
      .status(200)
      .json({ message: "SubCategory updated", updatedSubCategory });
  } catch (error) {
    res.status(500).json({ message: "Error updating subcategory", error });
  }
};

exports.deleteSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findByIdAndDelete(req.params.id);
    if (!subCategory) {
      return res.status(404).json({ message: "SubCategory not found" });
    }
    res.status(200).json({ message: "SubCategory deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting subcategory", error });
  }
};

exports.searchSubCategories = async (req, res) => {
  try {
    const { query } = req.query;
    const subCategories = await SubCategory.find({
      subCatName: { $regex: query, $options: "i" },
    }).populate("subCatUnder", "catName");
    res.status(200).json(subCategories);
  } catch (error) {
    res.status(500).json({ message: "Error searching subcategories", error });
  }
};
