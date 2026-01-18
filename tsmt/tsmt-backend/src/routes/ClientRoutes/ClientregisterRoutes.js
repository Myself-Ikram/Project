const express = require('express');
const { RegisterClient, loginClient, UpdateClientDetails, sendEmailOTP, verifyEmailOTP, getClientById, GetRegisterClient, addLocation, updateLocation, deleteLocation, sendForgotPasswordOTP, verifyForgotPasswordOTP, resetClientPasswordAfterOTP, UpdateClientDetailswithAdmin, getClientDetailswithParams, GetClientLocationsWithId } = require('../../controllers/ClientControllers/ClientRegisterController');
const authMiddleware = require('../../middlewares/authmiddleware');
const router = express.Router();


router.post('/register', RegisterClient);
router.post('/login',loginClient )
router.post('/send/otp', sendEmailOTP);
router.post('/verify/otp', verifyEmailOTP);
router.post('/forgot/password', sendForgotPasswordOTP);
router.post('/verify/password', verifyForgotPasswordOTP);
router.post('/reset/password', resetClientPasswordAfterOTP);
router.patch('/update',authMiddleware('client','admin'),UpdateClientDetails );
router.get('/specific',authMiddleware('client', 'staff'),getClientById )
router.get('/clients',authMiddleware('client','admin'),GetRegisterClient )
router.patch('/admin/update',authMiddleware('admin'),UpdateClientDetailswithAdmin );
router.get('/specific',authMiddleware('client', 'staff'),getClientById )
router.get('/admin/specific/:id',authMiddleware('admin'),getClientDetailswithParams )
router.get('/clients',authMiddleware('client', 'admin'),GetRegisterClient )
router.get('/locations/:client_id',authMiddleware('client', 'admin'),GetClientLocationsWithId )
router.post('/add/location',authMiddleware('client'),addLocation )
router.patch('/update/location/:index',authMiddleware('client'),updateLocation )
router.delete('/delete/location/:index',authMiddleware('client'),deleteLocation )


module.exports = router;