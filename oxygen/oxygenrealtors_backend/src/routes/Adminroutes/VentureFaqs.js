const express = require('express');
const router = express.Router();
const faqController = require('../../controllers/Admincontrollers/VentureFaqController');

router.get('/:ventureId', faqController.getFaqs);
router.post('/:ventureId', faqController.addFaq);
router.put('/:ventureId/:faqId', faqController.updateFaq);
router.delete('/:ventureId/:faqId', faqController.deleteFaq);

module.exports = router;
