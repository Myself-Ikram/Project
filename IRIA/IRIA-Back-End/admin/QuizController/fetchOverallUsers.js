const { getoverallUsers } = require("../../services/quizService");

const fetchOverallUsers = async (req, res) => {
  try {
    const data = await getoverallUsers();
    res.status(200).json({ success:true, message: "Overall users fetched successfully", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { fetchOverallUsers };
