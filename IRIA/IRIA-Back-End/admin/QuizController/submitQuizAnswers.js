const { submitQuizAnswers } = require("../../services/quizService");

const saveQuizAnswers = async (req, res) => {
  try {
    const { userId, quizDayId, timeTaken, totalAnswers, correctAnswers, attemptedAnswers } = req.body;

    if (!userId || !quizDayId || !timeTaken || totalAnswers == null || correctAnswers == null) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await submitQuizAnswers({ userId, quizDayId, timeTaken, totalAnswers, correctAnswers, attemptedAnswers });
    res.status(200).json({ message: "Quiz answers submitted successfully", result });

  } catch (err) {
    if (err.message.includes("Quiz already submitted")) {
      return res.status(409).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = { saveQuizAnswers };
