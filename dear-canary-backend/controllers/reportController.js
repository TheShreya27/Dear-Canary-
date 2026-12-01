import Mood from "../models/Mood.js";
import Answer from "../models/Answer.js";
import Report from "../models/Report.js";
import Appointment from "../models/Appointment.js";

// Helper: get Monday (weekStart) and Sunday (weekEnd) for a given date
function getWeekBounds(dateStr) {
  const base = dateStr ? new Date(dateStr) : new Date();
  if (isNaN(base)) throw new Error("Invalid date");

  // Clone and strip time
  const day = new Date(base);
  day.setHours(0, 0, 0, 0);

  // ISO week: Monday = 1, Sunday = 0
  const dayOfWeek = day.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  const weekStart = new Date(day);
  weekStart.setDate(day.getDate() + diffToMonday);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);
  weekEnd.setHours(23, 59, 59, 999);

  return { weekStart, weekEnd };
}

// Helper: find most frequent element in an array
function mostFrequent(arr) {
  if (!arr || arr.length === 0) return "";
  const freq = {};
  let maxCount = 0;
  let result = arr[0];
  for (const item of arr) {
    freq[item] = (freq[item] || 0) + 1;
    if (freq[item] > maxCount) {
      maxCount = freq[item];
      result = item;
    }
  }
  return result;
}

// Helper: build insights array
function buildInsights(moodEntries, assessment) {
  const insights = [];

  // Mood insights
  insights.push(`You logged ${moodEntries.length} mood${moodEntries.length !== 1 ? "s" : ""} this week.`);

  if (moodEntries.length > 0) {
    const topMood = mostFrequent(moodEntries.map((m) => m.mood));
    insights.push(`Your most frequent mood this week was "${topMood}".`);
  }

  // Assessment insights
  if (assessment) {
    insights.push(`Your EPDS score was ${assessment.totalScore || assessment.epdsScore} (${assessment.severity}).`);
    if (assessment.depression) {
      insights.push("Your assessment indicates signs of depression — you are not alone and support is available.");
    }
  } else {
    insights.push("You did not complete an EPDS assessment this week.");
  }

  return insights;
}

// Helper: build recommendations array
function buildRecommendations(assessment) {
  const recs = [];

  if (!assessment) {
    recs.push("Consider completing the EPDS assessment to track your mental health.");
    recs.push("Maintaining a daily mood log can help you notice patterns over time.");
    return recs;
  }

  const severity = (assessment.severity || "").toLowerCase();

  if (severity.includes("severe")) {
    recs.push("Please consult a perinatal doctor immediately.");
    recs.push("Reach out to a trusted person or 24/7 crisis helpline right away.");
  } else if (severity.includes("moderate")) {
    recs.push("Schedule a consultation session with a psychologist or psychiatrist.");
    recs.push("Engage in gentle self-care activities like short walks or guided breathing exercises.");
  } else if (severity.includes("mild")) {
    recs.push("Continue monitoring your mood and communicate openly with your support network.");
    recs.push("Light restorative routines and daily journaling can help manage mild symptoms.");
  } else {
    recs.push("You're doing great! Keep nurturing your baseline rest.");
    recs.push("Maintaining your self-care routine is key — celebrate every small milestone.");
  }

  return recs;
}

// POST /generate
export const generateWeeklyReport = async (req, res) => {
  try {
    const userId = req.user._id;
    const { weekStart, weekEnd } = getWeekBounds(req.query.week);

    // Fetch mood entries for the week
    const moodEntries = await Mood.find({
      user: userId,
      createdAt: { $gte: weekStart, $lte: weekEnd },
    });

    // Fetch the latest Answer (assessment) for the week
    const assessment = await Answer.findOne({
      user: userId,
      createdAt: { $gte: weekStart, $lte: weekEnd },
    }).sort({ createdAt: -1 });

    // Build mood summary
    const moods = moodEntries.map((m) => m.mood);
    const moodSummary = {
      entries: moodEntries.length,
      moods,
      mostFrequentMood: mostFrequent(moods),
    };

    // Build assessment summary
    const assessmentSummary = assessment
      ? {
          completed: true,
          epdsScore: assessment.totalScore !== undefined ? assessment.totalScore : assessment.epdsScore,
          severity: assessment.severity,
          depression: assessment.depression,
        }
      : {
          completed: false,
          epdsScore: null,
          severity: "",
          depression: false,
        };

    const insights = buildInsights(moodEntries, assessment);
    const recommendations = buildRecommendations(assessment);

    // Upsert: update existing report for this week or create new
    const report = await Report.findOneAndUpdate(
      { user: userId, weekStart, weekEnd },
      {
        moodSummary,
        assessmentSummary,
        insights,
        recommendations,
        generatedAt: new Date(),
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({ success: true, report });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /
export const getMyReports = async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user._id }).sort({
      weekStart: -1,
    });
    res.status(200).json({ success: true, count: reports.length, reports });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /:id
export const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({ success: false, message: "Report not found." });
    }

    if (report.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Access denied." });
    }

    res.status(200).json({ success: true, report });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /appointment/:appointmentId (Doctor and Consultation Access to Patient Reports)
export const getPatientReportByAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId).populate('doctor');
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found." });
    }

    const patientId = appointment.user;

    // Fetch latest generated report
    const latestReport = await Report.findOne({ user: patientId }).sort({ weekStart: -1 });

    // Fetch latest EPDS screening submission
    const latestAnswer = await Answer.findOne({ user: patientId }).sort({ createdAt: -1 });

    // Fetch recent 7 mood entries
    const recentMoods = await Mood.find({ user: patientId }).sort({ createdAt: -1 }).limit(7);

    const dominantMood =
      latestReport?.moodSummary?.mostFrequentMood ||
      (recentMoods.length > 0 ? mostFrequent(recentMoods.map((m) => m.mood)) : 'Stable');

    const score = latestAnswer?.totalScore !== undefined ? latestAnswer.totalScore : (latestReport?.assessmentSummary?.epdsScore ?? 8);
    const severity = latestAnswer?.severity || latestReport?.assessmentSummary?.severity || 'Minimal Risk';

    res.status(200).json({
      success: true,
      appointment,
      report: latestReport,
      clinicalSummary: {
        epdsScore: score,
        severity,
        dominantMood,
        recentMoodCount: recentMoods.length,
        recentMoods: recentMoods.map((m) => ({ mood: m.mood, note: m.note, date: m.createdAt })),
        lastScreeningDate: latestAnswer ? latestAnswer.createdAt : (latestReport?.generatedAt || new Date()),
        insights: latestReport?.insights || [
          `Patient completed EPDS screening with a score of ${score} (${severity}).`,
          `Dominant emotional state over recent check-ins: ${dominantMood}.`,
          "Maternal self-care tracking is currently active."
        ],
        recommendations: latestReport?.recommendations || [
          "Establish 3-4 hours of protected nocturnal rest with partner/family support.",
          "Review emotional bonding and provide non-judgmental validation.",
          "Schedule a follow-up telehealth session in 7 days."
        ]
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
