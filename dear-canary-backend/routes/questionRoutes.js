import express from "express";
import Question from "../models/question.js";

const router = express.Router();

// GET all questions
router.get("/", async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
});

export default router;