const express = require('express');
const { createVendorSupport, getVendorSupportTickets, updateVendorSupportTicket, deleteVendorSupportTicket } = require('../../controllers/vendorcontrollers/VendorSupportController');
const router = express.Router();

router.post('/',createVendorSupport);
router.get('/', getVendorSupportTickets);
router.patch('/clear/:id/ticket', updateVendorSupportTicket);
router.delete('/:id', deleteVendorSupportTicket);

module.exports = router;
