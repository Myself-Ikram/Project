const {deleteDay} = require("../../services/dayService");

const removeDay = async (req, res) => {
  try {
    const deleted = await deleteDay(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Day not found" });
    }
    res.status(200).json({ success: true, message: "Day deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {removeDay};