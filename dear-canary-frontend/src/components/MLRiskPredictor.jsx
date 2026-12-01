import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const MLRiskPredictor = ({ initialScore = 8 }) => {
  const [epdsScore, setEpdsScore] = useState(initialScore);
  const [sleepHours, setSleepHours] = useState(5.5);
  const [anxietyScore, setAnxietyScore] = useState(4);
  const [supportLevel, setSupportLevel] = useState(7);
  const [previousDepression, setPreviousDepression] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const runPrediction = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/predict', {
        epdsScore,
        sleepHours,
        anxietyScore,
        supportLevel,
        previousDepression,
        daysPostpartum: 42,
      });
      setPrediction(res.data);
    } catch (err) {
      console.error('ML Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runPrediction();
  }, [epdsScore, sleepHours, anxietyScore, supportLevel, previousDepression]);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-pink-100 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-pink-100 pb-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold mb-1">
            <span>🧠</span> Machine Learning Clinical Risk Engine
          </div>
          <h3 className="text-xl font-extrabold text-gray-800">
            PPD Probability & Explainable AI (XAI) Model
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Multi-variable logistic regression & predictive risk factors based on EPDS research.
          </p>
        </div>
        {prediction && (
          <div className="text-right flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-pink-50 border border-pink-200 text-center min-w-[110px]">
              <span className="block text-2xl font-black text-[#500724]">
                {prediction.probabilityPercent}%
              </span>
              <span
                className="text-[10px] font-bold uppercase tracking-wider block"
                style={{ color: prediction.riskColor }}
              >
                {prediction.riskLevel}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid: Feature Contributions & Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Interactive Feature Sliders */}
        <div className="space-y-4 bg-pink-50/30 p-5 rounded-2xl border border-pink-100/60">
          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <span>⚙️</span> Interactive Risk Variable Simulator
          </h4>

          {/* Sleep Hours Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
              <span>😴 Average Sleep per Night:</span>
              <span className="text-pink-600 font-bold">{sleepHours} Hours</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(Number(e.target.value))}
              className="w-full accent-pink-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>2h (Severe sleep deprivation)</span>
              <span>10h (Restorative)</span>
            </div>
          </div>

          {/* Anxiety Score Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
              <span>⚡ Perinatal Anxiety / Worry:</span>
              <span className="text-pink-600 font-bold">{anxietyScore} / 10</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="1"
              value={anxietyScore}
              onChange={(e) => setAnxietyScore(Number(e.target.value))}
              className="w-full accent-pink-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>0 (Calm)</span>
              <span>10 (Severe Panic)</span>
            </div>
          </div>

          {/* Social / Partner Support */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-gray-700 mb-1">
              <span>🤝 Social / Partner Support:</span>
              <span className="text-pink-600 font-bold">{supportLevel} / 10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={supportLevel}
              onChange={(e) => setSupportLevel(Number(e.target.value))}
              className="w-full accent-pink-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>1 (Isolated)</span>
              <span>10 (Strong Care Team)</span>
            </div>
          </div>

          {/* Previous Clinical History Checkbox */}
          <div className="pt-2 flex items-center justify-between border-t border-pink-200/50">
            <span className="text-xs font-semibold text-gray-700">Pre-existing Depression/Anxiety History:</span>
            <button
              type="button"
              onClick={() => setPreviousDepression(!previousDepression)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                previousDepression ? 'bg-pink-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              {previousDepression ? 'Yes (+Weight)' : 'No'}
            </button>
          </div>
        </div>

        {/* Right Column: Explainable AI Breakdown & Recommendations */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <span>📊</span> Feature Contribution & Weight Impact
          </h4>

          {prediction && (
            <div className="space-y-3">
              {prediction.featureContributions?.map((item) => (
                <div key={item.feature} className="text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-700">{item.feature}</span>
                    <span className="text-gray-500 text-[11px] font-mono">
                      {item.raw} • <strong className="text-pink-600">{item.contribution}%</strong> impact
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.max(8, item.contribution))}%` }}
                    ></div>
                  </div>
                </div>
              ))}

              {/* Clinical AI Guidance Box */}
              <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 text-xs">
                <span className="font-bold text-[#500724] block mb-1">🩺 Clinical Predictive Insight:</span>
                <p className="text-gray-700 leading-relaxed">{prediction.clinicalAdvice}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MLRiskPredictor;
