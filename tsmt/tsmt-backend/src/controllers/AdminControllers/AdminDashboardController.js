const Client = require('../../models/ClientModels/ClientRegisterModel'); 
const Project = require('../../models/ClientModels/ProjectModel');
const AdminStaff = require('../../models/AdminModels/AdminStaffModel');
const Admin = require('../../models/AdminModels/AdminRegisterModel'); // <-- import Admin model

exports.getAdminDashboardCounts = async (req, res) => {
  console.log('Fetching admin dashboard counts');

  try {
    // Clients count
    const clients = await Client.countDocuments();

    // Projects count
    const totalProjects = await Project.countDocuments({ deleted: false });
    const completedProjects = await Project.countDocuments({
      deleted: false,
      projectStatus: 'completed',
    });
    const pendingProjects = totalProjects - completedProjects;

    // Staff role counts
    const [adminCount, superadminCount] = await Promise.all([
      Admin.countDocuments({ role: 'admin' }),
      Admin.countDocuments({ role: 'superadmin' }),
    ]);

    const [managerCount, auditorCount] = await Promise.all([
      AdminStaff.countDocuments({ role: 'manager' }),
      AdminStaff.countDocuments({ role: 'auditor' }),
    ]);

    res.json({
      clients,
      totalProjects,
      completedProjects,
      pendingProjects,
      staff: {
        admin: adminCount,
        superadmin: superadminCount,
        manager: managerCount,
        auditor: auditorCount,
      },
    });

    console.log('Dashboard counts fetched successfully');
  } catch (err) {
    console.error('Error fetching dashboard counts:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
