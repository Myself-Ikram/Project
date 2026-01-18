const { createExhibitor } = require('../../services/exhibitorService');

const addExhibitor = async (req, res) => {
  try {
    const exhibitor = await createExhibitor(req.body, req.file);
    res.status(201).json({success:true, message:"Created Successfully", data:exhibitor});
  } catch (err) {
    res.status(500).json({succecss: false, error: err.message });
  }
};

module.exports = { addExhibitor };
