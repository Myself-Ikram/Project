const {updateDay} = require("../../services/dayService");

const edtiDay = async (req, res) => {
  try {
    const updated = await updateDay(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, message: "Day not found" });
    }
    res.status(200).json({ success: true, message: "updated successfully", data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {edtiDay};