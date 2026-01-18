const { deleteExhibitor } = require('../../services/exhibitorService');

const deleteExhibitorController = async (req, res) => {
  try {
    await deleteExhibitor(req.params.id);
    res.json({ success: true, message: 'Exhibitor deleted successfully' });
  } catch (err) {
    res.status(500).json({ success:fasle, error: err.message });
  }
};

module.exports = { deleteExhibitor: deleteExhibitorController };
