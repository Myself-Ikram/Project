const {getQuizById} = require("../../services/quizService");


const fetchQuizById = async (req, res) => {
  try {
    const quiz = await getQuizById(req.params.id);
    if (!quiz) return res.status(404).json({ success: false, message: "Quiz not found" });
    res.status(200).json({ success: true, message:"Retrieved Quiz", data: quiz });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {fetchQuizById};
