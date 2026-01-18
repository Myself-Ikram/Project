const { createQuiz } = require("../../services/quizService");

const addQuiz = async (req, res) => {
  try {
    const { question, options, status, dayId } = req.body;
    const image = req.file ? `uploads/questionImages/${req.file.filename}` : undefined;

    if (!dayId) {
      return res.status(400).json({ success: false, message: "dayId is required" });
    }

    const quiz = await createQuiz({
      question,
      options: JSON.parse(options),
      status,
      dayId,
      image
    });

    res.status(201).json({ success: true, message: "Successfully created!", data: quiz });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { addQuiz };
