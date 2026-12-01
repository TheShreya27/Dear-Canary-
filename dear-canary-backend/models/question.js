import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: String,
  options: [
    {
      text: String,
      score: Number
    }
  ],
  type: {
    type: String,
    enum: ["EPDS", "CUSTOM"]
  },
  category: String
});

export default mongoose.model("Question", questionSchema);