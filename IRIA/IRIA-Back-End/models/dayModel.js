const mongoose = require("mongoose");

const daySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    date: { type: Date, required: true },
    start_time: { type: String, required: true },
    end_time: { type: String, required: true },
    quiz_duration: { type: Number, required: true },
    total_questions: { type: Number, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Day', daySchema);
