const { getExhibitorById } = require('../../services/exhibitorService');

const getExhibitorByIdController = async (req, res) => {
  try {
    const exhibitor = await getExhibitorById(req.params.id);
    if (!exhibitor) return res.status(404).json({ message: 'Exhibitor not found' });
    res.json({success:true, message: "Retrieved  data successfully", data: exhibitor});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { getExhibitorById: getExhibitorByIdController };
