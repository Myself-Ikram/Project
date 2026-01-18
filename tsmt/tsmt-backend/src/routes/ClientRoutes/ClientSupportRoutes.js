const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { CreateClientSupport, GetClientSupportDetails } = require('../../controllers/ClientControllers/ClientSupportController');
const router = express.Router();


router.post('/',CreateClientSupport);
router.get('/',GetClientSupportDetails);


module.exports = router;