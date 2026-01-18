const express = require('express');
const router = express.Router();

const app = express();
const path = require('path');
const fs = require('fs');
const { UnregisteredGetData } = require('../controllers/Admincontrollers/VenturesContoller');
const { createGetInTouch } = require('../controllers/Admincontrollers/GetinTouchController');
const { getByVentureId, getFaqsbyId } = require('../controllers/Admincontrollers/VentureDesignController');
const { getContactSupport } = require('../controllers/Admincontrollers/ContactSupportController');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

router.get('/allventures/counts', UnregisteredGetData);
router.post('/create/getintouch', createGetInTouch)
router.get('/venture/design/:venture_id', getByVentureId)
router.get('/venture/faqs/:venture_id', getFaqsbyId)
router.get('/contact/support', getContactSupport)


module.exports = router;