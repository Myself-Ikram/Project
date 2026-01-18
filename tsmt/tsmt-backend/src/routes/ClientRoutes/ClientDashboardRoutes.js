const express = require('express');
const router = express.Router();
const dashboardController = require('../../controllers/ClientControllers/DashboardController');

router.get('/:clientId', dashboardController.getClientDashboardCounts);

module.exports = router;
