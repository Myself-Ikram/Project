const QuickLink = require('../models/quickLinksModel');
const { deleteFile } = require('../utils/imageUpload');
const mongoose = require('mongoose');

const createQuickLink = async (title, filePath) => {
  const download = new QuickLink({ title, file: filePath });
  return await download.save();
};

const getAllQuickLinks = async () => {
  return await QuickLink.find().sort({ createdAt: -1 });
};

const getQuickLinkById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return await QuickLink.findById(id);
};

const updateQuickLink = async (id, title, filePath) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  const download = await QuickLink.findById(id);
  if (!download) return null;

  if (title !== undefined) download.title = title;
  if (filePath) {
    if (download.file) deleteFile(download.file);
    download.file = filePath;
  }

  return await download.save();
};

const deleteQuickLink = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const download = await QuickLink.findById(id);
  if (!download) return false;

  if (download.file) deleteFile(download.file);
  await QuickLink.findByIdAndDelete(id);
  return true;
};

module.exports = {
  createQuickLink,
  getAllQuickLinks,
  getQuickLinkById,
  updateQuickLink,
  deleteQuickLink,
};
