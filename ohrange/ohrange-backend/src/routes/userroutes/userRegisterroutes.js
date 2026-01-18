const express = require('express');
const router = express.Router();
const multer = require('multer');
const { Userlogin, Userregister, allusers, specificuser, Userupdateprofile, Userforgetpassword, UserresetPassword, AddAddress, EditAddress, DeleteAddress, EditActiveStatus } = require('../../controllers/usercontrollers/UserController');
const { UserloginwithToken, UsersendOtp, UserverifyOtp } = require('../../controllers/usercontrollers/OtpController');
const verifyAdminOrUserOrVendor = require('../../middlewares/verifyAdminoruser');
const profileImageUpload = multer({ dest: 'uploads/profileImages' });  // Set up a directory to save profile images

// Auth routes
router.post('/login',Userlogin );
router.post('/register',  profileImageUpload.single('profileImage'),Userregister);
router.post('/loginwithtoken', UserloginwithToken);
router.post('/sendotp', UsersendOtp)
router.post('/verifyotp', UserverifyOtp);
router.get('/allusers',verifyAdminOrUserOrVendor,allusers);   
router.get('/me/:_id',specificuser);
router.patch('/update-profile',  profileImageUpload.single('profileImage'), Userupdateprofile);
router.post('/fogot-password', Userforgetpassword)
router.post('/reset-password', UserresetPassword);
router.post('/add-address', verifyAdminOrUserOrVendor,AddAddress);
router.patch('/edit-address', verifyAdminOrUserOrVendor,EditAddress);
router.post('/delete-address', verifyAdminOrUserOrVendor,DeleteAddress);
router.put('/edit/activestatus', verifyAdminOrUserOrVendor,EditActiveStatus);
    

module.exports = router;
