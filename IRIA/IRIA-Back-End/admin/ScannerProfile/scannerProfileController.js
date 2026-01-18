const service = require("../../services/scannerProfileService");

exports.create = async (req, res) => {
  try {
    const profile = await service.createProfile(req.body);
    res
      .status(201)
      .json({ success: true, message: "added successfully", data: profile });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const profiles = await service.getAllProfiles();
    res.json({
      success: true,
      message: "retrieved data successfully",
      data: profiles,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const profile = await service.getProfileById(req.params.id);
    if (!profile) return res.status(404).json({ message: "Not found" });
    res.json({
      success: true,
      message: "retrieved data successfully",
      data: profile,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const profile = await service.updateProfile(req.params.id, req.body);
    if (!profile) return res.status(404).json({ message: "Not found" });
    res.json({
      success: true,
      message: "Updated data successfully",
      data: profile,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const profile = await service.deleteProfile(req.params.id);
    if (!profile) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
