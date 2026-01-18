const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();
const router = express.Router();
const categoryController = require('../../controllers/admincontrollers/CategoryController');


router.post('/',  categoryController.createCategory);
router.get('/', categoryController.getAllCategories);
router.get('/:id', categoryController.getCategoryById);
router.put('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
