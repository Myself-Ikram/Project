const {createContactUs} = require('../../services/contactUsService');

const addContactUs = async (req, res) => {
  try {
    const contact = await createContactUs(req.body);
    res.status(201).json({ success: true, message:"Successfully submitted form.", data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {addContactUs};
