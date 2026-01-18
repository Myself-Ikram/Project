const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { getAllAdmins, getAdminById, updateAdmin, deleteAdmin } = require('../../controllers/AdminControllers/AdminRegisterController');
const router = express.Router();

router.get('/', getAllAdmins);
router.get('/:id', getAdminById);
router.put('/:id', updateAdmin);
router.delete('/:id', deleteAdmin);

module.exports = router;