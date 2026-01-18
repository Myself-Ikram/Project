const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware'); // Assumed path for your auth middleware
const {
    registerStaff,
    getAllStaff,
    getStaffById,
    updateStaff,
    deleteStaff,
    loginStaff,
    getAuditors,
    getAuditordetailswithToken
} = require('../../controllers/AdminControllers/AdminStaffController'); // Adjust the path to your controller file
const router = express.Router();

router.post('/', authMiddleware('admin','manager'),registerStaff);
router.post('/login', loginStaff);
router.get('/', getAllStaff);
router.get('/:id', getStaffById);
router.get('/auditor/me',authMiddleware('auditor'), getAuditordetailswithToken);

router.get('/all/auditors',authMiddleware('admin','manager','client'), getAuditors);
router.put('/:id',authMiddleware('admin',), updateStaff);
router.delete('/:id', authMiddleware('admin',),deleteStaff);

module.exports = router;
