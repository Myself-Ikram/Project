const { getOverallTopUsers } = require("../../services/quizService");

const fetchOverallTopUsers = async (req, res) => {
  try {
    const data = await getOverallTopUsers();
    res.status(200).json({ success:true, message: "Top 10 overall users fetched successfully", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { fetchOverallTopUsers };
