const Project = require('../../models/ClientModels/ProjectModel')
const ClientStaff = require('../../models/ClientModels/ClientStaffModel')

exports.getClientDashboardCounts = async (req, res) => {
  try {
    const { clientId } = req.params;

    const totalProjects = await Project.countDocuments({ clientId, deleted: false });
    const vehicleProjects = await Project.countDocuments({ clientId, type: 'vehicles', deleted: false });
    const assetProjects = await Project.countDocuments({ clientId, type: 'assets', deleted: false });
    const totalStaff = await ClientStaff.countDocuments({ clientId, isDeleted: false });

    res.json({
      totalProjects,
      vehicleProjects,
      assetProjects,
      totalStaff
    });
  } catch (error) {
    console.error('Dashboard count error:', error);
    res.status(500).json({ error: error.message });
  }
};