const express = require('express');
const { createGetInTouch, getAllGetInTouch, updateGetInTouch } = require('../../controllers/Admincontrollers/GetinTouchController');
const router = express.Router();


router.post('/', createGetInTouch);
router.get('/', getAllGetInTouch);
router.patch('/:id', updateGetInTouch)


module.exports = router;