const {toggleContactUsStatus} = require('../../services/contactUsService');

const softDeleteContactUsStatus = async (req, res) => {
  try {
    const contact = await toggleContactUsStatus(req.params.id);
    res.status(200).json({ success: true, message: 'Status updated', data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {softDeleteContactUsStatus};
