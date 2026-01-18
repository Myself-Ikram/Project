const { createOrganizationCom } = require('../../services/organizationComService');

const addOrganizationCom = async (req, res) => {
  try {
    const organizationCom = await createOrganizationCom(req.body, req.file);
    res.status(201).json({success:true, message:"Created Successfully", data:organizationCom});
  } catch (err) {
    res.status(500).json({succecss: false, error: err.message });
  }
};

module.exports = { addOrganizationCom };
