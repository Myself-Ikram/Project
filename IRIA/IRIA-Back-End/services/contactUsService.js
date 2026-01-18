const ContactUs = require('../models/contactUsModel');

const createContactUs = async (data) => {
  return await ContactUs.create(data);
}

const getAllContactUs = async () => {
  return await ContactUs.find();
};

const getContactUsById = async (id) => {
  return await ContactUs.findById(id);
};

const toggleContactUsStatus = async (id) => {
  const contact = await ContactUs.findById(id);
  if (!contact) throw new Error('Contact entry not found');

  contact.status = !contact.status;
  await contact.save();
  return contact;
};

module.exports = {
  createContactUs,
  getAllContactUs,
  getContactUsById,
  toggleContactUsStatus
};
