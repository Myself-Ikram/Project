const { getAllExhibitors } = require('../../services/exhibitorService');

const getAllExhibitorsController = async (req, res) => {
  try {
    const exhibitors = await getAllExhibitors();
    res.json({success:true, message:"Retrieved Data Successfully", data: exhibitors});
  } catch (err) {
    res.status(500).json({success:false, error: err.message });
  }
};

module.exports = { getAllExhibitors: getAllExhibitorsController };
