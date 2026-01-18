const OrganizationCom = require('../models/organizationComModel');
const path = require('path');
const { deleteFile } = require('../utils/imageUpload');

const baseImagePath = 'uploads/organizationComPic/';

const createOrganizationCom = async (data, file) => {
  const profilePic = file ? `${baseImagePath}${file.filename}` : '';
  const organizationCom = new OrganizationCom({ ...data, profilePic });
  return await organizationCom.save();
};

const getAllOrganizationComs = async () => {
  return await OrganizationCom.find().lean().exec();
};

const getOrganizationComById = async (id) => {
  return await OrganizationCom.findById(id).lean().exec();
};

const updateOrganizationCom = async (id, data, file) => {
  const organizationCom = await OrganizationCom.findById(id);
  if (!organizationCom) throw new Error('OrganizationCom not found');

 if (file) {
    const storedPath = organizationCom.profilePic;
    if (storedPath) {
        deleteFile(storedPath);
    }

    data.profilePic = `${baseImagePath}${file.filename}`;
}
  return await OrganizationCom.findByIdAndUpdate(id, data, { new: true });
};

const deleteOrganizationCom = async (id) => {
  const organizationCom = await OrganizationCom.findById(id);
  if (!organizationCom) throw new Error('OrganizationCom not found');

  if (organizationCom.profilePic) {
    deleteFile(organizationCom.profilePic);
  }

  return await OrganizationCom.findByIdAndDelete(id);
};

module.exports = {
  createOrganizationCom,
  getAllOrganizationComs,
  getOrganizationComById,
  updateOrganizationCom,
  deleteOrganizationCom,
};
