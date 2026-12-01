import express from "express";
import { submitAnswers } from "../controllers/answerController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/submit", protect, submitAnswers);

export default router;