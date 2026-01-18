const express = require('express');
const { CreateDeliveryCost, GetDeliveryCost, GetDeliveryCostById, UpdateDeliveryCost, DeleteDeliveryCost } = require('../../controllers/admincontrollers/DeliveryCostController');
const app = express();
const router = express.Router();

router.post('/', CreateDeliveryCost);
router.get('/', GetDeliveryCost);
// router.get('/:id', GetDeliveryCostById);
router.put('/:id',UpdateDeliveryCost );
router.delete('/:id',DeleteDeliveryCost);

module.exports = router;
