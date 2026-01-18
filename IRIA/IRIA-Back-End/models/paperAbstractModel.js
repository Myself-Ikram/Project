const mongoose = require("mongoose");

const paperAbstractSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  readyToPoster: { type: Boolean, default: false },
  readyToCompPaper: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ["Pending", "Presentation", "Poster", "Rejected"],
    default: "Pending",
  },
  createdAt: { type: Date, default: Date.now },
  assignStatus: {
    type: String,
    enum: ["Pending", "Assigned"],
    default: "Pending",
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "GroupName",
  },
  judges: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Judge",
    },
  ],
  marks: [
    {
      judgeId: { type: mongoose.Schema.Types.ObjectId, ref: "Judge" },
      score: { type: Number, min: 0, max: 50 },
      comment: { type: String },
    },
  ],
  isTemporarilySelectedTop6: { type: Boolean, default: false },
  isTemporarilySelectedTop25: { type: Boolean, default: false },
  isTop6: { type: Boolean, default: false },
  isTop25: { type: Boolean, default: false },
  startTime: { type: String },
  hallNo: { type: String },
  day: { type: String },
});

paperAbstractSchema.index({ status: 1 });
paperAbstractSchema.index({ category: 1 });
paperAbstractSchema.index({ userId: 1 });

const PaperAbstract = mongoose.model("PaperAbstract", paperAbstractSchema);

module.exports = PaperAbstract;
