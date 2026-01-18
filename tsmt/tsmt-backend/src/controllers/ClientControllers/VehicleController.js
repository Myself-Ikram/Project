const Vehicle = require('../../models/ClientModels/VehicleprojectModel');
const Project = require('../../models/ClientModels/ProjectModel');
const Client = require('../../models/ClientModels/ClientRegisterModel');

// POST: Create Vehicle (with projectId and location ID)
exports.createVehicle = async (req, res) => {
  try {
    const { projectId, location, ...vehicleData } = req.body;

    const projectExists = await Project.findById(projectId);
    if (!projectExists) return res.status(404).json({ message: 'Project not found' });

    const newVehicle = await Vehicle.create({
      projectId,
      location,
      ...vehicleData
    });

    res.status(201).json(newVehicle);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET: Vehicles by projectId with populated project & location
exports.getVehiclesByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    // Step 1: Find vehicles
    const vehicles = await Vehicle.find({ projectId, deleted: false })
      .populate('projectId');

    if (!vehicles.length) {
      return res.status(404).json({ message: 'No vehicles found for this project.' });
    }

    // Step 2: Find client who has this project
    const client = await Client.findOne({}).lean(); // adjust query if needed

    // Step 3: Replace location ID with location object
    const enrichedVehicles = vehicles.map(vehicle => {
      const matchedLocation = client?.locations?.find(
        loc => loc._id.toString() === vehicle.location.toString()
      );

      return {
        ...vehicle.toObject(),
        location: matchedLocation || vehicle.location
      };
    });

    res.status(200).json(enrichedVehicles);
  } catch (err) {
    console.error('Error fetching vehicles:', err);
    res.status(500).json({ error: err.message });
  }
};

// PATCH
exports.updateVehicle = async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// SOFT DELETE
exports.softDeleteVehicle = async (req, res) => {
  try {
    await Vehicle.findByIdAndUpdate(req.params.id, { deleted: true });
    res.json({ message: 'Vehicle soft-deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.ChangeVehicleStatusToPending = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'No vehicle IDs provided.' });
    }

    const first200 = ids.slice(0, 200);
    const rest = ids.slice(200);

    // Update first 200 to status: pending
    if (first200.length > 0) {
      await Vehicle.updateMany(
        { _id: { $in: first200 } },
        { $set: { status: 'pending' } }
      );
    }

    // Update rest to status: pending + floortosheet: true
    if (rest.length > 0) {
      await Vehicle.updateMany(
        { _id: { $in: rest } },
        { $set: { status: 'pending', floortosheet: true } }
      );
    }

    return res.status(200).json({
      message: 'Vehicle statuses updated successfully.',
      updatedFirst200: first200.length,
      updatedRest: rest.length
    });
  } catch (error) {
    console.error('Error updating vehicle statuses:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// POST: Upload multiple vehicles
exports.uploadManyVehicles = async (req, res) => {
  try {
    const vehicles = req.body.vehicles; // Expecting an array of vehicle objects

    if (!Array.isArray(vehicles) || vehicles.length === 0) {
      return res.status(400).json({ message: 'No vehicles provided' });
    }

    // Validate all projectIds (you can do the same for locations if needed)
    const invalidProjectIds = [];

    for (const vehicle of vehicles) {
      const exists = await Project.exists({ _id: vehicle.projectId });
      if (!exists) {
        invalidProjectIds.push(vehicle.projectId);
      }
    }

    if (invalidProjectIds.length > 0) {
      return res.status(400).json({
        message: 'Invalid project IDs found',
        invalidProjectIds
      });
    }

    // All project IDs valid, insert
    const insertedVehicles = await Vehicle.insertMany(vehicles);

    res.status(201).json({
      message: 'Vehicles uploaded successfully',
      data: insertedVehicles
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.assignAuditorToVehicles = async (req, res) => {
  try {
    const { assignedAuditor, vehicleIds } = req.body;

    if (!assignedAuditor || !Array.isArray(vehicleIds) || vehicleIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'assignedAuditor and vehicleIds are required.',
      });
    }

    const result = await Vehicle.updateMany(
      { _id: { $in: vehicleIds }, deleted: false },
      { $set: { assignedAuditor } }
    );

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} vehicle(s) updated successfully.`,
      data: result
    });
  } catch (error) {
    console.error('Error assigning auditor to vehicles:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while assigning auditor to vehicles.'
    });
  }
};


exports.GetVehiclefromAuditor = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.vehicleId).select('audit');
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });
    res.json(vehicle.audit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

exports.getVehicleByChasisNo = async (req, res) => {
  const { chasisNo } = req.params;

  if (!chasisNo) {
    return res.status(400).json({ message: 'Chasis number is required' });
  }

  try {
    const vehicle = await Vehicle.findOne({ chasisNo }); // or use 'audit.chasisNo' if needed

    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    return res.status(200).json(vehicle);
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getVehicleByProjectAndChasisNo = async (req, res) => {
  const { projectId, chasisNo } = req.params;

  if (!projectId || !chasisNo) {
    return res.status(400).json({ message: 'Project ID and Chasis Number are required' });
  }

  try {
    const vehicle = await Vehicle.findOne({
      projectId,
      chasisNo, // This is the top-level chasisNo
      deleted: false
    });

    // If your chasisNo is under audit instead, use:
    // const vehicle = await Vehicle.findOne({
    //   projectId,
    //   'audit.chasisNo': chasisNo,
    //   deleted: false
    // });

    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }

    return res.status(200).json(vehicle);
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// ✅ Create/Update Audit for a Vehicle
exports.UpdateVehicleFromAuditor = async (req, res) => {
  try {
    const files = req.files;
    const updateData = req.body;

    const vehicle = await Vehicle.findById(req.params.vehicleId);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    const existingAudit = vehicle.audit || {};
    const auditUpdate = { ...existingAudit };

    const imageFields = [
      'chassisNoImage',
      'frontCarImage',
      'stepney',
      'toolKit',
      'speedoMeter',
      'battery',
      'bumperDamage',
      'windshieldDamage',
      'bodyScratches',
      'bodyDamage'
    ];

    for (let field of imageFields) {
      const previousImages = Array.isArray(existingAudit[field]) ? existingAudit[field] : [];
      if (files && files[field]) {
        const newImages = files[field].map(file => ({
          image: `/uploads/${field}/${file.filename}`,
          checked: true
        }));

        auditUpdate[field] = [...previousImages, ...newImages];
      } else if (previousImages.length) {
        auditUpdate[field] = previousImages;
      }
    }

    // Other audit fields
    if (updateData.chasisNo) auditUpdate.chasisNo = updateData.chasisNo;
    if (updateData.remarks) auditUpdate.remarks = updateData.remarks;

    // 🔁 Set status to 'completed'
    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.vehicleId,
      {
        $set: {
          audit: auditUpdate,
          status: 'auditCompleted' // 👈 Add this line
        }
      },
      { new: true, runValidators: true }
    ).select('audit status');

    res.json(updatedVehicle);

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


// ✅ Delete Audit Section (reset)
exports.Deletevehiclefromauditor = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.vehicleId);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    vehicle.audit = undefined; // or = {} if you prefer an empty object
    await vehicle.save();
    res.json({ message: 'Audit section removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
exports.GetVehiclesWithLocationId = async (req, res) => {
  try {
    const { projectId, locationId } = req.params;
  console.log('req.params =', req.params);
    if (!projectId || !locationId) {
      return res.status(400).json({ message: 'projectId and locationId are required' });
    }

    const vehicles = await Vehicle.find({
      projectId,
      location: locationId,
      deleted: false // filter out soft-deleted vehicles
    });

    res.json(vehicles);
  } catch (err) {
    console.error('Error fetching vehicles:', err);
    res.status(500).json({ message: 'Server error' });
  }
};