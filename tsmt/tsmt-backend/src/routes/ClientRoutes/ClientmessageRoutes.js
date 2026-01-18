const express = require('express');
const authMiddleware = require('../../middlewares/authmiddleware');
const { CreateSupportMessage, GetAllClientMessages,UpdateClientMessages, DeleteClientMessages } = require('../../controllers/ClientControllers/ClientMessageController');
const router = express.Router();


router.post('/',CreateSupportMessage);
router.get('/',GetAllClientMessages);
router.patch('/:id',UpdateClientMessages);
router.delete('/', DeleteClientMessages)


module.exports = router;