import {
  predictPPDRisk,
  analyzeMaternalSentiment,
  generateCanaryAIResponse,
} from '../services/mlPredictorService.js';
import Answer from '../models/Answer.js';
import Mood from '../models/mood.js';

/**
 * POST /api/ai/predict
 * Generates Machine Learning predictive risk model output for the authenticated user
 */
export const getPrediction = async (req, res) => {
  try {
    const {
      epdsScore,
      sleepHours,
      anxietyScore,
      supportLevel,
      previousDepression,
      daysPostpartum,
    } = req.body;

    // If epdsScore not explicitly provided, fetch the user's latest recorded score from DB
    let score = epdsScore;
    if (score === undefined && req.user) {
      const latestAnswer = await Answer.findOne({ user: req.user._id }).sort({ createdAt: -1 });
      if (latestAnswer) {
        score = latestAnswer.totalScore;
      }
    }

    const prediction = predictPPDRisk({
      epdsScore: score !== undefined ? Number(score) : 8,
      sleepHours: sleepHours !== undefined ? Number(sleepHours) : 5.5,
      anxietyScore: anxietyScore !== undefined ? Number(anxietyScore) : 4,
      supportLevel: supportLevel !== undefined ? Number(supportLevel) : 7,
      previousDepression: Boolean(previousDepression),
      daysPostpartum: daysPostpartum !== undefined ? Number(daysPostpartum) : 42,
    });

    res.status(200).json(prediction);
  } catch (error) {
    res.status(500).json({ message: 'Prediction model error', error: error.message });
  }
};

/**
 * POST /api/ai/sentiment
 * Evaluates sentiment, burnout intensity, and generates CBT reframes
 */
export const evaluateSentiment = async (req, res) => {
  try {
    const { text } = req.body;
    const result = analyzeMaternalSentiment(text);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: 'Sentiment analysis error', error: error.message });
  }
};

/**
 * POST /api/ai/chat
 * 24/7 Canary AI companion conversation
 */
export const chatWithCanaryAI = async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    const userProfile = {
      name: req.user?.name || 'Mama',
    };

    const aiResponse = await generateCanaryAIResponse(message, history, userProfile);
    res.status(200).json(aiResponse);
  } catch (error) {
    res.status(500).json({ message: 'AI companion error', error: error.message });
  }
};
