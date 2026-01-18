const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const {
  CretaeSubCategory,
  GetSubCategory,
  UpdateSubCategory,
  DeleteSubcategory,
  GetSubCategorywithCategoryId,
  OnlySubcategories,
} = require('../../controllers/admincontrollers/SubcategoryController');
const verifyAdminToken = require('../../middlewares/adminauth');

// Ensure upload directory exists
const uploadDir = path.join(__dirname, '..', 'uploads', 'subcategoryimages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const cleanName = file.originalname
      .replace(/\s+/g, '-')
      .replace(/[()]/g, '')
      .toLowerCase();
    cb(null, Date.now() + '-' + cleanName);
  },
});

const SubCategoryupload = multer({ storage });

// Routes
router.post('/',verifyAdminToken, SubCategoryupload.any(), CretaeSubCategory);
router.get('/', GetSubCategory);
router.get('/only/subcategory',verifyAdminToken, OnlySubcategories);
router.get('/:categoryId',verifyAdminToken, GetSubCategorywithCategoryId);
router.put('/:id', verifyAdminToken,SubCategoryupload.any(), UpdateSubCategory);
router.delete('/:id',verifyAdminToken, DeleteSubcategory);

module.exports = router;
