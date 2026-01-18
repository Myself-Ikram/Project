const ScannerProfile = require('../models/scannerProfileModel');

const createProfile = async (data) => {
  const profile = new ScannerProfile(data);
  return await profile.save();
};

const getAllProfiles = async () => {
  return await ScannerProfile.find();
};

const getProfileById = async (id) => {
  return await ScannerProfile.findById(id);
};

const updateProfile = async (id, data) => {
  if (data.password) {
    const bcrypt = require('bcrypt');
    data.password = await bcrypt.hash(data.password, 10);
  }
  return await ScannerProfile.findByIdAndUpdate(id, data, { new: true });
};

const deleteProfile = async (id) => {
  return await ScannerProfile.findByIdAndDelete(id);
};

module.exports = {
  createProfile,
  getAllProfiles,
  getProfileById,
  updateProfile,
  deleteProfile,
};
