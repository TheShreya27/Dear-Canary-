import React, { useState, useEffect, useRef } from 'react';
import api from '../api/axios';

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [isDoctorTyping, setIsDoctorTyping] = useState(false);

  // Video Consultation Call State
  const [activeCallAppt, setActiveCallAppt] = useState(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [inCallChatOpen, setInCallChatOpen] = useState(false);

  // Doctor Clinical Report Modal State
  const [reportModalData, setReportModalData] = useState(null);
  const [loadingReport, setLoadingReport] = useState(false);

  // Digital E-Prescription Modal State
  const [prescriptionModalData, setPrescriptionModalData] = useState(null);
  const [loadingPrescription, setLoadingPrescription] = useState(false);

  // Live clock to unlock video call & doctor availability automatically at slot time
  const [now, setNow] = useState(() => new Date());
  const [chatError, setChatError] = useState('');

  useEffect(() => {
    const ticker = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(ticker);
  }, []);

  const getSlotWindow = (appt, current = now) => {
    if (!appt) return { phase: 'ended', isLive: false, label: 'Unavailable' };
    if (appt.status === 'cancelled') return { phase: 'ended', isLive: false, label: 'Cancelled' };
    if (appt.status === 'completed') return { phase: 'ended', isLive: false, label: 'Completed' };

    let slotStart = appt.slotStart ? new Date(appt.slotStart) : null;
    let slotEnd = appt.slotEnd ? new Date(appt.slotEnd) : null;

    if (!slotStart || isNaN(slotStart)) {
      const d = new Date(appt.date);
      const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((appt.timeSlot || '').trim());
      if (match && !isNaN(d)) {
        let hours = parseInt(match[1], 10);
        const minutes = parseInt(match[2], 10);
        const period = match[3].toUpperCase();
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        slotStart = new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), hours, minutes, 0, 0);
        slotEnd = new Date(slotStart.getTime() + 45 * 60 * 1000);
      }
    }

    if (!slotStart || !slotEnd || isNaN(slotStart)) {
      return { phase: 'live', isLive: true, label: 'Live' };
    }

    const joinOpen = new Date(slotStart.getTime() - 5 * 60 * 1000);
    if (current < joinOpen) {
      const diffMs = joinOpen.getTime() - current.getTime();
      const totalMins = Math.ceil(diffMs / 60000);
      const days = Math.floor(totalMins / (60 * 24));
      const hours = Math.floor((totalMins % (60 * 24)) / 60);
      const mins = totalMins % 60;
      const countdown =
        days > 0
          ? `in ${days}d ${hours}h`
          : hours > 0
          ? `in ${hours}h ${mins}m`
          : `in ${mins}m`;
      return { phase: 'upcoming', isLive: false, countdown, slotStart, slotEnd };
    }

    if (current <= slotEnd) {
      return { phase: 'live', isLive: true, slotStart, slotEnd };
    }

    return { phase: 'ended', isLive: false, label: 'Slot Ended', slotStart, slotEnd };
  };

  const localVideoRef = useRef(null);
  const streamRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/doctors/appointments/mine');
      setAppointments(res.data);
    } catch (err) {
      console.error('Fetch appointments error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Poll messages every 3.5 seconds when an appointment chat is open
  useEffect(() => {
    if (!selectedAppt) return;

    const pollMessages = async () => {
      try {
        const res = await api.get(`/doctors/appointments/${selectedAppt._id}/messages`);
        setMessages(res.data);
      } catch (err) {
        console.error('Poll messages error:', err);
      }
    };

    pollMessages();
    const interval = setInterval(pollMessages, 3500);
    return () => clearInterval(interval);
  }, [selectedAppt]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isDoctorTyping]);

  // Video Call duration timer
  useEffect(() => {
    let timer;
    if (activeCallAppt) {
      timer = setInterval(() => {
        setCallDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(timer);
  }, [activeCallAppt]);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    try {
      await api.patch(`/doctors/appointments/${id}/cancel`);
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplete = async (id) => {
    try {
      await api.patch(`/doctors/appointments/${id}/complete`);
      fetchAppointments();
    } catch (err) {
      console.error('Error completing appointment:', err);
    }
  };

  const openChat = async (appt) => {
    setSelectedAppt(appt);
    setChatError('');
    try {
      const res = await api.get(`/doctors/appointments/${appt._id}/messages`);
      setMessages(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMsg.trim() || !selectedAppt) return;
    if (!getSlotWindow(selectedAppt, new Date()).isLive) {
      setChatError(`${selectedAppt.doctor?.name || 'Doctor'} is only available during your booked slot (${selectedAppt.timeSlot}).`);
      return;
    }

    setChatError('');
    const messageText = newMsg.trim();
    setNewMsg('');
    setSendingMsg(true);

    // Optimistically show user's message
    const tempUserMsg = {
      _id: 'temp-' + Date.now(),
      content: messageText,
      sender: selectedAppt.user,
      senderName: 'You',
      isDoctor: false,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    setIsDoctorTyping(true);

    try {
      const res = await api.post(`/doctors/appointments/${selectedAppt._id}/message`, {
        content: messageText,
      });

      // After a short realistic typing delay, show doctor's response
      setTimeout(() => {
        setIsDoctorTyping(false);
        if (res.data?.doctorReply) {
          const doctorMsg = {
            ...res.data.doctorReply,
            senderName: selectedAppt.doctor?.name || 'Doctor',
            isDoctor: true,
          };
          setMessages((prev) => [...prev.filter((m) => m._id !== tempUserMsg._id), res.data.userMessage, doctorMsg]);
        } else {
          // Re-fetch clean list
          api.get(`/doctors/appointments/${selectedAppt._id}/messages`).then((r) => setMessages(r.data));
        }
      }, 1200);
    } catch (err) {
      console.error('Send message error:', err);
      setIsDoctorTyping(false);
      setMessages((prev) => prev.filter((m) => m._id !== tempUserMsg._id));
      if (err.response?.data?.message) {
        setChatError(err.response.data.message);
      }
    } finally {
      setSendingMsg(false);
    }
  };

  // --- VIDEO CALL HANDLERS ---
  const startVideoCall = async (appt) => {
    const slot = getSlotWindow(appt, new Date());
    if (!slot.isLive) {
      alert(
        slot.phase === 'upcoming'
          ? `Video consultation with ${appt.doctor?.name || 'your doctor'} will open 5 minutes before your booked slot (${appt.timeSlot}, ${slot.countdown}).`
          : `This consultation slot (${appt.timeSlot}) has ended.`
      );
      return;
    }

    setActiveCallAppt(appt);
    setSelectedAppt(appt);
    setCameraError(false);
    setIsMuted(false);
    setIsVideoOff(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera/mic access unavailable or denied:', err);
      setCameraError(true);
    }
  };

  const endVideoCall = async () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    const finishedAppt = activeCallAppt;
    setActiveCallAppt(null);
    setCallDuration(0);

    // Automatically mark appointment as completed in database after ending the video consultation
    if (finishedAppt && finishedAppt.status !== 'completed') {
      try {
        await api.patch(`/doctors/appointments/${finishedAppt._id}/complete`);
        fetchAppointments();
      } catch (err) {
        console.error('Error auto-completing appointment:', err);
      }
    }
  };

  const toggleMute = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
    }
    setIsMuted((prev) => !prev);
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
    }
    setIsVideoOff((prev) => !prev);
  };

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const viewDoctorReport = async (appt) => {
    setLoadingReport(true);
    try {
      const res = await api.get(`/reports/appointment/${appt._id}`);
      setReportModalData(res.data);
    } catch (err) {
      console.error('Fetch clinical report error:', err);
    } finally {
      setLoadingReport(false);
    }
  };

  const viewPrescription = async (appt) => {
    setLoadingPrescription(true);
    try {
      const res = await api.get(`/doctors/appointments/${appt._id}/prescription`);
      setPrescriptionModalData(res.data.prescription);
    } catch (err) {
      console.error('Fetch prescription error:', err);
    } finally {
      setLoadingPrescription(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-3xl">📅</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">My Medical Consultations</h1>
          <p className="text-gray-500 text-sm mt-1">
            Review upcoming sessions, join telehealth video calls, or chat live with your specialist.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Appointments List */}
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
            <div className="text-center py-12 text-gray-400">Loading appointments...</div>
          ) : appointments.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-pink-100">
              <span className="text-4xl">🩺</span>
              <p className="mt-2 text-gray-500 font-semibold">You have no booked appointments yet.</p>
            </div>
          ) : (
            appointments.map((appt) => {
              const slotWindow = getSlotWindow(appt);
              return (
              <div
                key={appt._id}
                className="bg-white rounded-3xl p-6 shadow-md border border-pink-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-lg transition-shadow"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-gray-800">
                      {appt.doctor?.name || 'Doctor'}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                        appt.status === 'completed'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : appt.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : appt.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {appt.status === 'completed' ? '✅ Completed' : appt.status}
                    </span>
                    {slotWindow.isLive && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-700 border border-green-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
                        Live Slot
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {appt.doctor?.specialization} • {appt.doctor?.hospital}
                  </div>
                  <div className="text-xs font-semibold text-pink-600 mt-2 flex items-center gap-1.5">
                    <span>🗓️</span> {new Date(appt.date).toLocaleDateString()} at {appt.timeSlot}
                  </div>
                  {appt.reason && (
                    <div className="text-xs text-gray-600 mt-1 italic">
                      "{appt.reason}"
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* VIDEO CALL BUTTON — Active ONLY during booked consultation slot */}
                  {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                    slotWindow.isLive ? (
                      <button
                        onClick={() => startVideoCall(appt)}
                        className="px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-2xl text-xs transition shadow-sm flex items-center gap-1.5"
                      >
                        <span>📹</span> Video Call
                      </button>
                    ) : slotWindow.phase === 'upcoming' ? (
                      <button
                        type="button"
                        disabled
                        title={`Video call unlocks 5 minutes before ${appt.timeSlot}`}
                        className="px-3.5 py-2 bg-gray-100 text-gray-500 border border-gray-200 font-semibold rounded-2xl text-xs cursor-not-allowed flex items-center gap-1.5"
                      >
                        <span>🔒</span> Opens {appt.timeSlot} ({slotWindow.countdown})
                      </button>
                    ) : (
                      <span className="px-3 py-2 bg-gray-100 text-gray-500 border border-gray-200 font-semibold rounded-2xl text-xs">
                        ⏱️ Slot Ended
                      </span>
                    )
                  )}

                  {/* DOCTOR CLINICAL REPORT BUTTON */}
                  <button
                    onClick={() => viewDoctorReport(appt)}
                    className="px-3.5 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 font-bold rounded-2xl text-xs transition flex items-center gap-1.5 shadow-xs"
                    title="View Patient Maternal Health Report for Doctor Consultation"
                  >
                    <span>📊</span> Doctor Report
                  </button>

                  {/* DIGITAL E-PRESCRIPTION BUTTON */}
                  <button
                    onClick={() => viewPrescription(appt)}
                    className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold rounded-2xl text-xs transition flex items-center gap-1.5 shadow-xs"
                    title="View Official Digital E-Prescription & Physician Directives"
                  >
                    <span>💊</span> E-Prescription
                  </button>

                  {/* CHAT BUTTON */}
                  <button
                    onClick={() => openChat(appt)}
                    className="px-4 py-2 bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold rounded-2xl text-xs transition flex items-center gap-1.5"
                  >
                    <span>💬</span> Chat
                  </button>

                  {/* COMPLETE BUTTON */}
                  {appt.status !== 'completed' && appt.status !== 'cancelled' && (
                    <button
                      onClick={() => handleComplete(appt._id)}
                      className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-2xl text-xs transition flex items-center gap-1 border border-emerald-200 shadow-xs"
                      title="Mark consultation as completed"
                    >
                      <span>✓</span> Complete
                    </button>
                  )}

                  {/* CANCEL BUTTON */}
                  {appt.status !== 'cancelled' && appt.status !== 'completed' && (
                    <button
                      onClick={() => handleCancel(appt._id)}
                      className="px-3 py-2 bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-700 font-bold rounded-2xl text-xs transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
              );
            })
          )}
        </div>

        {/* Messaging Box */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-pink-100 flex flex-col h-[560px]">
          <div className="border-b border-pink-100 pb-3 mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-800 text-sm sm:text-base flex items-center gap-2">
                <span>💬</span> {selectedAppt ? `Dr. Consultation Chat` : 'Select Appointment'}
              </h2>
              {selectedAppt && (
                <p className="text-xs text-pink-600 font-medium">
                  {selectedAppt.doctor?.name} ({selectedAppt.timeSlot} slot)
                </p>
              )}
            </div>
            {selectedAppt && (() => {
              const chatSlot = getSlotWindow(selectedAppt);
              if (chatSlot.isLive) {
                return (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    Doctor Online
                  </span>
                );
              }
              if (chatSlot.phase === 'upcoming') {
                return (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                    🕒 Available at {selectedAppt.timeSlot}
                  </span>
                );
              }
              return (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600">
                  Doctor Offline • {chatSlot.label}
                </span>
              );
            })()}
          </div>

          {!selectedAppt ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 p-4">
              <span className="text-4xl mb-2">💌</span>
              <p className="text-xs font-medium">Click "Chat" on any appointment to discuss symptoms with your doctor.</p>
            </div>
          ) : (
            <>
              {/* Message scroll area */}
              <div className="flex-1 overflow-y-auto space-y-3 p-3 bg-pink-50/30 rounded-2xl border border-pink-100/50 mb-3 text-xs">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-400 py-12">
                    <span className="text-3xl">🩺</span>
                    <p className="text-xs font-semibold mt-2 text-gray-600">Start your consultation</p>
                    <p className="text-[11px] text-gray-400 mt-1">
                      Type your symptoms, feelings, or questions below. Dr. {selectedAppt.doctor?.name?.split(' ')[1] || 'Specialist'} will reply promptly.
                    </p>
                  </div>
                ) : (
                  messages.map((m) => {
                    const isUser = !m.isDoctor && (m.sender?._id === selectedAppt.user || m.sender === selectedAppt.user);
                    const viewDoctorReport = async (appt) => {
    setLoadingReport(true);
    try {
      const res = await api.get(`/reports/appointment/${appt._id}`);
      setReportModalData(res.data);
    } catch (err) {
      console.error('Fetch clinical report error:', err);
    } finally {
      setLoadingReport(false);
    }
  };

  const viewPrescription = async (appt) => {
    setLoadingPrescription(true);
    try {
      const res = await api.get(`/doctors/appointments/${appt._id}/prescription`);
      setPrescriptionModalData(res.data.prescription);
    } catch (err) {
      console.error('Fetch prescription error:', err);
    } finally {
      setLoadingPrescription(false);
    }
  };

  return (
                      <div
                        key={m._id}
                        className={`p-3.5 rounded-2xl max-w-[85%] shadow-xs ${
                          isUser
                            ? 'ml-auto bg-gradient-to-r from-pink-500 to-rose-500 text-white'
                            : 'mr-auto bg-white text-gray-800 border border-pink-200'
                        }`}
                      >
                        {!isUser && (
                          <div className="text-[10px] font-bold text-pink-700 mb-1 flex items-center gap-1">
                            <span>🩺</span> {m.senderName || selectedAppt.doctor?.name || 'Doctor'}
                          </div>
                        )}
                        <p className="leading-relaxed whitespace-pre-wrap">{m.content}</p>
                        <span className={`text-[9px] block text-right mt-1.5 ${isUser ? 'text-pink-100' : 'text-gray-400'}`}>
                          {new Date(m.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })
                )}

                {/* Doctor typing indicator */}
                {isDoctorTyping && (
                  <div className="mr-auto bg-white text-gray-600 border border-pink-200 p-3 rounded-2xl text-xs flex items-center gap-2 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping"></span>
                    <span className="italic text-pink-600 text-[11px]">
                      {selectedAppt.doctor?.name || 'Doctor'} is reviewing and typing a response...
                    </span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {chatError && (
                <div className="mb-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium">
                  {chatError}
                </div>
              )}

              {/* Input Form — Enabled ONLY during the booked consultation slot */}
              {getSlotWindow(selectedAppt).isLive ? (
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask a question or describe how you feel..."
                    value={newMsg}
                    onChange={(e) => setNewMsg(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-2xl border border-pink-200 text-xs focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                  <button
                    type="submit"
                    disabled={sendingMsg || !newMsg.trim()}
                    className="px-4 py-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl text-xs font-bold transition disabled:opacity-40 shadow-xs"
                  >
                    Send
                  </button>
                </form>
              ) : (
                <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 text-center text-[11px] text-gray-600">
                  {getSlotWindow(selectedAppt).phase === 'upcoming' ? (
                    <>
                      🔒 <strong>{selectedAppt.doctor?.name}</strong> will be available during your booked slot on{' '}
                      <strong>{new Date(selectedAppt.date).toLocaleDateString()}</strong> at{' '}
                      <strong>{selectedAppt.timeSlot}</strong> ({getSlotWindow(selectedAppt).countdown}).
                    </>
                  ) : (
                    <>
                      ⏱️ This consultation slot has ended. Book a new slot to consult with{' '}
                      <strong>{selectedAppt.doctor?.name}</strong>.
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TELEHEALTH VIDEO CONSULTATION MODAL */}
      {/* ========================================================================= */}
      {activeCallAppt && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in">
          <div className="bg-[#18181b] border border-pink-500/30 rounded-3xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-2xl relative">
            
            {/* Top Bar */}
            <div className="px-6 py-4 bg-black/40 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center text-white font-bold text-sm">
                  🩺
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm sm:text-base flex items-center gap-2">
                    {activeCallAppt.doctor?.name}
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
                      ● Live Telehealth
                    </span>
                  </h3>
                  <p className="text-xs text-gray-400">
                    {activeCallAppt.doctor?.specialization} • {activeCallAppt.doctor?.hospital}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => viewDoctorReport(activeCallAppt)}
                  className="bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-400/40 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <span>📋</span> Patient Report
                </button>
                <button
                  onClick={() => viewPrescription(activeCallAppt)}
                  className="bg-rose-600/30 hover:bg-rose-600/50 text-rose-200 border border-rose-400/40 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <span>💊</span> Directives & Rx
                </button>
                <div className="bg-white/10 px-3 py-1.5 rounded-full text-xs font-mono text-pink-300 flex items-center gap-1.5 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  {formatTimer(callDuration)}
                </div>
                <button
                  onClick={endVideoCall}
                  className="text-gray-400 hover:text-white text-lg p-1"
                  title="Close Consultation"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Video Stream Stage */}
            <div className="flex-1 relative bg-gradient-to-b from-[#18181b] to-[#09090b] p-4 flex flex-col md:flex-row gap-4 overflow-hidden">
              
              {/* Doctor Main Video Feed */}
              <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-900 border border-white/10 flex flex-col items-center justify-center p-6 text-center">
                
                {/* Doctor Avatar & Video Graphic */}
                <div className="relative mb-4">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-pink-500 to-rose-400 p-1 shadow-2xl animate-pulse">
                    <img
                      src={
                        activeCallAppt.doctor?.image ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(activeCallAppt.doctor?.name || 'Doctor')}&background=f472b6&color=fff&size=200`
                      }
                      alt={activeCallAppt.doctor?.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="absolute bottom-1 right-2 bg-green-500 text-white p-1.5 rounded-full text-xs shadow-md">
                    🎤
                  </span>
                </div>

                <h4 className="text-white font-bold text-lg sm:text-xl">{activeCallAppt.doctor?.name}</h4>
                <p className="text-pink-300 text-xs mt-1">{activeCallAppt.doctor?.specialization}</p>

                {/* Animated Speech Soundwaves */}
                <div className="flex items-center gap-1.5 mt-4">
                  <span className="w-1 h-6 bg-pink-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
                  <span className="w-1 h-10 bg-pink-500 rounded-full animate-bounce [animation-delay:150ms]"></span>
                  <span className="w-1 h-4 bg-pink-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
                  <span className="w-1 h-8 bg-rose-400 rounded-full animate-bounce [animation-delay:75ms]"></span>
                  <span className="w-1 h-5 bg-pink-400 rounded-full animate-bounce [animation-delay:220ms]"></span>
                </div>

                <div className="mt-4 max-w-md bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-xs text-gray-300">
                  <p className="italic">
                    "Hello Shreya, I am listening carefully. Take your time—this is a safe space to share everything you are experiencing."
                  </p>
                </div>

                {/* Patient Picture-in-Picture (Webcam Feed) */}
                <div className="absolute top-4 right-4 w-36 h-28 sm:w-48 sm:h-36 rounded-2xl overflow-hidden bg-black/80 border-2 border-pink-500/60 shadow-2xl z-20 flex items-center justify-center">
                  {!isVideoOff && !cameraError ? (
                    <video
                      ref={localVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover transform scale-x-[-1]"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-gray-400 text-center p-2">
                      <span className="text-2xl mb-1">👤</span>
                      <span className="text-[10px] font-bold text-white">Camera Off</span>
                    </div>
                  )}
                  <span className="absolute bottom-1.5 left-2 bg-black/60 px-2 py-0.5 rounded text-[9px] text-white font-bold">
                    You {isMuted ? '🔇' : ''}
                  </span>
                </div>
              </div>

              {/* In-Call Live Chat Drawer (Toggleable) */}
              {inCallChatOpen && (
                <div className="w-full md:w-80 bg-black/60 border border-white/10 rounded-2xl p-4 flex flex-col h-full animate-fade-in">
                  <h4 className="text-white font-bold text-xs mb-3 flex items-center justify-between">
                    <span>💬 In-Call Chat Notes</span>
                    <button onClick={() => setInCallChatOpen(false)} className="text-gray-400 hover:text-white">✕</button>
                  </h4>
                  <div className="flex-1 overflow-y-auto space-y-2 text-xs pr-1">
                    {messages.map((m) => (
                      <div
                        key={m._id}
                        className={`p-2.5 rounded-xl text-xs ${
                          m.isDoctor ? 'bg-white/10 text-pink-200' : 'bg-pink-600 text-white ml-auto'
                        } max-w-[90%]`}
                      >
                        <p>{m.content}</p>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSendMessage} className="mt-3 flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Note to doctor..."
                      value={newMsg}
                      onChange={(e) => setNewMsg(e.target.value)}
                      className="flex-1 bg-white/10 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-pink-500"
                    />
                    <button type="submit" className="bg-pink-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold">
                      Send
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="px-6 py-4 bg-black/60 border-t border-white/10 flex items-center justify-center gap-4">
              {/* Mute Microphone */}
              <button
                onClick={toggleMute}
                className={`p-3.5 rounded-full transition text-lg ${
                  isMuted ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
              >
                {isMuted ? '🔇' : '🎙️'}
              </button>

              {/* Toggle Video */}
              <button
                onClick={toggleVideo}
                className={`p-3.5 rounded-full transition text-lg ${
                  isVideoOff ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title={isVideoOff ? 'Turn Camera On' : 'Turn Camera Off'}
              >
                {isVideoOff ? '🚫' : '📹'}
              </button>

              {/* In-Call Chat Drawer Toggle */}
              <button
                onClick={() => setInCallChatOpen((prev) => !prev)}
                className={`p-3.5 rounded-full transition text-lg ${
                  inCallChatOpen ? 'bg-pink-600 text-white' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                title="Toggle In-Call Chat"
              >
                💬
              </button>

              {/* End Call Button */}
              <button
                onClick={endVideoCall}
                className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition"
              >
                <span>📞</span> End Consultation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DOCTOR CLINICAL REPORT MODAL */}
      {/* ========================================================================= */}
      {reportModalData && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-pink-200 p-6 sm:p-8 space-y-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pink-100 pb-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700">
                  Doctor Clinical Access • Maternal Health Trajectory
                </span>
                <h3 className="text-xl font-extrabold text-[#500724] mt-1 flex items-center gap-2">
                  <span>🩺</span> Confidential Patient Medical Summary
                </h3>
                <p className="text-xs text-gray-500">
                  Consultation with {reportModalData.appointment?.doctor?.name} ({reportModalData.appointment?.timeSlot} slot)
                </p>
              </div>
              <button
                onClick={() => setReportModalData(null)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Clinical Overview Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-pink-50/60 border border-pink-100 text-center">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">EPDS Clinical Score</span>
                <span className="text-2xl font-black text-[#831843] mt-0.5 block">
                  {reportModalData.clinicalSummary?.epdsScore}/30
                </span>
                <span className="text-[10px] font-bold text-pink-600 mt-0.5 inline-block">
                  {reportModalData.clinicalSummary?.severity}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 text-center">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">Dominant Mood</span>
                <span className="text-xl font-extrabold text-purple-900 mt-1 block">
                  {reportModalData.clinicalSummary?.dominantMood}
                </span>
                <span className="text-[10px] text-gray-500 mt-0.5 block">
                  {reportModalData.clinicalSummary?.recentMoodCount} logs logged
                </span>
              </div>

              <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-rose-50/60 border border-rose-100 text-center">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">Screening Date</span>
                <span className="text-xs font-extrabold text-gray-800 mt-2 block">
                  {new Date(reportModalData.clinicalSummary?.lastScreeningDate).toLocaleDateString()}
                </span>
                <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">● Valid Clinical Record</span>
              </div>
            </div>

            {/* Recent Patient Mood Reflections */}
            {reportModalData.clinicalSummary?.recentMoods?.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Recent 7-Day Patient Reflections:
                </h4>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {reportModalData.clinicalSummary.recentMoods.map((m, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-pink-50/40 border border-pink-100 text-xs flex justify-between items-center">
                      <div>
                        <span className="font-bold text-gray-800">{m.mood}</span>
                        {m.note && <span className="text-gray-600 italic ml-2">"{m.note}"</span>}
                      </div>
                      <span className="text-[10px] text-gray-400 font-mono">
                        {new Date(m.date).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Synthesized Clinical Insights */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Weekly Synthesized Insights:
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700 bg-pink-50/20 p-3.5 rounded-2xl border border-pink-100">
                {reportModalData.clinicalSummary?.insights?.map((ins, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-pink-500 font-bold">•</span>
                    <span>{ins}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Doctor Clinical Recommendations */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600">
                Physician Recommended Actions for Consultation:
              </h4>
              <ul className="space-y-1.5 text-xs text-gray-700 bg-purple-50/20 p-3.5 rounded-2xl border border-purple-100">
                {reportModalData.clinicalSummary?.recommendations?.map((rec, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-600 font-bold">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-pink-100 flex items-center justify-between">
              <span className="text-[11px] text-gray-400">
                Protected Health Information (PHI) • HIPAA Aligned
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-2xl transition"
                >
                  🖨️ Print Report
                </button>
                <button
                  onClick={() => setReportModalData(null)}
                  className="px-5 py-2 bg-pink-500 hover:bg-pink-600 text-white text-xs font-bold rounded-2xl shadow-sm transition"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* DIGITAL E-PRESCRIPTION & CLINICAL NOTES MODAL */}
      {/* ========================================================================= */}
      {prescriptionModalData && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fade-in overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-rose-200 p-6 sm:p-9 space-y-6 text-gray-800">
            
            {/* Formal Medical Letterhead Header */}
            <div className="border-b-2 border-rose-100 pb-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white text-2xl shadow-md">
                  🩺
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black tracking-widest text-rose-600">
                    Dear Canary Maternal Healthcare Network
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-[#500724] tracking-tight">
                    Official Digital E-Prescription
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Department of Perinatal Psychiatry & Maternal Medicine • {prescriptionModalData.doctor?.hospital || 'Canary Health Center'}
                  </p>
                </div>
              </div>

              <div className="text-left sm:text-right flex sm:flex-col items-start sm:items-end justify-between gap-1 border-t sm:border-t-0 pt-2 sm:pt-0 border-rose-50">
                <span className="font-mono text-xs font-extrabold text-rose-600 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-xl">
                  {prescriptionModalData.rxNumber}
                </span>
                <span className="text-[11px] text-gray-400 mt-0.5">
                  Date: {new Date(prescriptionModalData.signatureTimestamp || Date.now()).toLocaleDateString([], { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
                <span className="text-[10px] text-emerald-600 font-bold">
                  ● Verified Telehealth Consultation
                </span>
              </div>
            </div>

            {/* Doctor & Patient Metadata Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gradient-to-r from-rose-50/50 via-pink-50/30 to-purple-50/40 p-4 rounded-2xl border border-rose-100/80 text-xs">
              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Prescribing Specialist</span>
                <h4 className="font-extrabold text-sm text-[#500724]">{prescriptionModalData.doctor?.name}</h4>
                <p className="text-gray-600">{prescriptionModalData.doctor?.specialization}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">License: {prescriptionModalData.licenseNumber}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Patient Details</span>
                <h4 className="font-extrabold text-sm text-[#500724]">{prescriptionModalData.patient?.name || 'Maternal Patient'}</h4>
                <p className="text-gray-600">Diagnosis: <strong className="text-rose-700">{prescriptionModalData.diagnosis}</strong></p>
                <p className="text-[11px] text-gray-400 mt-0.5">EPDS Score Ref: {prescriptionModalData.epdsScoreRef}/30</p>
              </div>
            </div>

            {/* Prescribed Medications Table */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                  <span>💊</span> Prescribed Pharmacotherapy & Supplements
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <span>🍼</span> Lactation Safety Evaluated
                </span>
              </div>

              <div className="overflow-x-auto border border-rose-100 rounded-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-rose-50/70 text-rose-900 border-b border-rose-100 font-bold text-[11px]">
                      <th className="p-3">Medication</th>
                      <th className="p-3">Dosage</th>
                      <th className="p-3">Frequency & Timing</th>
                      <th className="p-3">Duration</th>
                      <th className="p-3">Clinical Instructions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rose-50">
                    {prescriptionModalData.medications?.map((med, idx) => (
                      <tr key={idx} className="hover:bg-rose-50/20">
                        <td className="p-3 font-bold text-gray-900">{med.name}</td>
                        <td className="p-3 font-semibold text-rose-600">{med.dosage}</td>
                        <td className="p-3 text-gray-700">{med.frequency}</td>
                        <td className="p-3 text-gray-600">{med.duration}</td>
                        <td className="p-3 text-gray-600 italic text-[11px]">{med.instructions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Therapy & Non-Pharmacological Care Directives */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50/40 border border-purple-100 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 flex items-center gap-1.5">
                  <span>🧘</span> Therapy & Counseling Directives
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {prescriptionModalData.therapyPlan?.map((plan, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-purple-600 font-bold">•</span>
                      <span>{plan}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-pink-50/40 border border-pink-100 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-pink-900 flex items-center gap-1.5">
                  <span>🌙</span> Circadian & Lifestyle Guidelines
                </h4>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {prescriptionModalData.lifestyleDirectives?.map((life, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-pink-600 font-bold">•</span>
                      <span>{life}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Doctor Clinical Narrative Notes */}
            {prescriptionModalData.doctorNotes && (
              <div className="p-4 bg-gray-50 border border-gray-200/80 rounded-2xl space-y-1 text-xs">
                <span className="font-bold text-gray-700 block">🩺 Physician Clinical Consultation Notes:</span>
                <p className="text-gray-600 leading-relaxed italic">"{prescriptionModalData.doctorNotes}"</p>
              </div>
            )}

            {/* Digital Stamp, License, Follow-up & Actions */}
            <div className="border-t border-rose-100 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="border-2 border-dashed border-rose-300 rounded-2xl p-2.5 bg-rose-50/40 text-center">
                  <span className="text-[10px] font-black text-rose-700 block uppercase tracking-wider">
                    DEAR CANARY VERIFIED
                  </span>
                  <span className="font-serif italic font-bold text-xs text-[#500724] block">
                    {prescriptionModalData.doctor?.name}
                  </span>
                  <span className="text-[9px] text-gray-400 block font-mono">
                    {prescriptionModalData.licenseNumber}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  <p>Next Consultation Follow-up:</p>
                  <strong className="text-rose-700 font-semibold">{prescriptionModalData.followUpIn}</strong>
                </div>
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-2xl transition flex items-center gap-1.5"
                >
                  <span>🖨️</span> Print / Save PDF
                </button>
                <button
                  onClick={() => setPrescriptionModalData(null)}
                  className="px-6 py-2.5 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white text-xs font-bold rounded-2xl shadow-sm transition"
                >
                  Done
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
