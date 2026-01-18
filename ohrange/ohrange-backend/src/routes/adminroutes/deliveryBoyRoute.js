const express = require('express');
const { getAllDeliveryUsers, approveDeliveryUser } = require('../../controllers/admincontrollers/DeliveryBoyCoontrollers');
const verifyAdminToken = require('../../middlewares/adminauth');
const app = express();
const router = express.Router();

router.get('/', verifyAdminToken, getAllDeliveryUsers);
router.get('/:status/:id', verifyAdminToken, approveDeliveryUser);

module.exports = router;
