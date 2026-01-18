const Abstract = require('../models/abstractModel');
const path = require('path');
const { deleteFile } = require('../utils/imageUpload');

const baseImagePath = 'uploads/abstractDocument/';

const createAbstract = async (data, file) => {
  const document = file ? `${baseImagePath}${file.filename}` : '';
  const abstract = new Abstract({ ...data, document });
  return await abstract.save();
};

const getAllAbstracts = async () => {
  return await Abstract.find().lean().exec();
};

const getAbstractById = async (id) => {
  return await Abstract.findById(id).lean().exec();
};

const updateAbstract = async (id, data, file) => {
  const abstract = await Abstract.findById(id);
  if (!abstract) throw new Error('Abstract not found');

 if (file) {
    const storedPath = abstract.document;
    if (storedPath) {
        deleteFile(storedPath);
    }

    data.document = `${baseImagePath}${file.filename}`;
}


  return await Abstract.findByIdAndUpdate(id, data, { new: true });
};

const deleteAbstract = async (id) => {
  const abstract = await Abstract.findById(id);
  if (!abstract) throw new Error('Abstract not found');

  if (abstract.document) {
    deleteFile(abstract.document);
  }

  return await Abstract.findByIdAndDelete(id);
};

module.exports = {
  createAbstract,
  getAllAbstracts,
  getAbstractById,
  updateAbstract,
  deleteAbstract,
};
