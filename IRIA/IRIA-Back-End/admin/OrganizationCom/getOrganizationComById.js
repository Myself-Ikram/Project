const { getOrganizationComById } = require('../../services/organizationComService');

const getOrganizationComByIdController = async (req, res) => {
  try {
    const organizationCom = await getOrganizationComById(req.params.id);
    if (!organizationCom) return res.status(404).json({ message: 'OrganizationCom not found' });
    res.json({success:true, message: "Retrieved  data successfully", data: organizationCom});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { getOrganizationComById: getOrganizationComByIdController };
