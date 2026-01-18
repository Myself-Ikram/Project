const { updateQuiz, getQuizById } = require("../../services/quizService");
const { deleteFile } = require("../../utils/imageUpload");

const editQuiz = async (req, res) => {
  try {
    const quiz = await getQuizById(req.params.id);
    if (!quiz) return res.status(404).json({ success: false, message: "Quiz not found" });

    if (req.file && quiz.image) deleteFile(quiz.image);

    const updatedData = {
      question: req.body.question,
      options: JSON.parse(req.body.options),
      status: req.body.status,
      dayId: req.body.dayId || quiz.dayId,
      image: req.file ? `uploads/questionImages/${req.file.filename}` : quiz.image
    };

    const updated = await updateQuiz(req.params.id, updatedData);
    res.status(200).json({ success: true, message: "Updated Quiz", data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { editQuiz };
