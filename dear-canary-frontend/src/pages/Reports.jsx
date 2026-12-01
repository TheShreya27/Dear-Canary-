import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [activeReport, setActiveReport] = useState(null);

  const fetchReports = async () => {
    try {
      const res = await api.get('/reports');
      const list = Array.isArray(res.data)
        ? res.data
        : res.data?.reports || [];
      setReports(list);
      if (list.length > 0) {
        setActiveReport(list[0]);
      }
    } catch (err) {
      console.error("Fetch reports error:", err);
      setReports([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    try {
      const res = await api.post('/reports/generate');
      const created = res.data?.report || res.data;
      setActiveReport(created);
      fetchReports();
    } catch (err) {
      console.error("Generate report error:", err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-3xl">📊</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">Weekly Maternal Health Report</h1>
          <p className="text-gray-500 text-sm mt-1">
            Aggregated summaries of your moods, EPDS scores, clinical observations, and customized care insights.
          </p>
        </div>
        <button
          onClick={handleGenerate}
          disabled={generating}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 text-white font-bold rounded-2xl shadow-md transition text-sm disabled:opacity-50"
        >
          {generating ? 'Compiling Report...' : '✨ Generate This Week’s Report'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Past Reports List */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider px-2">Generated Reports</h2>
          {loading ? (
            <div className="text-gray-400 text-xs p-4">Loading reports...</div>
          ) : reports.length === 0 ? (
            <div className="bg-white rounded-3xl p-6 text-center border border-pink-100 text-xs text-gray-500">
              No reports generated yet. Click "Generate This Week’s Report" to create your first report!
            </div>
          ) : (
            reports.map((r) => {
              const start = new Date(r.weekStart).toLocaleDateString();
              const end = new Date(r.weekEnd).toLocaleDateString();
              const isSelected = activeReport?._id === r._id;
              return (
                <button
                  key={r._id}
                  onClick={() => setActiveReport(r)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-pink-100/70 border-pink-400 shadow-sm'
                      : 'bg-white border-pink-100 hover:bg-pink-50/50'
                  }`}
                >
                  <div className="text-xs font-bold text-gray-800">
                    Week: {start} – {end}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-1 flex justify-between">
                    <span>Moods logged: {r.moodSummary?.entries || 0}</span>
                    <span className="font-semibold text-pink-600">
                      EPDS: {r.assessmentSummary?.completed ? r.assessmentSummary.epdsScore : 'N/A'}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Report Details Viewer */}
        <div className="lg:col-span-2">
          {!activeReport ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-pink-100 text-gray-400">
              <span className="text-5xl">📄</span>
              <p className="mt-2 text-sm font-semibold">Select or generate a report to view details.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 space-y-6">
              <div className="border-b border-pink-100 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                  Report Summary
                </span>
                <h3 className="text-2xl font-extrabold text-gray-800 mt-2">
                  Week of {new Date(activeReport.weekStart).toLocaleDateString()} to {new Date(activeReport.weekEnd).toLocaleDateString()}
                </h3>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 text-center">
                  <div className="text-2xl font-black text-pink-600">{activeReport.moodSummary?.entries || 0}</div>
                  <div className="text-xs font-bold text-gray-500 mt-1 uppercase">Moods Logged</div>
                </div>

                <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 text-center">
                  <div className="text-2xl font-black text-purple-600">{activeReport.moodSummary?.mostFrequentMood || 'None'}</div>
                  <div className="text-xs font-bold text-gray-500 mt-1 uppercase">Dominant Mood</div>
                </div>

                <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100 text-center">
                  <div className="text-2xl font-black text-rose-600">
                    {activeReport.assessmentSummary?.completed ? activeReport.assessmentSummary.epdsScore : 'N/A'}
                  </div>
                  <div className="text-xs font-bold text-gray-500 mt-1 uppercase">EPDS Score</div>
                </div>
              </div>

              {/* Mood list */}
              {activeReport.moodSummary?.moods?.length > 0 && (
                <div className="p-4 bg-gray-50/60 rounded-2xl border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Moods recorded this cycle:</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeReport.moodSummary.moods.map((m, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white text-xs font-semibold rounded-full border border-gray-200">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Insights */}
              <div>
                <h4 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                  <span>💡</span> Clinical & Well-being Insights
                </h4>
                <ul className="space-y-2">
                  {activeReport.insights?.map((insight, idx) => (
                    <li key={idx} className="p-3 bg-pink-50/30 rounded-xl text-xs sm:text-sm text-gray-700 border border-pink-100/50">
                      • {insight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-sm font-bold text-gray-800 mb-2 flex items-center gap-1.5">
                  <span>🌱</span> Recommended Next Steps
                </h4>
                <ul className="space-y-2">
                  {activeReport.recommendations?.map((rec, idx) => (
                    <li key={idx} className="p-3 bg-purple-50/40 rounded-xl text-xs sm:text-sm text-purple-900 border border-purple-100/50 font-medium">
                      ✓ {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
