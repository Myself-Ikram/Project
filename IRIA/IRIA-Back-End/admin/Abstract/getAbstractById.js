const { getAbstractById } = require('../../services/abstractService');

const getAbstractByIdController = async (req, res) => {
  try {
    const abstract = await getAbstractById(req.params.id);
    if (!abstract) return res.status(404).json({ message: 'Abstract not found' });
    res.json({success:true, message: "Retrieved  data successfully", data: abstract});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { getAbstractById: getAbstractByIdController };
