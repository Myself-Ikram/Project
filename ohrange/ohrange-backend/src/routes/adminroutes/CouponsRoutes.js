const express = require('express');
const { CreateCoupons, GetAllcoupons, UpdateCoupons, DeleteCoupons, GetCouponsWithValid } = require('../../controllers/admincontrollers/CouponsController');
const app = express();
const router = express.Router();

router.post('/', CreateCoupons);
router.get('/', GetAllcoupons);
router.get('/valid', GetCouponsWithValid);
router.put('/:id',UpdateCoupons );
router.delete('/:id',DeleteCoupons);

module.exports = router;
