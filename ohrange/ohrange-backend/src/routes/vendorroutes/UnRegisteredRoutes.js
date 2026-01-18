// routes/productRoutes.js
const express = require('express');
const router = express.Router();
const productController = require('../../controllers/vendorcontrollers/ProductsController');
const app = express();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose= require('mongoose');
const { GetSubCategory } = require('../../controllers/admincontrollers/SubcategoryController');
app.use(express.json());


router.get('/products/nearby/list', productController.getProductswithLocation);
router.get('/subcategories', GetSubCategory);
router.get('/product/:id', productController.getSpecificProductDetail);


module.exports = router;
