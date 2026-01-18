const { updateExhibitor } = require('../../services/exhibitorService');

const updateExhibitorController = async (req, res) => {
  try {
    const exhibitor = await updateExhibitor(req.params.id, req.body, req.file);
    res.json({success:true, message:"Updated Successfully", data:exhibitor});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { updateExhibitor: updateExhibitorController };
