import Answer from "../models/Answer.js";
import Question from "../models/question.js";

export const submitAnswers = async (req, res) => {
  try {
    console.log("Answer submission body:", req.body);

    const { answers } = req.body;
    // answers = [{ questionId, score }]

    let totalScore = 0;
    let epdsScore = 0;

    // Optimized single database query for all question IDs
    const questionIds = answers.map((a) => a.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });
    const questionMap = new Map(questions.map((q) => [q._id.toString(), q]));

    for (let ans of answers) {
      totalScore += ans.score;
      const question = questionMap.get(ans.questionId.toString());
      if (question && question.type === "EPDS") {
        epdsScore += ans.score;
      }
    }

    // Depression Logic — EPDS threshold ≥ 10
    let depression = epdsScore >= 10;

    // Severity Logic — calibrated to EPDS max score of 30
    let severity;
    if (epdsScore <= 8) severity = "Minimal";
    else if (epdsScore <= 12) severity = "Mild";
    else if (epdsScore <= 18) severity = "Moderate";
    else severity = "Severe";

    const result = await Answer.create({
      user: req.user._id || req.user,
      answers,
      totalScore,
      epdsScore,
      severity,
      depression,
    });

    res.json({
      message: "Assessment Completed",
      result,
    });
  } catch (error) {
    console.error("Error in submitAnswers:", error.message);
    res.status(500).json({ message: error.message });
  }
};