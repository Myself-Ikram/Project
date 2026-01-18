const express = require('express');
const router = express.Router();
const deliveryBoyController = require('../../controllers/vendorcontrollers/DeliveryBoysController');

router.get('/', deliveryBoyController.getAllBoys);


module.exports = router;
