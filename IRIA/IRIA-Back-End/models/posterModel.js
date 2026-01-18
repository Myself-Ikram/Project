const mongoose = require("mongoose");

const posterAbstractSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SubCategory",
  },
  subCategoryAccepted: { type: Boolean, default: false },
  subCategoryType: {
    type: String,
    enum: ["E-Poster", "Printed Poster", "Null"],
    default: "Null",
  },
  prizeselected: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ["Pending", "Poster", "Rejected"],
    default: "Pending",
  },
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
  createdAt: { type: Date, default: Date.now },
  hallNo: { type: String },
  posterStatusType: { type: String },
  screen_board_Number: { type: String },
  oralPresentation: { type: Boolean, default: false },
  printedPosterDisplay: { type: Boolean, default: false },
});

posterAbstractSchema.index({ status: 1 });
posterAbstractSchema.index({ category: 1 });
posterAbstractSchema.index({ subCategory: 1 });
posterAbstractSchema.index({ userId: 1 });

const Poster = mongoose.model("Poster", posterAbstractSchema);

module.exports = Poster;
