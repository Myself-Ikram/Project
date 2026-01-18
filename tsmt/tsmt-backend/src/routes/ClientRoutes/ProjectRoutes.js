// routes/projectRoutes.js
const express = require('express');
const router = express.Router();
const projectController = require('../../controllers/ClientControllers/ProjectController');
const authMiddleware = require('../../middlewares/authmiddleware');

router.post('/', authMiddleware('client','admin','staff'), projectController.createProject);
router.get('/',authMiddleware('client','admin','staff'), projectController.getProjects);
router.get('/intial/approved',authMiddleware('client','admin','staff'), projectController.getIntialApprovedProjects);
router.get('/specific/:id',authMiddleware('client','admin', 'staff'), projectController.getProjectById);
router.get('/manager/:managerId',authMiddleware('client','admin', 'staff','manager'), projectController.GetAllprojectswithManagerId);
router.get('/clientid',authMiddleware('client','admin', 'staff'), projectController.getProjectsByClient);
router.patch('/:id',authMiddleware('client','admin','staff'), projectController.updateProject);
router.patch('/status/completed/:projectId',authMiddleware('auditor'), projectController.ChangestatustoCompleted);
router.delete('/:id', authMiddleware('client','admin','staff'), projectController.softDeleteProject);
router.get('/specific/any/:projectId',authMiddleware('client','admin','staff','manager','auditor'), projectController.GetProjectspecificwithvehicleorAssest);
router.get('/all/auditor/:auditorId',authMiddleware('client','admin','staff','manager','auditor'), projectController.getAuditorProjectStats);
router.get('/all/auditor/locationwise/:auditorId',authMiddleware('client','admin','staff','manager','auditor'), projectController.getAuditorProjectStatswithLocation);
router.get('/overall/auditor/stats/:auditorId',authMiddleware('auditor'), projectController.GetAuditorOverallstats);
router.get('/location/based/:projectId/:locationId',authMiddleware('auditor'), projectController.GetAssetsAndVehiclesByLocation);
router.get('/dashboard/manager/:managerId',authMiddleware('client','admin', 'staff','manager'), projectController.getManagerAuditSummary);

router.post('/paymentgateway/:projectId',authMiddleware('client','admin','staff'), projectController.CreatePaymentwithGateway);
router.post('/verify/payment',authMiddleware('client','admin','staff'), projectController.VerifyPayment);
module.exports = router;
