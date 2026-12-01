import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

const DoctorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [reason, setReason] = useState('');
  const [booking, setBooking] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchDoc = async () => {
      try {
        const res = await api.get(`/doctors/${id}`);
        setDoctor(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDoc();
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!date || !timeSlot) return;
    setBooking(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      await api.post(`/doctors/${id}/book`, { date, timeSlot, reason });
      setSuccessMsg('Appointment booked successfully! Redirecting to your appointments...');
      setTimeout(() => {
        navigate('/appointments');
      }, 1500);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to book appointment.');
    } finally {
      setBooking(false);
    }
  };

  if (!doctor) {
    return (
      <div className="flex justify-center items-center min-h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  const timeSlots = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Doctor Card */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 flex flex-col md:flex-row gap-6 items-start">
        <img
          src={doctor.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=fce7f3&color=be185d&size=300&bold=true`}
          alt={doctor.name}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover shadow-md border-2 border-pink-200 flex-shrink-0 bg-pink-50"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=fce7f3&color=be185d&size=300&bold=true`;
          }}
        />
        <div className="space-y-2 flex-1">
          <div className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">
            {doctor.specialization}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800">{doctor.name}</h1>
          <p className="text-sm text-gray-500">{doctor.hospital} • {doctor.location}</p>
          <p className="text-sm text-gray-700 leading-relaxed pt-2">{doctor.bio}</p>

          <div className="pt-3 flex flex-wrap gap-4 text-xs font-semibold text-gray-600">
            <div>📞 {doctor.phone || 'Available after booking'}</div>
            <div>✉️ {doctor.email || 'doctor@canarycare.org'}</div>
            <div>💵 Consultation: ${doctor.consultationFee}</div>
            <div>🗓️ Days: {doctor.availableDays?.join(', ')}</div>
          </div>
        </div>
      </div>

      {/* Booking Form */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span>📅</span> Schedule a Consultation
        </h2>

        {successMsg && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-2xl text-sm font-semibold">
            {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleBook} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Select Date</label>
              <input
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Select Time Slot</label>
              <select
                required
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm"
              >
                <option value="">-- Choose a slot --</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">Reason for Visit (Confidential)</label>
            <textarea
              rows={3}
              placeholder="Briefly describe what you're experiencing (e.g. postpartum sadness, sleep difficulties, anxiety...)"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm"
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={booking}
              className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl shadow-lg hover:opacity-90 transition disabled:opacity-50 text-sm"
            >
              {booking ? 'Confirming...' : 'Confirm Appointment 🌸'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorDetail;
