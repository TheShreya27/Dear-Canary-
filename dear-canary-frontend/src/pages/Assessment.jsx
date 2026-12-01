import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import MLRiskPredictor from '../components/MLRiskPredictor';

const Assessment = () => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      // Check in-memory/session cache first for instant load
      const cached = sessionStorage.getItem('epds_questions');
      if (cached) {
        try {
          setQuestions(JSON.parse(cached));
          setLoading(false);
          return;
        } catch {}
      }

      try {
        const res = await api.get('/questions');
        setQuestions(res.data);
        sessionStorage.setItem('epds_questions', JSON.stringify(res.data));
      } catch (err) {
        console.error("Failed to fetch questions", err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleSelectOption = (questionId, score) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: score,
    }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    } else {
      navigate('/');
    }
  };

  const handleSubmit = async () => {
    const formatted = Object.entries(answers).map(([questionId, score]) => ({
      questionId,
      score,
    }));

    setSubmitting(true);
    try {
      const res = await api.post('/answers/submit', { answers: formatted });
      setResult(res.data.result);
    } catch (err) {
      console.error("Submit error", err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (result) {
    const getBadgeColor = (sev) => {
      switch (sev) {
        case 'Severe':
          return 'bg-red-100 text-red-800 border-red-300';
        case 'Moderate':
          return 'bg-orange-100 text-orange-800 border-orange-300';
        case 'Mild':
          return 'bg-yellow-100 text-yellow-800 border-yellow-300';
        default:
          return 'bg-green-100 text-green-800 border-green-300';
      }
    };

    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-pink-100 text-center">
          <span className="text-5xl">📋</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-3">Assessment Results</h2>
          <p className="text-gray-500 text-sm mt-1">Based on the Edinburgh Postnatal Depression Scale (EPDS)</p>

          <div className="my-8 p-6 bg-pink-50/50 rounded-2xl border border-pink-100">
            <div className="text-4xl font-extrabold text-pink-600">{result.epdsScore} / 30</div>
            <div className="text-xs uppercase tracking-wide text-gray-500 mt-1">Calculated EPDS Score</div>

            <div className="mt-4">
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold border ${getBadgeColor(result.severity)}`}>
                Severity: {result.severity}
              </span>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              {result.depression ? (
                <span className="text-rose-700 font-semibold">
                  ⚠️ Your answers suggest elevated symptoms of postpartum distress. Please know that this is very common, treatable, and not your fault. We strongly encourage talking with a healthcare professional.
                </span>
              ) : (
                <span className="text-green-700 font-semibold">
                  🌿 Your symptoms are currently in the lower range. Continue caring for yourself, resting whenever possible, and tracking your weekly mood patterns.
                </span>
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button
              onClick={() => {
                setResult(null);
                setCurrentIdx(0);
                setAnswers({});
              }}
              className="px-6 py-3 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold rounded-2xl transition shadow-sm"
            >
              🔄 Retake Assessment
            </button>
            <Link
              to="/doctors"
              className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl shadow-md transition"
            >
              Consult a Perinatal Specialist 👩‍⚕️
            </Link>
            <Link
              to="/reports"
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl transition"
            >
              View Weekly Report 📊
            </Link>
          </div>

          {/* Machine Learning Explainable AI Risk Predictor */}
          <div className="mt-8 text-left">
            <MLRiskPredictor initialScore={result.score || 8} />
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        <span className="text-4xl">⏳</span>
        <h3 className="text-xl font-bold mt-2 text-gray-800">No Assessment Questions Yet</h3>
        <p className="text-gray-500 text-sm mt-1">Questions are being configured in the database.</p>
      </div>
    );
  }

  const currentQ = questions[currentIdx];
  const progressPercent = Math.round(((currentIdx + 1) / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-pink-100">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
            <span>Question {currentIdx + 1} of {questions.length}</span>
            <span>{progressPercent}% Complete</span>
          </div>
          <div className="w-full h-2.5 bg-pink-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Question Header */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-pink-500">
            {currentQ.category || 'EPDS Assessment'}
          </span>
          <h2 className="text-xl font-bold text-gray-800 mt-1">{currentQ.question}</h2>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {currentQ.options?.map((opt, i) => {
            const isSelected = answers[currentQ._id] === opt.score;
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleSelectOption(currentQ._id, opt.score)}
                className={`w-full text-left p-4 rounded-2xl border transition-all text-sm font-semibold flex items-center justify-between ${
                  isSelected
                    ? 'border-pink-500 bg-pink-50 text-pink-900 shadow-sm'
                    : 'border-pink-100 bg-white hover:bg-pink-50/50 text-gray-700'
                }`}
              >
                <span>{opt.text}</span>
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  isSelected ? 'border-pink-500 bg-pink-500 text-white text-xs' : 'border-gray-300'
                }`}>
                  {isSelected && '✓'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-4 border-t border-pink-100">
          <button
            type="button"
            onClick={handlePrev}
            className="px-5 py-2.5 rounded-2xl text-sm font-bold text-gray-700 bg-pink-50 hover:bg-pink-100 border border-pink-200 transition flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
          >
            ← {currentIdx === 0 ? 'Back to Dashboard' : 'Previous Question'}
          </button>

          {currentIdx === questions.length - 1 ? (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== questions.length || submitting}
              className="px-6 py-2.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-pink-500 to-purple-500 shadow-md hover:opacity-90 transition disabled:opacity-40"
            >
              {submitting ? 'Calculating...' : 'Submit Assessment ✨'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              disabled={answers[currentQ._id] === undefined}
              className="px-6 py-2.5 rounded-2xl text-sm font-bold text-white bg-pink-500 hover:bg-pink-600 transition shadow-md disabled:opacity-40"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assessment;
