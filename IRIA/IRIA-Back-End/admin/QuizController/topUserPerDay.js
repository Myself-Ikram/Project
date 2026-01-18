const { getTopUsersPerDay } = require("../../services/quizService");

const fetchTopUsersPerDay = async (req, res) => {
  try {
    const data = await getTopUsersPerDay();
    res.status(200).json({success:true, message: "Top users per day fetched successfully", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { fetchTopUsersPerDay };
