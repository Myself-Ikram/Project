const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { registerAdmin, loginAdmin } = require('../../controllers/AdminControllers/AdminRegisterController');
const router = express.Router();


router.post('/register', registerAdmin);
router.post('/login', loginAdmin)


module.exports = router;