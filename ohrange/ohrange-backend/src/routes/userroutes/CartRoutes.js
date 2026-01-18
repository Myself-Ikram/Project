const express = require('express');
const { AddtoCart, GetcartWithUserid, UpdateCartofuser, DeleteCart, DeleteAllCartItems } = require('../../controllers/usercontrollers/CartController');
const app = express();
const router = express.Router();

router.post('/', AddtoCart);
router.get('/:userId', GetcartWithUserid);
router.patch('/:userId/:productId',UpdateCartofuser );
router.delete('/delete/:userId/:productId',DeleteCart);
router.delete('/delete-all/:userId',DeleteAllCartItems);

module.exports = router;
