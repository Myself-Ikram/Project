const {getDayById} = require("../../services/dayService");

const fetchDayById = async (req, res) => {
  try {
    const day = await getDayById(req.params.id);
    if (!day) {
      return res.status(404).json({ success: false, message: "Day not found" });
    }
    res.status(200).json({ success: true, message: "retrieved all days", data: day });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {fetchDayById};