const express = require('express');
const router = express.Router();

const app = express();
const path = require('path');
const fs = require('fs');
const AdminregisterRoutes = require('../routes/AdminRoutes/AdminregisterRoutes');
const AdminRoutes = require('../routes/AdminRoutes/AdminRoutes');
const StateRoutes = require('../routes/AdminRoutes/StateRoutes');

const AdminStaffRoutes = require('../routes/AdminRoutes/AdminStaffRoutes');
const AdminDashboardRoutes = require('../routes/AdminRoutes/AdminDashboardroutes');
const authMiddleware = require('../middlewares/authmiddleware');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


router.use('/admin/auth', AdminregisterRoutes);
router.use('/admin/creation', AdminRoutes);
router.use('/admin/staff', AdminStaffRoutes);
router.use('/admin/states', StateRoutes);
router.use('/admin/dashboard/counts',authMiddleware('admin'), AdminDashboardRoutes);


module.exports = router;