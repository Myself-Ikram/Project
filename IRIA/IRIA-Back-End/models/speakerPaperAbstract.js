const mongoose = require("mongoose");

const speakerPaperAbstractSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  status: String,
  createdAt: { type: Date, default: Date.now },
  startTime: String,
  endTime: String,
  hallNo: String,
  day: String,
  selected: { type: Boolean, default: false },
});

speakerPaperAbstractSchema.index({ category: 1 });
speakerPaperAbstractSchema.index({ userId: 1 });

const SpeakerPaperAbstract = mongoose.model(
  "SpeakerPaperAbstract",
  speakerPaperAbstractSchema
);

module.exports = SpeakerPaperAbstract;
