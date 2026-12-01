import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  getPrediction,
  evaluateSentiment,
  chatWithCanaryAI,
} from '../controllers/aiController.js';

const router = express.Router();

// Machine Learning Risk Prediction
router.post('/predict', protect, getPrediction);

// NLP Sentiment & Burnout Analysis
router.post('/sentiment', evaluateSentiment);

// 24/7 Canary AI Conversational Companion
router.post('/chat', protect, chatWithCanaryAI);

export default router;
