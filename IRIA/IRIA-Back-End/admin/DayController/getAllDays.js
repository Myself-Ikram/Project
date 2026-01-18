const {getAllDays} = require("../../services/dayService");

const fetchAllDays = async (req, res) => {
  try {
    const days = await getAllDays();
    res.status(200).json({ success: true, message: "retrieved all days", data: days });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {fetchAllDays};