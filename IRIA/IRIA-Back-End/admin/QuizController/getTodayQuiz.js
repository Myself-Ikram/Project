const { fetchTodayQuizzes } = require("../../services/quizService");

const getTodayQuizByDayId = async (req, res) => {
  try {
    const { dayId } = req.params;

    if (!dayId) {
      return res.status(400).json({ success: false, message: "dayId is required" });
    }

    const quizzes = await fetchTodayQuizzes(dayId);

    if (quizzes === null) {
      return res.status(400).json({ success: false, message: "Invalid or outdated dayId" });
    }

    if (quizzes.length === 0) {
      return res.status(200).json({ success: false, message: "No questions found for today" });
    }

    res.status(200).json({
      success: true,
      data: quizzes,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getTodayQuizByDayId };
