const express = require('express');
const router = express.Router();
const verifyAdminOrUserOrVendor = require('../middlewares/verifyAdminoruser');
const Vendorregisterroutes = require('../routes/vendorroutes/VendorRegisterRoutes');
const ProductRoutes = require('../routes/vendorroutes/ProductsRoutes');
const DeliveryBoyRoutes = require('../routes/vendorroutes/DeliveryBoyRoutes');

const VendorSupportRoutes = require('../routes/vendorroutes/VendorSupportRoutes')
const UnRegisteredRoutes = require('../routes/vendorroutes/UnRegisteredRoutes');
const app = express();
const path = require('path');
const fs = require('fs');
app.use(express.json());

router.use('/vendor/auth', Vendorregisterroutes);
router.use('/vendor/product', verifyAdminOrUserOrVendor, ProductRoutes);
router.use('/vendor/boys', verifyAdminOrUserOrVendor, DeliveryBoyRoutes);
router.use('/vendor/support', verifyAdminOrUserOrVendor, VendorSupportRoutes);
router.use('/unregistered', UnRegisteredRoutes);

module.exports = router;