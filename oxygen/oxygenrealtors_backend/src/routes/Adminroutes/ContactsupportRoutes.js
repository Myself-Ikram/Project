const express = require('express');
const { createContactSupport, getContactSupport, updateContactSupport } = require('../../controllers/Admincontrollers/ContactSupportController');
const router = express.Router();


router.post('/', createContactSupport);
router.get('/', getContactSupport);
router.patch('/:id', updateContactSupport)


module.exports = router;