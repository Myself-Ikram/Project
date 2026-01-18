const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { getAdminDashboardCounts } = require('../../controllers/AdminControllers/AdminDashboardController');
const router = express.Router();

router.get('/find', getAdminDashboardCounts);


module.exports = router;