// controllers/category.controller.js
const Category = require('../../models/adminModels/CategoryModel');
const path = require('path');
const fs = require('fs');   


// CREATE Category (No Image Logic)
exports.createCategory = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newCategory = new Category({ title });
    const savedCategory = await newCategory.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    console.error('CreateCategory Error:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
};

// GET ALL Categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    console.error('GetAllCategories Error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

// GET ONE Category
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (error) {
    console.error('GetCategoryById Error:', error);
    res.status(500).json({ error: 'Failed to fetch category' });
  }
};

// UPDATE Category (No Image Logic)
exports.updateCategory = async (req, res) => {
  try {
    const { title } = req.body;
    const category = await Category.findById(req.params.id);

    if (!category) return res.status(404).json({ error: 'Category not found' });

    if (title) category.title = title;

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } catch (error) {
    console.error('UpdateCategory Error:', error);
    res.status(500).json({ error: 'Failed to update category' });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('DeleteCategory Error:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
};
