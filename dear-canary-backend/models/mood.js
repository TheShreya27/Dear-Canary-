import mongoose from "mongoose";

const moodSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  mood: {
    type: String,
    required: true
  },
  note: {
    type: String
  }
}, { timestamps: true });

export default mongoose.model("Mood", moodSchema);