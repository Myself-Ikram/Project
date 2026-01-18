const Project = require('../../models/ClientModels/ProjectModel');
const Vehicle = require('../../models/ClientModels/VehicleprojectModel');
const Asset = require('../../models/ClientModels/AssetsProjectModel');
const Client = require('../../models/ClientModels/ClientRegisterModel');
const mongoose = require('mongoose');
const Razorpay = require('razorpay');
const dotenv = require('dotenv');
dotenv.config();

// POST: Create project (only limited fields allowed)
exports.createProject = async (req, res) => {
  try {
    const clientId = req.user.id;
    const { name, total, type, totalPlaces } = req.body;
    const projectCount = await Project.countDocuments(); 
    const newProjectId = `TSMT ${projectCount + 1}`;
    const newProject = new Project({
      clientId,
      name,
      total,
      type,
      totalPlaces,
      Id: newProjectId
    });

    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET: All projects not deleted
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ deleted: false }).populate('clientId', 'name companyName',);

    const enrichedProjects = await Promise.all(projects.map(async (project) => {
      let filledEntries = 0;
      let assignedEntries = 0;
      let notAssignedEntries = 0;

      if (project.type === 'assets') {
        filledEntries = await Asset.countDocuments({ projectId: project._id, deleted: false });
        assignedEntries = await Asset.countDocuments({
          projectId: project._id,
          deleted: false,
          assignedAuditor: { $ne: null }
        });
      } else if (project.type === 'vehicles') {
        filledEntries = await Vehicle.countDocuments({ projectId: project._id, deleted: false });
        assignedEntries = await Vehicle.countDocuments({
          projectId: project._id,
          deleted: false,
          assignedAuditor: { $ne: null }
        });
      }

      notAssignedEntries = filledEntries - assignedEntries;

      return {
        ...project.toObject(),
        filledEntries,
        remainingEntries: project.total - filledEntries,
        assignedEntries,
        notAssignedEntries
      };
    }));

    res.json(enrichedProjects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getProjectsByClient = async (req, res) => {
  try {
    const clientId = req.user.id; // Assuming clientId is from token

    const projects = await Project.find({ clientId, deleted: false });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /project/:id
exports.getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id).populate('clientId', 'name');

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PATCH: Update remaining fields
exports.updateProject = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedProject) return res.status(404).json({ message: 'Project not found' });

    res.json(updatedProject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.ChangestatustoCompleted = async (req, res) => {
  const { projectId } = req.params;
  const { projectStatus } = req.body;

  if (!['notapproved', 'processing', 'approved', 'completed'].includes(projectStatus)) {
    return res.status(400).json({ message: 'Invalid project status' });
  }

  try {
    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      { projectStatus },
      { new: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.status(200).json({
      message: `Project status updated to "${projectStatus}"`,
      data: updatedProject,
    });
  } catch (error) {
    console.error('Error updating project status:', error);
    res.status(500).json({ message: 'Server error' });
  }
}
// SOFT DELETE
exports.softDeleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await Project.findByIdAndUpdate(id, { deleted: true }, { new: true });

    if (!project) return res.status(404).json({ message: 'Project not found' });

    res.json({ message: 'Project soft-deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getIntialApprovedProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      isApproved: true,
      projectStatus: { $ne: "processing" },  
      payment: { $elemMatch: { status: 'paid' } }
    }).populate('clientId', 'name companyName' ); // Populate client name if needed

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

exports.GetAllprojectswithManagerId = async (req, res) => {
  const { managerId } = req.params;

  try {
    const projects = await Project.find({ managerId, deleted: false })
      .populate('clientId')
      .populate('managerId');

    const enrichedProjects = await Promise.all(projects.map(async (project) => {
      let filledEntries = 0;
      let assignedEntries = 0;
      let notAssignedEntries = 0;

      if (project.type === 'assets') {
        filledEntries = await Asset.countDocuments({ projectId: project._id, deleted: false });
        assignedEntries = await Asset.countDocuments({
          projectId: project._id,
          deleted: false,
          assignedAuditor: { $ne: null }
        });
      } else if (project.type === 'vehicles') {
        filledEntries = await Vehicle.countDocuments({ projectId: project._id, deleted: false });
        assignedEntries = await Vehicle.countDocuments({
          projectId: project._id,
          deleted: false,
          assignedAuditor: { $ne: null }
        });
      }

      notAssignedEntries = filledEntries - assignedEntries;

      return {
        ...project.toObject(),
        filledEntries,
        remainingEntries: project.total - filledEntries,
        assignedEntries,
        notAssignedEntries
      };
    }));

    res.status(200).json(enrichedProjects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

exports.GetProjectspecificwithvehicleorAssest = async (req, res) => {
  const { projectId } = req.params;

  try {
    // Step 1: Fetch the project
    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    // Step 2: Fetch all clients and map all their locations by _id
    const clients = await Client.find({}, 'locations'); // only get locations
    const locationMap = new Map();

    clients.forEach(client => {
      client.locations.forEach(loc => {
        locationMap.set(loc._id.toString(), loc);
      });
    });

    // Step 3: Fetch assets or vehicles
    let result;

    if (project.type === 'vehicles') {
      result = await Vehicle.find({ projectId, deleted: false })
        .populate('assignedAuditor', 'name email')
        .lean(); // use lean so we can modify the result easily
    } else if (project.type === 'assets') {
      result = await Asset.find({ projectId, deleted: false })
        .populate('assignedAuditor', 'name email')
        .populate('category', 'name')
        .lean();
    } else {
      return res.status(400).json({ message: 'Invalid project type' });
    }

    // Step 4: Attach full location object from the map
    result = result.map(item => {
      const locationId = item.location?.toString();
      const fullLocation = locationMap.get(locationId);
      return {
        ...item,
        location: fullLocation || null
      };
    });

    res.status(200).json({
      type: project.type,
      data: result
    });

  } catch (err) {
    console.error('Error fetching project details:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAuditorProjectStats = async (req, res) => {
  const { auditorId } = req.params;
  const { projectStatus } = req.query; 

  try {
    const auditorObjectId = new mongoose.Types.ObjectId(auditorId);

 const vehicleData = await Vehicle.aggregate([
  { $match: { assignedAuditor: auditorObjectId, deleted: false } },
  {
    $group: {
      _id: '$projectId',
      total: { $sum: 1 },
      pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
      completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } }
    }
  },
  {
    $lookup: {
      from: 'projects',
      localField: '_id',
      foreignField: '_id',
      as: 'project'
    }
  },
{
  $lookup: {
    from: 'clients',
    localField: 'project.clientId',
    foreignField: '_id',
    as: 'client'
  }
},
{ $unwind: { path: '$client', preserveNullAndEmptyArrays: true } },

  { $unwind: '$project' },
  ...(projectStatus ? [{
    $match: { 'project.projectStatus': projectStatus }
  }] : []),
  {
    $lookup: {
      from: 'adminstaffs',
      localField: 'project.managerId',
      foreignField: '_id',
      as: 'manager'
    }
  },
  { $unwind: { path: '$manager', preserveNullAndEmptyArrays: true } },
  {
    $project: {
      projectId: '$_id',
      projectName: '$project.name',
      projectStatus: '$project.projectStatus',
      type: '$project.type',
      totalAudits: '$total',
      pending: 1,
      completed: 1,
      manager: {
        name: '$manager.name',
        email: '$manager.email',
        mobile: '$manager.mobile'
      },
        client: {
      name: '$client.name',
      companyName: '$client.companyName',
      companyType: '$client.companyType'
    }
    }
  }
]);

const assetData = await Asset.aggregate([
  { $match: { assignedAuditor: auditorObjectId, deleted: false } },
  {
    $group: {
      _id: '$projectId',
      total: { $sum: 1 },
      pending: { $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } },
      completed: { $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] } }
    }
  },
  {
    $lookup: {
      from: 'projects',
      localField: '_id',
      foreignField: '_id',
      as: 'project'
    }
  },
  // Join with Client collection
{
  $lookup: {
    from: 'clients',
    localField: 'project.clientId',
    foreignField: '_id',
    as: 'client'
  }
},
{ $unwind: { path: '$client', preserveNullAndEmptyArrays: true } },

  { $unwind: '$project' },
  ...(projectStatus ? [{
    $match: { 'project.projectStatus': projectStatus }
  }] : []), // <-- Add this block
  {
    $lookup: {
      from: 'adminstaffs',
      localField: 'project.managerId',
      foreignField: '_id',
      as: 'manager'
    }
  },
  { $unwind: { path: '$manager', preserveNullAndEmptyArrays: true } },
  {
    $project: {
      projectId: '$_id',
      projectName: '$project.name',
      projectStatus: '$project.projectStatus',
      type: '$project.type',
      totalAudits: '$total',
      pending: 1,
      completed: 1,
      manager: {
        name: '$manager.name',
        email: '$manager.email',
        mobile: '$manager.mobile'
      },
        client: {
      name: '$client.name',
      companyName: '$client.companyName',
      companyType: '$client.companyType'
    }
    }
  }
]);

    const result = [...vehicleData, ...assetData];

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching auditor project stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getAuditorProjectStatswithLocation = async (req, res) => {
  const { auditorId } = req.params;
  const { projectId } = req.query;

  try {
    const auditorObjectId = new mongoose.Types.ObjectId(auditorId);
    const projectObjectId = projectId ? new mongoose.Types.ObjectId(projectId) : null;

    // Build reusable aggregation pipeline
    const buildAggregationPipeline = (modelType) => {
      const matchStage = {
        assignedAuditor: auditorObjectId,
        deleted: false
      };

      if (projectObjectId) {
        matchStage.projectId = projectObjectId;
      }

      return [
        { $match: matchStage },
        {
          $group: {
            _id: {
              projectId: '$projectId',
              locationId: '$location'
            },
            total: { $sum: 1 },
            pending: {
              $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
            },
            completed: {
              $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
            }
          }
        },
        {
          $group: {
            _id: '$_id.projectId',
            total: { $sum: '$total' },
            pending: { $sum: '$pending' },
            completed: { $sum: '$completed' },
            locationWiseStats: {
              $push: {
                locationId: '$_id.locationId',
                total: '$total',
                pending: '$pending',
                completed: '$completed'
              }
            }
          }
        },
        {
          $lookup: {
            from: 'projects',
            localField: '_id',
            foreignField: '_id',
            as: 'project'
          }
        },
        { $unwind: '$project' },
        {
          $lookup: {
            from: 'adminstaffs',
            localField: 'project.managerId',
            foreignField: '_id',
            as: 'manager'
          }
        },
        { $unwind: { path: '$manager', preserveNullAndEmptyArrays: true } },
        {
          $project: {
            projectId: '$_id',
            projectName: '$project.name',
            projectStatus: '$project.projectStatus',
            type: modelType,
            totalAudits: '$total',
            pending: 1,
            completed: 1,
            locationWiseStats: 1,
            manager: {
              name: '$manager.name',
              email: '$manager.email',
              mobile: '$manager.mobile'
            }
          }
        }
      ];
    };

    // Aggregate data from Vehicle and Asset
    const vehicleData = await Vehicle.aggregate(buildAggregationPipeline('vehicles'));
    const assetData = await Asset.aggregate(buildAggregationPipeline('assets'));

    // Get all clients with location info
    const clients = await Client.find({}, { locations: 1 });

    // Create locationId => locationData map
    const locationMap = {};
    clients.forEach(client => {
      client.locations.forEach(loc => {
        locationMap[loc._id.toString()] = {
          _id: loc._id,
          name: loc.name,
          address: loc.address,
          state: loc.state,
          city: loc.city
        };
      });
    });

    // Enrich location stats with full location details
    const enrichWithFullLocationDetails = (data) => {
      return data.map(project => {
        project.locationWiseStats = project.locationWiseStats.map(locStat => ({
          location: locationMap[locStat.locationId?.toString()] || null,
          total: locStat.total,
          pending: locStat.pending,
          completed: locStat.completed
        }));
        return project;
      });
    };

    // Merge both asset and vehicle project data
    const combinedData = enrichWithFullLocationDetails([...vehicleData, ...assetData]);

    // If projectId was passed, return only one project entry
    const result = projectObjectId
      ? combinedData.filter(item => item.projectId.toString() === projectId)
      : combinedData;

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching auditor project stats with location:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.GetAuditorOverallstats = async (req, res) => {
  const { auditorId } = req.params;
  try {
    const auditorObjectId = new mongoose.Types.ObjectId(auditorId);

    // Vehicle Stats
    const vehicleStats = await Vehicle.aggregate([
      { $match: { assignedAuditor: auditorObjectId, deleted: false } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          pending: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
          },
          completed: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      }
    ]);

    // Asset Stats
    const assetStats = await Asset.aggregate([
      { $match: { assignedAuditor: auditorObjectId, deleted: false } },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          pending: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
          },
          completed: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          }
        }
      }
    ]);

    // Extract values or default to 0
    const vStats = vehicleStats[0] || { total: 0, pending: 0, completed: 0 };
    const aStats = assetStats[0] || { total: 0, pending: 0, completed: 0 };

    const result = {
      totalAssigned: vStats.total + aStats.total,
      totalPending: vStats.pending + aStats.pending,
      totalCompleted: vStats.completed + aStats.completed
    };

    res.status(200).json(result);
  } catch (error) {
    console.error('Error fetching auditor stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.GetAssetsAndVehiclesByLocation = async (req, res) => {
  try {
    const { projectId, locationId } = req.params;

    if (!projectId || !locationId) {
      return res.status(400).json({ message: 'projectId and locationId are required' });
    }

    // Fetch non-deleted assets
    const assets = await Asset.find({
      projectId,
      location: locationId,
      deleted: false
    });

    // Fetch non-deleted vehicles
    const vehicles = await Vehicle.find({
      projectId,
      location: locationId,
      deleted: false
    });

    const response = [];

    if (assets.length > 0) {
      response.push({
        type: 'assets',
        data: assets
      });
    }

    if (vehicles.length > 0) {
      response.push({
        type: 'vehicles',
        data: vehicles
      });
    }

    if (response.length === 0) {
      return res.status(200).json({ message: 'No assets or vehicles found' });
    }

    res.json(response);
  } catch (err) {
    console.error('Error fetching assets and vehicles:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getManagerAuditSummary = async (req, res) => {
  const { managerId } = req.params;

  if (!managerId.match(/^[0-9a-fA-F]{24}$/)) {
    return res.status(400).json({ message: "Invalid managerId" });
  }

  try {
    // Assigned projects count
    const assignedProjects = await Project.countDocuments({ managerId, deleted: false });

    // Assets and Vehicles assigned to this manager (only not deleted)
    const [pendingAssets, completedAssets] = await Promise.all([
      Asset.countDocuments({ status: 'pending', deleted: false, assignedAuditor: managerId }),
      Asset.countDocuments({ status: 'completed', deleted: false, assignedAuditor: managerId })
    ]);

    const [pendingVehicles, completedVehicles] = await Promise.all([
      Vehicle.countDocuments({ status: 'pending', deleted: false, assignedAuditor: managerId }),
      Vehicle.countDocuments({ status: 'completed', deleted: false, assignedAuditor: managerId })
    ]);

    const pendingReviews = pendingAssets + pendingVehicles;
    const completedAudits = completedAssets + completedVehicles;

    // Active auditors: unique auditors who are assigned pending work (excluding managerId)
    const assetAuditors = await Asset.distinct('assignedAuditor', {
      status: 'pending',
      deleted: false,
      assignedAuditor: { $ne: null }
    });

    const vehicleAuditors = await Vehicle.distinct('assignedAuditor', {
      status: 'pending',
      deleted: false,
      assignedAuditor: { $ne: null }
    });

    const allAuditors = new Set([...assetAuditors, ...vehicleAuditors]);
    const activeAuditors = allAuditors.size;

    res.json({
      managerId,
      assignedProjects,
      pendingReviews,
      completedAudits,
      activeAuditors,
      totalAuditors: activeAuditors // For now assume same as active unless you have an AdminStaff hierarchy
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.CreatePaymentwithGateway = async (req, res) => {
  const { projectId } = req.params;
  const { term } = req.body; 

  try {
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    let amount;
    if (project.mode === 'full') {
      amount = project.total;
    } else {
      // partial
      const paymentTerm = project.payment.find(p => p.term === term);
      if (!paymentTerm || paymentTerm.status === 'paid') {
        return res.status(400).json({ message: 'Invalid or already paid term' });
      }
      amount = paymentTerm.amount;
    }

    const order = await razorpay.orders.create({
      amount: amount * 100, // in paise
      currency: 'INR',
      receipt: `proj_${project._id}_term${term || 1}`,
    });

    res.json({
      success: true,
      orderId: order.id,
      amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
}

// routes/payment.js
exports.VerifyPayment = async (req, res) => {
  const { projectId } = req.params;
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, term } = req.body;

  try {
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.mode === 'full') {
      project.payment = [{
        term: 1,
        date: new Date(),
        amount: project.total,
        status: 'paid',
      }];
    } else {
      const paymentIndex = project.payment.findIndex(p => p.term === term);
      if (paymentIndex !== -1) {
        project.payment[paymentIndex].status = 'paid';
        project.payment[paymentIndex].date = new Date();
      }
    }

    await project.save();
    res.json({ success: true, message: 'Payment updated successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Payment update failed' });
  }
}