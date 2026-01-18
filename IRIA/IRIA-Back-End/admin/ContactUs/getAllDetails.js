const {getAllContactUs} = require('../../services/contactUsService');

const fetchAllContactUs = async (req, res) => {
  try {
    const contacts = await getAllContactUs();
    res.status(200).json({ success: true, message:"Retrieved All ContactUs forms", data: contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {fetchAllContactUs};
