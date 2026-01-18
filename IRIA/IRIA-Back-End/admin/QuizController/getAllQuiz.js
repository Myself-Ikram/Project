const {getAllQuizzes} = require("../../services/quizService");

const fetchAllQuizzes = async (req, res) => {
  try {
    const quizzes = await getAllQuizzes();
    res.status(200).json({ success: true, message:"Retrieved All Quiz's", data: quizzes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {fetchAllQuizzes};