const { deleteOrganizationCom } = require('../../services/organizationComService');

const deleteOrganizationComController = async (req, res) => {
  try {
    await deleteOrganizationCom(req.params.id);
    res.json({ success: true, message: 'OrganizationCom deleted successfully' });
  } catch (err) {
    res.status(500).json({ success:fasle, error: err.message });
  }
};

module.exports = { deleteOrganizationCom: deleteOrganizationComController };
