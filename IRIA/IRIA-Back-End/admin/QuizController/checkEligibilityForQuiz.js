const { checkQuizSubmission } = require("../../services/quizService");

const checkEligibilityForQuiz = async (req, res) => {
  try {
    const { userId, quizDayId } = req.body;

    if (!userId || !quizDayId) {
      return res.status(400).json({ success: false, message: "userId and quizDayId are required" });
    }

    const alreadySubmitted = await checkQuizSubmission(userId, quizDayId);

    if (alreadySubmitted) {
      return res.status(200).json({ success: false, message: "You have already submitted your quiz for this day." });
    }

    return res.status(200).json({ success: true, message: "You are eligible to take the quiz." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { checkEligibilityForQuiz };
