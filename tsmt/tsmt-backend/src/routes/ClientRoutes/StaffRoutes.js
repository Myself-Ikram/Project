const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { createStaff, loginStaff, updateStaff, deleteStaff, getStaffByClient } = require('../../controllers/AdminControllers/StaffController');
const { GetClientstaffwithId } = require('../../controllers/ClientControllers/ClientStaffController');
const router = express.Router();


router.post('/register', authMiddleware('client'),createStaff);
router.post('/login',loginStaff )
router.patch('/update/:staffId',authMiddleware('client'),updateStaff );
router.get('/',authMiddleware('client','admin'),getStaffByClient);
router.get('/:clientId',authMiddleware('admin'),GetClientstaffwithId);

router.delete('/delete/:staffId',authMiddleware('client'),deleteStaff )


module.exports = router;