// routes/projectRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middlewares/authmiddleware');
const vehicleUpload = require('../../utils/multer');
const { createVehicle, getVehiclesByProject, updateVehicle, softDeleteVehicle, ChangeVehicleStatusToPending, uploadManyVehicles, GetVehiclefromAuditor, assignAuditorToVehicles, UpdateVehicleFromAuditor, GetVehiclesWithLocationId, getVehicleByChasisNo, getVehicleByProjectAndChasisNo } = require('../../controllers/ClientControllers/VehicleController');


const auditFields = [
  { name: 'chassisNoImage', maxCount: 10 },
  { name: 'frontCarImage', maxCount: 10 },
  { name: 'stepney', maxCount: 10 },
  { name: 'toolKit', maxCount: 10 },
  { name: 'speedoMeter', maxCount: 10 },
  { name: 'battery', maxCount: 10 },
  { name: 'bumperDamage', maxCount: 10 },
  { name: 'windshieldDamage', maxCount: 10 },
  { name: 'bodyScratches', maxCount: 10 },
  { name: 'bodyDamage', maxCount: 10 }
];

router.post('/', authMiddleware('client','admin'), createVehicle);
router.get('/:projectId',authMiddleware('client','admin'), getVehiclesByProject);
// router.get('/chasis/:chasisNo',authMiddleware('auditor'), getVehicleByChasisNo);
router.get('/chasis/:projectId/:chasisNo',authMiddleware('auditor'), getVehicleByProjectAndChasisNo);

router.patch('/:id',authMiddleware('client','admin'), updateVehicle);
router.patch('/bulk/assign/auditor',authMiddleware('client','admin','manager'), assignAuditorToVehicles);
router.delete('/:id',authMiddleware('client','admin'), softDeleteVehicle);
router.post('/update/pending',authMiddleware('client','admin'),ChangeVehicleStatusToPending)
router.post('/upload/many',authMiddleware('client','admin'), uploadManyVehicles);

router.patch('/auditor/:vehicleId',authMiddleware('client','admin','auditor'), vehicleUpload.fields(auditFields), UpdateVehicleFromAuditor);
router.get('/auditor/:vehicleId',authMiddleware('client','admin','auditor'), GetVehiclefromAuditor);
router.get('/location/:projectId/:locationId',authMiddleware('client','admin','auditor'), GetVehiclesWithLocationId);

module.exports = router;
