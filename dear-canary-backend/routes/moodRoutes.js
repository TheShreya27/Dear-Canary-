import express from "express";
import Mood from "../models/mood.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Add mood
router.post("/", protect, async (req, res) => {
  const { mood, note } = req.body;

  const newMood = await Mood.create({
    user: req.user,
    mood,
    note
  });

  res.json(newMood);
});

// Get all moods of user
router.get("/", protect, async (req, res) => {
  const moods = await Mood.find({ user: req.user });
  res.json(moods);
});

export default router;