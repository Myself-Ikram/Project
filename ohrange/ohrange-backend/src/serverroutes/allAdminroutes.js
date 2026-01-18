const express = require('express');
const router = express.Router();
const verifyAdminToken = require('../middlewares/adminauth');
const verifyAdminOrUser = require('../middlewares/verifyAdminoruser');
const app = express();
const path = require('path');
const fs = require('fs'); const adminregisterroute = require('../routes/adminroutes/adminregisterroute');
const BannerRoutes = require('../routes/adminroutes/BannerRoutes');
const CategoryRoutes = require('../routes/adminroutes/Categoryroutes');
const Subcategoryroutes = require('../routes/adminroutes/Subcategoryroutes');
const CouponsRoutes = require('../routes/adminroutes/CouponsRoutes');
const DeliveryCostRoutes = require('../routes/adminroutes/DeliveryCostRoutes')
const DeliveryBoyRoutes = require('../routes/adminroutes/deliveryBoyRoute')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


router.use('/admin/auth', adminregisterroute);
router.use('/banners', BannerRoutes);
router.use('/categories', verifyAdminToken, CategoryRoutes);
router.use('/subcategories', Subcategoryroutes);
router.use('/coupons', verifyAdminToken, CouponsRoutes);
router.use('/deliverycosts', verifyAdminToken, DeliveryCostRoutes);
router.use('/deliveryboys', verifyAdminToken, DeliveryBoyRoutes);



module.exports = router;