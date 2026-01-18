const { getAllOrganizationComs } = require('../../services/organizationComService');

const getAllOrganizationComsController = async (req, res) => {
  try {
    const organizationComs = await getAllOrganizationComs();
    res.json({success:true, message:"Retrieved Data Successfully", data: organizationComs});
  } catch (err) {
    res.status(500).json({success:false, error: err.message });
  }
};

module.exports = { getAllOrganizationComs: getAllOrganizationComsController };
