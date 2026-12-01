import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [specialization, setSpecialization] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  const specializations = [
    { label: 'All Specialties', value: '' },
    { label: 'Perinatal Psychiatrist 🧠', value: 'Psychiatrist' },
    { label: 'Clinical Psychologist & CBT 🛋️', value: 'Psychologist' },
    { label: 'Postpartum Counselor 🫂', value: 'Counselor' },
    { label: 'OB-GYN & Midwife 🌸', value: 'Obstetrician' },
    { label: 'Family & Marriage Therapy 🏡', value: 'Family' },
    { label: 'Integrative Wellness 🌿', value: 'Integrative' },
  ];

  const popularCities = [
    'All Locations',
    'New York',
    'Chicago',
    'Los Angeles',
    'Houston',
    'Seattle',
    'Boston',
    'Atlanta',
    'San Francisco',
    'Philadelphia',
    'Denver',
  ];

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const params = {};
      if (specialization) params.specialization = specialization;
      if (location && location !== 'All Locations') params.location = location;
      const res = await api.get('/doctors', { params });
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, [specialization, location]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-3xl">👩‍⚕️</span>
          <h1 className="text-3xl font-extrabold text-gray-800 mt-1">Specialist Healthcare Directory</h1>
          <p className="text-gray-500 text-sm mt-1">
            Connect directly with verified maternal mental health experts, psychiatrists, and postpartum therapists.
          </p>
        </div>
        <Link
          to="/appointments"
          className="px-5 py-2.5 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold rounded-2xl text-sm transition"
        >
          My Appointments 📅
        </Link>
      </div>

      {/* Smart Doctor Matcher */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-pink-100 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span>✨</span> Smart Matcher: Find Specialists Tailored to Your Needs
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Select your clinical care preference and city to get direct personalized doctor recommendations.
          </p>
        </div>

        {/* Specialization Pills */}
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-2">1. Choose Specialization</label>
          <div className="flex flex-wrap gap-2">
            {specializations.map((spec) => (
              <button
                key={spec.label}
                onClick={() => setSpecialization(spec.value)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all ${
                  specialization === spec.value
                    ? 'bg-pink-500 text-white shadow-md scale-105'
                    : 'bg-pink-50 text-gray-700 hover:bg-pink-100 border border-pink-100'
                }`}
              >
                {spec.label}
              </button>
            ))}
          </div>
        </div>

        {/* City Filter & Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-pink-50">
          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">2. Select Your City</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-gray-700 font-semibold"
            >
              {popularCities.map((city) => (
                <option key={city} value={city === 'All Locations' ? '' : city}>
                  📍 {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-600 uppercase mb-2">3. Or Search by Name / Keywords</label>
            <input
              type="text"
              placeholder="e.g. Jenkins, Memorial, CBT, Breastfeeding..."
              value={specialization && !specializations.some((s) => s.value === specialization) ? specialization : ''}
              onChange={(e) => setSpecialization(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-gray-700"
            />
          </div>
        </div>

        {/* Dynamic Match Recommendation Banner */}
        {doctors.length > 0 && (specialization || location) && (
          <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold text-purple-700 uppercase tracking-wide">
                ⭐ Top Recommended Match for You
              </span>
              <p className="text-sm font-bold text-gray-800 mt-0.5">
                {doctors[0].name} — <span className="text-pink-600">{doctors[0].specialization}</span> in {doctors[0].location}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                Consultation: ${doctors[0].consultationFee} • Rating: ★ {doctors[0].rating} ({doctors[0].reviewCount} patients helped)
              </p>
            </div>
            <Link
              to={`/doctors/${doctors[0]._id}`}
              className="px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-xs rounded-xl shadow-md hover:opacity-95 transition flex-shrink-0"
            >
              Consult Now 💬
            </Link>
          </div>
        )}
      </div>

      {/* Doctor Cards */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading verified doctors...</div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl p-8 shadow-sm">
          <span className="text-4xl">🔍</span>
          <p className="mt-2 text-gray-500 font-semibold">No doctors found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doc) => (
            <div
              key={doc._id}
              className="bg-white rounded-3xl p-6 shadow-md border border-pink-100 hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                    {doc.specialization}
                  </span>
                  <div className="flex items-center text-amber-500 font-bold text-sm">
                    ★ {doc.rating || 5.0} <span className="text-xs text-gray-400 ml-1">({doc.reviewCount || 10})</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-2">
                  <img
                    src={doc.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=fce7f3&color=be185d&size=200&bold=true`}
                    alt={doc.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-pink-200 shadow-sm flex-shrink-0 bg-pink-50"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doc.name)}&background=fce7f3&color=be185d&size=200&bold=true`;
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-extrabold text-gray-800 truncate">{doc.name}</h3>
                    <p className="text-xs text-gray-500 truncate">{doc.hospital || 'Maternal Wellness Clinic'}</p>
                    <div className="text-[11px] font-semibold text-pink-600 mt-1">
                      💵 ${doc.consultationFee || 100} / session
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-600 mt-3 line-clamp-3 leading-relaxed">
                  {doc.bio || 'Dedicated to supporting new mothers with expert psychiatric and emotional care.'}
                </p>

                <div className="mt-4 pt-3 border-t border-pink-50 space-y-1 text-xs text-gray-500">
                  <div>📍 <span className="font-semibold">{doc.location || 'Telehealth / Online'}</span></div>
                  <div>🗓️ Available: <span className="font-semibold">{doc.availableDays?.join(', ') || 'Mon-Fri'}</span></div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-pink-100 flex gap-2">
                <Link
                  to={`/doctors/${doc._id}`}
                  className="w-full text-center py-2.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-2xl shadow-md hover:opacity-90 transition text-sm"
                >
                  Book Session & Details 💬
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctors;
