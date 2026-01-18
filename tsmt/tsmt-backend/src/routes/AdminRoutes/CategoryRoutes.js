const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/AdminControllers/CategoryController');

router.post('/', categoryController.createCategory);
router.get('/', categoryController.getCategories);
router.patch('/:id', categoryController.updateCategory);
router.delete('/:id', categoryController.softDeleteCategory);

module.exports = router;
