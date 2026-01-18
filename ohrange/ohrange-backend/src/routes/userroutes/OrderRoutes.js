const express = require('express');
const router = express.Router();
const orderController = require('../../controllers/usercontrollers/OrderController');

router.post('/', orderController.createOrder);
router.get('/', orderController.getAllOrders);
router.get('/:id', orderController.getOrderById);
router.get('/list/:userId', orderController.GetordersByUserid);
router.get('/vendor/:vendorId', orderController.getOrdersByVendor);
router.patch('/:id', orderController.updateOrder);
router.delete('/:id', orderController.deleteOrder);
router.patch('/status/:orderId', orderController.updateOrderStatus);

module.exports = router;
