const fs = require('fs');
const path = require('path');
const SubCategory = require('../../models/adminModels/SubcategoryModel');
const mongoose = require('mongoose');
// Create subcategory with multiple items, each with name + image
exports.CretaeSubCategory = async (req, res) => {
  try {
    const { subcategoryName, categoryId } = req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'Images are required' });
    }

    // Accept both JSON string or array format
    let names;
    if (typeof subcategoryName === 'string') {
      names = JSON.parse(subcategoryName);
    } else if (Array.isArray(subcategoryName)) {
      names = subcategoryName;
    } else {
      return res.status(400).json({ error: 'Invalid subcategoryName format' });
    }

    const images = req.files.map(file => `/uploads/subcategoryimages/${file.filename}`);

    if (names.length !== images.length) {
      return res.status(400).json({ error: 'Each subcategory name must have a corresponding image' });
    }

    const subcategoryItems = names.map((item, index) => ({
      name: item.name,
      image: images[index],
    }));

    const newSubcategory = await SubCategory.create({
      categoryId,
      subcategoryName: subcategoryItems,
    });

    res.status(201).json(newSubcategory);
  } catch (err) {
    console.error('CreateSubCategory Error:', err);
    res.status(500).json({ error: 'Failed to create subcategory' });
  }
};


// Get all subcategories populated with parent category
exports.GetSubCategory = async (req, res) => {
  try {
    const subcategories = await SubCategory.find().populate('categoryId');
    res.json(subcategories);
  } catch (err) {
    console.error('GetSubCategory Error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.UpdateSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { subcategoryName, categoryId } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'Subcategory ID is required' });
    }

    // Parse subcategoryName if it's a stringified JSON
    let names;
    if (typeof subcategoryName === 'string') {
      names = JSON.parse(subcategoryName);
    } else if (Array.isArray(subcategoryName)) {
      names = subcategoryName;
    } else {
      return res.status(400).json({ error: 'Invalid subcategoryName format' });
    }

    // Map uploaded files by field name
    // Expecting fields like subcategoryName[0][image], subcategoryName[1][image], etc.
    const filesMap = {};
    if (req.files && req.files.length > 0) {
      req.files.forEach((file) => {
        // multer puts files with fieldname
        // e.g. fieldname = 'subcategoryName[0][image]'
        filesMap[file.fieldname] = `/uploads/subcategoryimages/${file.filename}`;
      });
    }

    // Fetch existing subcategory from DB
    const existingSubcategory = await SubCategory.findById(id);
    if (!existingSubcategory) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    // Build updated subcategoryName array:
    // Replace image if new uploaded, otherwise keep existing image path
    const updatedSubcategoryItems = names.map((item, index) => {
      // Construct fieldname for this index image file
      const imageFieldName = `subcategoryName[${index}][image]`;

      return {
        name: item.name,
        image: filesMap[imageFieldName] || (existingSubcategory.subcategoryName[index]?.image || ''),
      };
    });

    // Update fields
    existingSubcategory.categoryId = categoryId || existingSubcategory.categoryId;
    existingSubcategory.subcategoryName = updatedSubcategoryItems;

    await existingSubcategory.save();

    res.status(200).json(existingSubcategory);
  } catch (error) {
    console.error('UpdateSubCategory Error:', error);
    res.status(500).json({ error: 'Failed to update subcategory' });
  }
};

exports.OnlySubcategories = async (req, res) => {
  try {
    const subcategories = await SubCategory.find({}, 'subcategoryName');
    const subcategoryItems = subcategories.map(doc => doc.subcategoryName).flat();
    res.json({ subcategoryItems });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', details: err.message });
  }
}


// Delete entire subcategory doc with all its item images
exports.DeleteSubcategory = async (req, res) => {
  try {
    const deleted = await SubCategory.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'SubCategory not found' });

    deleted.subcategoryName.forEach(item => {
      const imgPath = path.join(__dirname, '..', '..', item.image);
      if (fs.existsSync(imgPath)) fs.unlinkSync(imgPath);
    });

    res.json({ message: 'Subcategory deleted' });
  } catch (err) {
    console.error('DeleteSubcategory Error:', err);
    res.status(500).json({ error: err.message });
  }
};

// Fetch subcategory items belonging to a specific category
exports.GetSubCategorywithCategoryId = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const subcategory = await SubCategory.findOne({ categoryId });
    if (!subcategory) return res.status(404).json({ message: 'No subcategories found for this category.' });
    res.json(subcategory.subcategoryName);
  } catch (err) {
    console.error('GetSubCategorywithCategoryId Error:', err);
    res.status(500).json({ message: err.message });
  }
};
