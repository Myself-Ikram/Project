const express = require('express');
const router = express.Router();
const { adminLogin, adminRegister, EditAdminDetails, DeleteAdmin } = require('../../controllers/Admincontrollers/AdminregisterController');


router.post('/register', adminRegister);
router.post('/login', adminLogin)
router.post('/update/:id', EditAdminDetails);
router.delete('/delete/:id', DeleteAdmin)


module.exports = router;