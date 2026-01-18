const express = require('express');
const router = express.Router();
const userRegisterroutes = require('../routes/userroutes/userRegisterroutes');
const verifyAdminOrUser = require('../middlewares/verifyAdminoruser');
const app = express();
const CartRoutes = require('../routes/userroutes/CartRoutes')
const OrderRoutes = require('../routes/userroutes/OrderRoutes')
app.use(express.json());

router.use('/user/auth', userRegisterroutes);
router.use('/user/cart',verifyAdminOrUser, CartRoutes);
router.use('/user/order', verifyAdminOrUser, OrderRoutes)

module.exports = router;