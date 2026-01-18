const hotelFormService = require("../../services/hotelFormService.js");

const createForm = async (req, res) => {
  try {
    const form = await hotelFormService.createHotelForm(req.body);
    res
      .status(201)
      .json({ message: "Hotel form submitted successfully", data: form });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getForms = async (req, res) => {
  try {
    const forms = await hotelFormService.getAllHotelForms();
    res.json({ success: true, message: "Fetched all Forms", data: forms });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getForm = async (req, res) => {
  try {
    const form = await hotelFormService.getHotelFormById(req.params.id);
    if (!form) return res.status(404).json({ message: "Form not found" });
    res.json({ success: true, message: "Form found", data: form });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateForm = async (req, res) => {
  try {
    const updatedForm = await hotelFormService.updateHotelForm(
      req.params.id,
      req.body
    );
    if (!updatedForm)
      return res.status(404).json({ message: "Form not found" });
    res.json({ message: "Form updated successfully", data: updatedForm });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteForm = async (req, res) => {
  try {
    const deleted = await hotelFormService.deleteHotelForm(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Form not found" });
    res.json({ message: "Form deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createForm,
  getForms,
  getForm,
  updateForm,
  deleteForm,
};
