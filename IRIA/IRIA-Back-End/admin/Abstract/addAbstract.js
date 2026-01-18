const { createAbstract } = require('../../services/abstractService');

const addAbstract = async (req, res) => {
  try {
    const abstract = await createAbstract(req.body, req.file);
    res.status(201).json({success:true, message:"Created Successfully", data:abstract});
  } catch (err) {
    res.status(500).json({succecss: false, error: err.message });
  }
};

module.exports = { addAbstract };
