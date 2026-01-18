const {deleteQuiz, getQuizById} = require("../../services/quizService");
const { deleteFile } = require("../../utils/imageUpload");

const removeQuiz = async (req, res) => {
  try {
    const quiz = await getQuizById(req.params.id);
    if (!quiz) return res.status(404).json({ success: false, message: "Quiz not found" });

    if (quiz.image) deleteFile(quiz.image);

    await deleteQuiz(req.params.id);
    res.status(200).json({ success: true, message: "Quiz deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {removeQuiz};

