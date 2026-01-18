const {createDay} = require("../../services/dayService");

const addDay = async (req, res) => {
  try {
    const day = await createDay(req.body);
    res.status(201).json({ success: true, message: "Successfully added", data: day });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { addDay };
