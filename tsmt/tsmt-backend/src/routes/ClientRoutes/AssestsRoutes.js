// routes/projectRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../../middlewares/authmiddleware');
const { createAsset, getAssetsByProject, updateAsset, softDeleteAsset, ChangeAsseststatustoPending, uploadManyAssets, assignAuditorToAssets, updateAssetwithAudit, getAssetwithAudit, } = require('../../controllers/ClientControllers/AssestsController');

const assetUpload = require('../../utils/assetupload'); // 👈 your multer setup


const auditFields = [
  { name: 'serialNoimage', maxCount: 10 },
  { name: 'DamageImage', maxCount: 10 },
  { name: 'AssetImage', maxCount: 10 }
];

router.post('/', authMiddleware('client','admin'),createAsset);
router.get('/:projectId',authMiddleware('client','admin'), getAssetsByProject);
router.patch('/:id',authMiddleware('client','admin'), updateAsset);
router.delete('/:id',authMiddleware('client','admin'),softDeleteAsset);
router.post('/update/pending',authMiddleware('client','admin'),ChangeAsseststatustoPending)
router.post('/upload/many',authMiddleware('client','admin'), uploadManyAssets);
router.patch('/bulk/assign/auditor',authMiddleware('client','admin','manager'), assignAuditorToAssets);

router.patch(
  '/audit/:assetId',
  authMiddleware('admin', 'client','auditor'),
  assetUpload.fields(auditFields),
  updateAssetwithAudit
);
router.get('/audit/:assetId', authMiddleware('admin', 'client','auditor'), getAssetwithAudit);

module.exports = router;
