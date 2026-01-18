const { getAllAbstracts } = require('../../services/abstractService');

const getAllAbstractsController = async (req, res) => {
  try {
    const abstracts = await getAllAbstracts();
    res.json({success:true, message:"Retrieved Data Successfully", data: abstracts});
  } catch (err) {
    res.status(500).json({success:false, error: err.message });
  }
};

module.exports = { getAllAbstracts: getAllAbstractsController };
