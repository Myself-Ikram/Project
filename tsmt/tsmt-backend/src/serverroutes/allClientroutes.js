const express = require('express');
const router = express.Router();

const app = express();
const path = require('path');
const fs = require('fs'); 
const ClientregisterRoutes = require('../routes/ClientRoutes/ClientregisterRoutes');
const StaffRoutes = require('../routes/ClientRoutes/StaffRoutes');
const projectRoutes = require('../routes/ClientRoutes/ProjectRoutes');
const VehicleRoutes = require('../routes/ClientRoutes/VehicleRoutes')
const AssetsRoutes = require('../routes/ClientRoutes/AssestsRoutes')
const CategoryRoutes = require('../routes/AdminRoutes/CategoryRoutes')
const ClientSupportRoutes = require('../routes/ClientRoutes/ClientSupportRoutes')
const ClientMessageRoutes = require('../routes/ClientRoutes/ClientmessageRoutes')
const ClientDashboardRoutes = require('../routes/ClientRoutes/ClientDashboardRoutes')
const authMiddleware = require('../middlewares/authmiddleware');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


router.use('/client/auth', ClientregisterRoutes);
router.use('/client/staff', StaffRoutes);
router.use('/project', projectRoutes);
router.use('/project/vehicle', VehicleRoutes);
router.use('/project/assests', AssetsRoutes);
router.use('/categories',authMiddleware('client','admin'), CategoryRoutes);
router.use('/client/support/details',authMiddleware('client','admin'), ClientSupportRoutes);
router.use('/client/support/message',authMiddleware('client','admin'), ClientMessageRoutes);
router.use('/client/dashboard/counts',authMiddleware('client','staff'), ClientDashboardRoutes);



module.exports = router;