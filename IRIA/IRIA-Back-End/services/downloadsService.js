const Download = require('../models/downloadsModel');
const { deleteFile } = require('../utils/imageUpload');
const mongoose = require('mongoose');

const createDownload = async (title, filePath) => {
  const download = new Download({ title, file: filePath });
  return await download.save();
};

const getAllDownloads = async () => {
  return await Download.find().sort({ createdAt: -1 });
};

const getDownloadById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return await Download.findById(id);
};

const updateDownload = async (id, title, filePath) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;

  const download = await Download.findById(id);
  if (!download) return null;

  if (title !== undefined) download.title = title;
  if (filePath) {
    if (download.file) deleteFile(download.file);
    download.file = filePath;
  }

  return await download.save();
};

const deleteDownload = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) return false;

  const download = await Download.findById(id);
  if (!download) return false;

  if (download.file) deleteFile(download.file);
  await Download.findByIdAndDelete(id);
  return true;
};

module.exports = {
  createDownload,
  getAllDownloads,
  getDownloadById,
  updateDownload,
  deleteDownload,
};
