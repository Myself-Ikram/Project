// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../../controllers/vendorcontrollers/ProductsController');
const app = express();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose= require('mongoose');
app.use(express.json());
app.use(
    '/uploads/productimages',
    express.static(path.join(__dirname, '..', 'uploads', 'productimages'))
  );
  console.log(path.join(__dirname, 'uploads', 'productimages'));

// Ensure upload directory exists
const uploadDir = path.join(__dirname,'..', 'uploads', 'productimages');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const cleanName = file.originalname
        .replace(/\s+/g, '-')        // Replace spaces with dashes
        .replace(/[()]/g, '')        // Remove parentheses
        .toLowerCase();
      cb(null, Date.now() + '-' + cleanName);
    }
  });
  
const uploadProductImages = multer({ storage });

router.post('/', uploadProductImages.array('productImages'), productController.createProduct);
router.get('/', productController.getAllProducts);
router.get('/:vendorId', productController.getProductsByVendor);
router.get('/:id', productController.getSpecificProductDetail);
router.patch('/:id', uploadProductImages.array('productImages'), productController.updateProduct);
router.delete('/:id', productController.deleteProduct);
router.get('/nearby/list', productController.getProductswithLocation);
router.patch('/:id/admin',productController.ApproveProductsByAdmin)
router.patch('/soft/:id/delete',productController.softDeleteProduct)

module.exports = router;
