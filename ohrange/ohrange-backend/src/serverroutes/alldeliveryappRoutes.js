const express = require('express');
const router = express.Router();
const deliveryRegisterRoutes = require('../routes/deliveryroutes/deliveryRegisterRoutes');
const verifyAdminOrUserOrVendor = require('../middlewares/verifyAdminoruser');
const { getAllVendorOrders, getDeliveryBoyOrders, getAllVendorProcessingOrders, assignDeliveryBoyToOrder, updateOrderStatus } = require('../controllers/deliverycontrollers/deliveryregistercontroller');
const app = express();

app.use(express.json());

router.use('/delivery/register', deliveryRegisterRoutes);
router.get('/delivery/processing/:vendorId', verifyAdminOrUserOrVendor, getAllVendorProcessingOrders);
router.get('/delivery/acceptOrder/:orderId', verifyAdminOrUserOrVendor, assignDeliveryBoyToOrder);
router.get('/delivery/myOrders', verifyAdminOrUserOrVendor, getDeliveryBoyOrders);
router.get('/delivery/updateStatus/:orderId', verifyAdminOrUserOrVendor, updateOrderStatus);




module.exports = router;