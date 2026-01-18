
// routes/stateRoutes.js
const express = require('express');
const { createState, getAllStates, getStateById, updateState, updateCityInState, deleteState, deleteCityFromState, addCityToState } = require('../../controllers/AdminControllers/StateControllers');
const router = express.Router();
// const authMiddleware = require('../middlewares/authMiddleware'); // Assuming this path is correct

// Routes for States
router.post('/', createState);
router.get('/', getAllStates);
router.get('/:id', getStateById);
router.put('/:id', updateState);
router.delete('/:id', deleteState);

// Routes for Cities within a State
router.post('/:stateId/cities', addCityToState);
router.put('/:stateId/cities/:cityId', updateCityInState);
router.delete('/:stateId/cities/:cityId', deleteCityFromState);

module.exports = router;