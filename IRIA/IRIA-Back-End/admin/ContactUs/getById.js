const {getContactUsById} = require('../../services/contactUsService');

const fetchContactUsById = async (req, res) => {
  try {
    const contact = await getContactUsById(req.params.id);
    if (!contact) return res.status(404).json({ success: false, message: 'Not found' });

    res.status(200).json({ success: true, message:"Retrieved ContactUs form", data: contact });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {fetchContactUsById};
