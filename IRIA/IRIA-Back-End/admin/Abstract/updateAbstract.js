const { updateAbstract } = require('../../services/abstractService');

const updateAbstractController = async (req, res) => {
  try {
    const abstract = await updateAbstract(req.params.id, req.body, req.file);
    res.json({success:true, message:"Updated Successfully", data:abstract});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { updateAbstract: updateAbstractController };
