import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import DearCanaryLogo from '../components/DearCanaryLogo';
import MotherBabyArtwork from '../components/MotherBabyArtwork';

const Dashboard = () => {
  const { user } = useAuth();
  const [moods, setMoods] = useState([]);
  const [selectedMood, setSelectedMood] = useState('');
  const [moodNote, setMoodNote] = useState('');
  const [submittingMood, setSubmittingMood] = useState(false);
  const [sentimentInsight, setSentimentInsight] = useState(null);

  // Live NLP Sentiment Analysis on journal note typing
  useEffect(() => {
    if (!moodNote || moodNote.trim().length < 4) {
      setSentimentInsight(null);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await api.post('/ai/sentiment', { text: moodNote });
        setSentimentInsight(res.data);
      } catch (err) {
        console.error('Sentiment preview error', err);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [moodNote]);
  const [pendingTodos, setPendingTodos] = useState([]);

  const moodEmojis = [
    { label: 'Happy', emoji: '😊', color: 'bg-[#fef9c3] hover:bg-[#fef08a] text-[#854d0e] border-yellow-200 hover:border-yellow-300 hover:shadow-yellow-100', activeRing: 'ring-yellow-400' },
    { label: 'Calm', emoji: '😌', color: 'bg-[#dcfce7] hover:bg-[#bbf7d0] text-[#166534] border-green-200 hover:border-green-300 hover:shadow-green-100', activeRing: 'ring-green-400' },
    { label: 'Tired', emoji: '🥱', color: 'bg-[#e0f2fe] hover:bg-[#bae6fd] text-[#075985] border-blue-200 hover:border-blue-300 hover:shadow-blue-100', activeRing: 'ring-blue-400' },
    { label: 'Anxious', emoji: '😰', color: 'bg-[#ffedd5] hover:bg-[#fed7aa] text-[#9a3412] border-orange-200 hover:border-orange-300 hover:shadow-orange-100', activeRing: 'ring-orange-400' },
    { label: 'Sad', emoji: '😢', color: 'bg-[#f3e8ff] hover:bg-[#e9d5ff] text-[#6b21a8] border-purple-200 hover:border-purple-300 hover:shadow-purple-100', activeRing: 'ring-purple-400' },
    { label: 'Overwhelmed', emoji: '🤯', color: 'bg-[#fee2e2] hover:bg-[#fecaca] text-[#991b1b] border-red-200 hover:border-red-300 hover:shadow-red-100', activeRing: 'ring-red-400' },
  ];

  const fetchData = async () => {
    try {
      const [moodRes, todoRes] = await Promise.all([
        api.get('/moods'),
        api.get('/todos?completed=false')
      ]);
      setMoods(moodRes.data.slice(-7).reverse());
      setPendingTodos(todoRes.data.slice(0, 4));
    } catch (err) {
      console.error("Dashboard fetch error", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddMood = async (e) => {
    e.preventDefault();
    if (!selectedMood) return;
    setSubmittingMood(true);
    try {
      await api.post('/moods', { mood: selectedMood, note: moodNote });
      setSelectedMood('');
      setMoodNote('');
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingMood(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-[#fdf0f4] via-[#fdeef3] to-[#fce8ef] border border-pink-200/80 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Subtle decorative floral corner */}
        <div className="absolute top-2 left-2 text-pink-200 text-3xl opacity-40 select-none">🌸</div>
        <div className="absolute bottom-2 right-4 text-pink-200 text-3xl opacity-40 select-none">🌿</div>

        {/* Left Column Text & Actions */}
        <div className="relative z-10 max-w-xl space-y-3 sm:space-y-4">
          <div className="flex items-center space-x-2">
            <DearCanaryLogo
              className="h-12 sm:h-14 w-auto object-contain"
            />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#500724] tracking-tight">
            Welcome, {user?.name || 'Shreya Bajpai'} <span className="text-pink-500 font-normal">💕</span>
          </h1>

          <div>
            <span className="inline-block px-4 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-[#be185d] italic font-serif text-sm sm:text-base font-semibold">
              For the mother behind the motherhood.
            </span>
          </div>

          <p className="text-gray-600 text-sm sm:text-base leading-relaxed pt-1">
            Postpartum recovery is a sacred journey. You are not alone, you are heard, and every small feeling matters. <span className="text-pink-400">♡</span>
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/assessment"
              className="bg-[#d94676] hover:bg-[#c23363] text-white font-bold px-6 py-3 rounded-full shadow-md transition flex items-center gap-2 text-sm"
            >
              <span>📋</span> Take PPD Screening
            </Link>
            <Link
              to="/reports"
              className="bg-white/95 hover:bg-white text-[#831843] border border-pink-200 font-bold px-6 py-3 rounded-full shadow-sm hover:shadow transition flex items-center gap-2 text-sm"
            >
              <span>📊</span> Weekly Health Report
            </Link>
            <Link
              to="/about-ppd"
              className="text-pink-600 hover:text-pink-700 text-xs font-bold underline decoration-pink-300 underline-offset-4 ml-1"
            >
              Learn about PPD 🌸
            </Link>
          </div>
        </div>

        {/* Right Column Artwork - Enlarged to occupy the space */}
        <div className="relative flex-1 flex items-center justify-center lg:justify-end w-full lg:max-w-[520px] xl:max-w-[600px]">
          <MotherBabyArtwork
            className="w-full max-w-[460px] sm:max-w-[500px] lg:max-w-[560px] xl:max-w-[620px] h-auto object-contain drop-shadow-sm"
          />
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Mood Tracker */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-pink-100/90">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-pink-500">💖</span> How are you feeling today?
            </h2>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 mb-4">
              {moodEmojis.map((item) => {
                const isSelected = selectedMood === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedMood(item.label)}
                    className={`group relative p-3 rounded-2xl border flex flex-col items-center justify-center transition-all duration-300 ease-out transform cursor-pointer select-none ${
                      isSelected
                        ? `ring-4 ${item.activeRing} scale-110 shadow-lg -translate-y-1.5 font-black ` + item.color
                        : `hover:scale-105 hover:-translate-y-1 hover:shadow-md ` + item.color
                    }`}
                  >
                    {/* Selected checkmark badge */}
                    {isSelected && (
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-pink-500 text-white rounded-full text-[10px] flex items-center justify-center shadow-md animate-scale-in">
                        ✓
                      </span>
                    )}
                    {/* Animated Emoji with bounce & wiggle on hover/selected */}
                    <span
                      className={`text-2xl sm:text-3xl inline-block transition-transform duration-300 ease-spring ${
                        isSelected
                          ? 'scale-125 animate-bounce'
                          : 'group-hover:scale-125 group-hover:rotate-6'
                      }`}
                    >
                      {item.emoji}
                    </span>
                    <span className={`text-xs mt-1.5 tracking-wide transition-all duration-200 ${
                      isSelected ? 'font-black scale-105 text-pink-900' : 'font-semibold text-gray-700 group-hover:text-black'
                    }`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleAddMood} className="space-y-3">
              <input
                type="text"
                placeholder="Add a gentle note (e.g. slept for 4 hours, baby smiled, feeling a bit weary...)"
                value={moodNote}
                onChange={(e) => setMoodNote(e.target.value)}
                className="w-full px-5 py-3.5 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm text-gray-700 placeholder-gray-400"
              />

              {/* Live NLP Sentiment & CBT Encouragement */}
              {sentimentInsight && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-pink-50 via-purple-50 to-pink-50 border border-pink-200/70 text-xs animate-fade-in flex items-start gap-2.5">
                  <span className="text-base flex-shrink-0">🧠</span>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-pink-700">AI Sentiment: {sentimentInsight.sentiment}</span>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-full border border-pink-200 font-mono text-gray-600">
                        Burnout Index: {sentimentInsight.burnoutIndex}%
                      </span>
                      {sentimentInsight.detectedEmotions?.map((e) => (
                        <span key={e} className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">
                          {e}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-700 text-xs italic leading-relaxed">
                      "{sentimentInsight.cbtAffirmation}"
                    </p>
                  </div>
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!selectedMood || submittingMood}
                  className="px-6 py-2.5 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-bold rounded-2xl shadow-sm transition disabled:opacity-40 text-sm"
                >
                  {submittingMood ? 'Logging...' : 'Log Mood ✨'}
                </button>
              </div>
            </form>

            {/* Recent Reflections */}
            {moods.length > 0 && (
              <div className="mt-6 pt-6 border-t border-pink-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Your Reflections This Week</h3>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {moods.map((m) => (
                    <div
                      key={m._id}
                      className="min-w-[130px] p-3 rounded-2xl bg-pink-50/40 border border-pink-100 flex-shrink-0"
                    >
                      <div className="text-[11px] text-gray-400">
                        {new Date(m.createdAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                      </div>
                      <div className="font-bold text-gray-800 text-sm mt-1">{m.mood}</div>
                      {m.note && <div className="text-xs text-gray-500 truncate mt-1">{m.note}</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Mini To-Do & Quick Help */}
        <div className="space-y-6">
          {/* Card 1: Self-Care Checklist */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-pink-100/90">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span>📝</span> Self-Care Checklist
              </h2>
              <Link to="/todos" className="text-xs font-bold text-pink-600 hover:underline">
                View All
              </Link>
            </div>

            {pendingTodos.length === 0 ? (
              <p className="text-xs text-gray-400 py-3 text-center">
                No pending tasks. Be kind to yourself today! 🌸
              </p>
            ) : (
              <div className="space-y-2 mb-3">
                {pendingTodos.map((todo) => (
                  <div
                    key={todo._id}
                    className="p-3 bg-pink-50/40 rounded-2xl border border-pink-100/60 flex items-center justify-between text-xs font-medium text-gray-700"
                  >
                    <span className="truncate">{todo.title}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 flex-shrink-0 ml-2">
                      {todo.category}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/todos"
              className="block mt-2 text-center py-2.5 bg-pink-50/80 hover:bg-pink-100 text-pink-600 border border-pink-200/80 font-bold rounded-2xl text-xs transition"
            >
              + Add New Self-Care Reminder
            </Link>
          </div>

          {/* Card 2: Immediate Helpline & Support */}
          <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-3xl p-6 border border-rose-200/80 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-rose-800 text-sm flex items-center gap-1.5">
                <span>🆘</span> Immediate Helpline & Support
              </h3>
              <span className="text-rose-400 text-sm">›</span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              If you or someone you know is in crisis or distress, free and confidential support is available 24/7.
            </p>
            <div className="mt-3 text-xs font-bold text-rose-900 bg-white/90 p-3 rounded-2xl border border-rose-200">
              National Maternal Mental Health Hotline: <br />
              <a href="tel:18338526262" className="text-pink-600 text-sm font-extrabold hover:underline">
                1-833-TLC-MAMA (1-833-852-6262)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
