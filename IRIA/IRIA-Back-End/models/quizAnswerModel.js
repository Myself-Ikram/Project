const mongoose = require("mongoose");

const quizAnswerSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "User" },
  quizDayId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: "Day" },
  timeTaken: { type: String, required: true },
  totalAnswers: { type: Number, required: true },
  correctAnswers: { type: Number, required: true },
  attemptedAnswers: { type: Number, required: true},
}, { timestamps: true });

const QuizAnswer = mongoose.model("QuizAnswer", quizAnswerSchema);
module.exports = QuizAnswer;
