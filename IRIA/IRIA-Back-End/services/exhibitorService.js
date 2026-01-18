const Exhibitor = require('../models/exhibitorModel');
const path = require('path');
const { deleteFile } = require('../utils/imageUpload');

const baseImagePath = 'uploads/exhibitorPic/';

const createExhibitor = async (data, file) => {
  const profilePic = file ? `${baseImagePath}${file.filename}` : '';
  const exhibitor = new Exhibitor({ ...data, profilePic });
  return await exhibitor.save();
};

const getAllExhibitors = async () => {
  return await Exhibitor.find().lean().exec();
};

const getExhibitorById = async (id) => {
  return await Exhibitor.findById(id).lean().exec();
};

const updateExhibitor = async (id, data, file) => {
  const exhibitor = await Exhibitor.findById(id);
  if (!exhibitor) throw new Error('Exhibitor not found');

 if (file) {
    const storedPath = exhibitor.profilePic;
    if (storedPath) {
        deleteFile(storedPath);
    }

    data.profilePic = `${baseImagePath}${file.filename}`;
}


  return await Exhibitor.findByIdAndUpdate(id, data, { new: true });
};

const deleteExhibitor = async (id) => {
  const exhibitor = await Exhibitor.findById(id);
  if (!exhibitor) throw new Error('Exhibitor not found');

  if (exhibitor.profilePic) {
    deleteFile(exhibitor.profilePic);
  }

  return await Exhibitor.findByIdAndDelete(id);
};

module.exports = {
  createExhibitor,
  getAllExhibitors,
  getExhibitorById,
  updateExhibitor,
  deleteExhibitor,
};
