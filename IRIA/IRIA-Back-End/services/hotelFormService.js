const HotelForm = require('../models/hotelFormModel.js');

const createHotelForm = async (formData) => {
  return await HotelForm.create(formData);
};

const getAllHotelForms = async () => {
  return await HotelForm.find().select("-__v -createdAt -updatedAt");
};

const getHotelFormById = async (id) => {
  return await HotelForm.findById(id).select("-__v -createdAt -updatedAt");
};

const updateHotelForm = async (id, formData) => {
  return await HotelForm.findByIdAndUpdate(id, formData, { new: true });
};

const deleteHotelForm = async (id) => {
  return await HotelForm.findByIdAndDelete(id);
};

module.exports = {
  createHotelForm,
  getAllHotelForms,
  getHotelFormById,
  updateHotelForm,
  deleteHotelForm
};
