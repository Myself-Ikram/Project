const { deleteAbstract } = require('../../services/abstractService');

const deleteAbstractController = async (req, res) => {
  try {
    await deleteAbstract(req.params.id);
    res.json({ success: true, message: 'Abstract deleted successfully' });
  } catch (err) {
    res.status(500).json({ success:fasle, error: err.message });
  }
};

module.exports = { deleteAbstract: deleteAbstractController };
