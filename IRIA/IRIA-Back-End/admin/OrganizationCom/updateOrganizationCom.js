const { updateOrganizationCom } = require('../../services/organizationComService');

const updateOrganizationComController = async (req, res) => {
  try {
    const organizationCom = await updateOrganizationCom(req.params.id, req.body, req.file);
    res.json({success:true, message:"Updated Successfully", data:organizationCom});
  } catch (err) {
    res.status(500).json({ success:false, error: err.message });
  }
};

module.exports = { updateOrganizationCom: updateOrganizationComController };
