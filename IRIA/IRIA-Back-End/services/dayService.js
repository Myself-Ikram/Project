const Day = require("../models/dayModel");

const createDay = async (data) => {
  const newDay = new Day(data);
  return await newDay.save();
};

const getAllDays = async () => {
  return await Day.find().sort({ date: 1 });
};

const getDayById = async (id) => {
  return await Day.findById(id);
};

const updateDay = async (id, data) => {
  return await Day.findByIdAndUpdate(id, data, { new: true });
};

const deleteDay = async (id) => {
  return await Day.findByIdAndDelete(id);
};

module.exports = {
  createDay,
  getAllDays,
  getDayById,
  updateDay,
  deleteDay
};
