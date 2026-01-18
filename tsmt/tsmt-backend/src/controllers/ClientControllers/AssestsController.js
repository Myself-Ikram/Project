const Asset = require('../../models/ClientModels/AssetsProjectModel');
const Project = require('../../models/ClientModels/ProjectModel');
const Client = require('../../models/ClientModels/ClientRegisterModel');

// POST: Create Asset
exports.createAsset = async (req, res) => {
  try {
    const { projectId, location, ...assetData } = req.body;

    const projectExists = await Project.findById(projectId);
    if (!projectExists) return res.status(404).json({ message: 'Project not found' });

    const newAsset = await Asset.create({
      projectId,
      location,
      ...assetData
    });

    res.status(201).json(newAsset);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET: All Assets by Project with Project & Location populated
exports.getAssetsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    // Step 1: Find all non-deleted assets for this project
const assets = await Asset.find({ projectId, deleted: false })
  .populate('projectId')
  .populate({
    path: 'category',
    select: 'name' // only include the "name" field from Category
  });

    if (!assets.length) {
      return res.status(404).json({ message: 'No assets found for this project.' });
    }

    // Step 2: Find the client who owns this project
    const client = await Client.findOne({}).lean(); // Lean makes it faster
    if (!client) {
      return res.status(404).json({ message: 'Client not found.' });
    }

    // Step 3: Map the location IDs to actual location objects from client.locations
    const enrichedAssets = assets.map(asset => {
      const matchedLocation = client.locations?.find(
        loc => loc._id.toString() === asset.location.toString()
      );

      return {
        ...asset.toObject(),
        location: matchedLocation || asset.location // fallback to original if not matched
      };
    });

    res.status(200).json(enrichedAssets);
  } catch (err) {
    console.error('Error fetching assets by project:', err);
    res.status(500).json({ error: err.message });
  }
};

// PATCH: Update Asset
exports.updateAsset = async (req, res) => {
  try {
    const updated = await Asset.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// SOFT DELETE: Mark Asset as deleted
exports.softDeleteAsset = async (req, res) => {
  try {
    await Asset.findByIdAndUpdate(req.params.id, { deleted: true });
    res.json({ message: 'Asset soft-deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.ChangeAsseststatustoPending = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ message: 'No asset IDs provided.' });
    }

    const first200 = ids.slice(0, 200);
    const rest = ids.slice(200);

    // Update first 200 to status: pending
    if (first200.length > 0) {
      await Asset.updateMany(
        { _id: { $in: first200 } },
        { $set: { status: 'pending' } }
      );
    }

    // Update rest to status: pending + floortosheet: true
    if (rest.length > 0) {
      await Asset.updateMany(
        { _id: { $in: rest } },
        { $set: { status: 'pending', floortosheet: true } }
      );
    }

    return res.status(200).json({
      message: 'Asset statuses updated successfully.',
      updatedFirst200: first200.length,
      updatedRest: rest.length
    });
  } catch (error) {
    console.error('Error updating asset statuses:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};


// POST: Upload multiple assets
exports.uploadManyAssets = async (req, res) => {
  try {
    const assets = req.body.assets; // Expecting an array of asset objects

    if (!Array.isArray(assets) || assets.length === 0) {
      return res.status(400).json({ message: 'No assets provided' });
    }

    // Optional: Validate projectId for each asset
    const invalidProjectIds = [];

    for (const asset of assets) {
      const exists = await Project.exists({ _id: asset.projectId });
      if (!exists) {
        invalidProjectIds.push(asset.projectId);
      }
    }

    if (invalidProjectIds.length > 0) {
      return res.status(400).json({ message: 'Invalid project IDs found', invalidProjectIds });
    }

    // All project IDs are valid, proceed to insert
    const insertedAssets = await Asset.insertMany(assets);

    res.status(201).json({ message: 'Assets uploaded successfully', data: insertedAssets });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.assignAuditorToAssets = async (req, res) => {
  try {
    const { assignedAuditor, assetIds } = req.body;

    if (!assignedAuditor || !Array.isArray(assetIds) || assetIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'assignedAuditor and assetIds are required.',
      });
    }

    const result = await Asset.updateMany(
      { _id: { $in: assetIds }, deleted: false },
      { $set: { assignedAuditor } }
    );

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} asset(s) updated successfully.`,
      data: result
    });
  } catch (error) {
    console.error('Error assigning auditor to assets:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while assigning auditor to assets.'
    });
  }
};


exports.updateAssetwithAudit = async (req, res) => {
  try {
    const files = req.files;
    const updateData = req.body;

    const asset = await Asset.findById(req.params.assetId);
    if (!asset) return res.status(404).json({ message: 'Asset not found' });

    const existingAudit = asset.audit || {};
    const auditUpdate = { ...existingAudit };

    const imageFields = [
      'serialNoimage',
      'DamageImage',
      'AssetImage'
    ];

    for (let field of imageFields) {
      const previousImages = Array.isArray(existingAudit[field]) ? existingAudit[field] : [];

      if (files && files[field]) {
        const newImages = files[field].map(file => ({
          image: `/uploads/${field}/${file.filename}`,
          checked: true // Mark uploaded images as checked
        }));
        auditUpdate[field] = [...previousImages, ...newImages];
      } else if (previousImages.length) {
        auditUpdate[field] = previousImages;
      }
    }

    // Non-image fields
    if (updateData.serialNo) auditUpdate.serialNo = updateData.serialNo;
    if (updateData.remarks) auditUpdate.remarks = updateData.remarks;

    // Update asset with audit data and set status to 'completed'
    const updatedAsset = await Asset.findByIdAndUpdate(
      req.params.assetId,
      {
        $set: {
          audit: auditUpdate,
          status: 'auditCompleted' // ✅ Automatically update status
        }
      },
      { new: true, runValidators: true }
    ).select('audit status');

    res.json(updatedAsset);

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


exports.getAssetwithAudit = async (req, res) => {
  try {
    const asset = await Asset.findById(req.params.assetId).select('audit');

    if (!asset) return res.status(404).json({ message: 'Asset not found' });

    res.json(asset.audit);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};