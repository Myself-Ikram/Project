const mongoose = require("mongoose");

const optionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  correct: { type: Boolean, required: true }
});

const quizSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    options: [optionSchema],
    image: { type: String },
    dayId: { type: mongoose.Schema.Types.ObjectId, ref: "Day", required: true },
    status: { type: String, enum: ["active", "inactive"], default: "active" }
  },
  { timestamps: true }
);

const Quiz = mongoose.model("Quiz", quizSchema);
module.exports = Quiz;
