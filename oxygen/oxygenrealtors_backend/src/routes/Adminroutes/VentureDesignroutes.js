const express = require('express');
const {
  createDesign,
  getAllDesigns,
  getDesignById,
  updateDesign,
  deleteDesign,
  addPlot,
  updatePlot,
  deletePlot,
  getByVentureId
} = require('../../controllers/Admincontrollers/VentureDesignController');

const router = express.Router();

router.post('/', createDesign);
router.get('/', getAllDesigns);
router.get('/:id', getDesignById);
router.get("/list/:venture_id", getByVentureId)
router.patch('/:id', updateDesign);
router.delete('/:id', deleteDesign);
router.post('/plot/:id', addPlot);
router.patch('/plot/:id/:plotId', updatePlot);
router.delete('/plot/:id/:plotId', deletePlot);

module.exports = router;
