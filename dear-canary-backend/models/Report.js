import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    weekStart: {
      type: Date,
      required: true,
    },
    weekEnd: {
      type: Date,
      required: true,
    },
    moodSummary: {
      entries: { type: Number, default: 0 },
      moods: { type: [String], default: [] },
      mostFrequentMood: { type: String, default: "" },
    },
    assessmentSummary: {
      completed: { type: Boolean, default: false },
      epdsScore: { type: Number, default: null },
      severity: { type: String, default: "" },
      depression: { type: Boolean, default: false },
    },
    insights: {
      type: [String],
      default: [],
    },
    recommendations: {
      type: [String],
      default: [],
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);

export default Report;
