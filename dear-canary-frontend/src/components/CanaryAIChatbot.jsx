import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const CanaryAIChatbot = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: `Hello ${user?.name || 'mama'} 🌸 I am Canary AI, your 24/7 maternal mental health companion. You can talk to me about anything you are feeling, without judgment. How are you holding up today?`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = async (textToSend) => {
    const text = (textToSend || input).trim();
    if (!text) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await api.post('/ai/chat', {
        message: text,
        history: messages.slice(-6).map((m) => ({ role: m.sender, content: m.text })),
      });

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: res.data.message || 'I hear you and I am holding space for you. You are doing an incredible job.',
        action: res.data.action,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Canary AI Chat Error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: 'I am always right here with you. Take one slow, gentle breath. You are safe, you are loved, and you do not have to carry this all alone.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    '🌸 Tum kaun ho?',
    '💡 Kya kar sakte ho?',
    '🌬️ 4-4-6 Calming Breathing',
    '💔 I feel like a bad mom',
    '🥱 I am utterly exhausted',
    '😭 Rona aa raha hai',
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 bg-gradient-to-r from-[#d94676] via-[#db2777] to-[#ec4899] hover:from-[#c23363] hover:to-[#db2777] text-white px-5 py-3.5 rounded-full shadow-2xl hover:shadow-pink-400/50 transition-all duration-300 transform hover:scale-105 border-2 border-white/80"
          title="Open Canary AI 24/7 Maternal Companion"
        >
          <span className="text-xl animate-bounce">🕊️</span>
          <div className="text-left">
            <span className="block text-xs font-extrabold tracking-wide uppercase">Canary AI</span>
            <span className="block text-[10px] text-pink-100 font-medium opacity-90">24/7 Maternal Companion</span>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse ml-1"></span>
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-pink-200/90 w-[92vw] sm:w-[400px] h-[550px] flex flex-col overflow-hidden animate-fade-in transition-all">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#fdf0f4] via-[#fdeef3] to-[#fce8ef] p-4 border-b border-pink-200/70 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white text-base shadow-sm">
                🕊️
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-[#500724] flex items-center gap-1.5">
                  Canary AI Companion
                  <span className="text-[9px] font-semibold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                    Online 24/7
                  </span>
                </h3>
                <p className="text-[10px] text-gray-500">Maternal psychology & emotional grounding</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-gray-800 flex items-center justify-center text-sm shadow-xs transition"
              title="Close Chat"
            >
              ✕
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs bg-gradient-to-b from-pink-50/20 to-white/60">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed whitespace-pre-line shadow-xs ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-xs'
                      : 'bg-white text-gray-800 border border-pink-100 rounded-bl-xs'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-gray-400 mt-1 px-1">{m.time}</span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-white border border-pink-100 w-fit text-gray-500 text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce [animation-delay:150ms]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce [animation-delay:300ms]"></span>
                <span className="text-[10px] text-pink-600 italic ml-1">Canary AI is typing with care...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-pink-50/50 border-t border-pink-100/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q.replace(/^[^\w]+/, ''))}
                className="whitespace-nowrap px-2.5 py-1 bg-white hover:bg-pink-100/70 border border-pink-200/70 rounded-full text-[10px] font-semibold text-pink-700 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-pink-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Share how you're feeling right now..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-pink-50/40 rounded-full border border-pink-200 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="bg-[#d94676] hover:bg-[#c23363] text-white p-2.5 rounded-full shadow-md transition disabled:opacity-40"
              title="Send Message"
            >
              <span>🕊️</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CanaryAIChatbot;
