import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Question"
        },
        score: Number
      }
    ],
    totalScore: Number,
    epdsScore: Number,
    severity: String,
    depression: Boolean
  },
  { timestamps: true }
);

export default mongoose.model("Answer", answerSchema);