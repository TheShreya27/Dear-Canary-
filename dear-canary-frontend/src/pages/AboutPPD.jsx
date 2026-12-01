import React from 'react';
import { Link } from 'react-router-dom';

const AboutPPD = () => {
  const stats = [
    { figure: '1 in 7', label: 'Mothers Affected', desc: 'Over 15% to 20% of new mothers experience clinical postpartum depression globally.' },
    { figure: '80%', label: 'Experience Baby Blues', desc: 'Mild mood swings, tearfulness, and exhaustion in the first 2 weeks after birth are normal.' },
    { figure: '1 in 10', label: 'Partners & Dads', desc: 'Postpartum distress also affects fathers and non-birthing partners through sleep and life stress.' },
    { figure: '100%', label: 'Treatable Condition', desc: 'With compassionate counseling, medical guidance, and community, mothers fully recover.' },
  ];

  const comparison = [
    {
      type: 'Baby Blues',
      timing: 'Starts day 2–3, peaks around day 5, fades within 10–14 days.',
      symptoms: 'Mild mood swings, crying spells, fatigue, feeling overwhelmed, sleepiness.',
      treatment: 'Rest, emotional reassurance, partner support, nutritious meals. Usually resolves on its own.',
      badge: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    },
    {
      type: 'Postpartum Depression (PPD)',
      timing: 'Can emerge anytime during the first 12 months after childbirth.',
      symptoms: 'Intense sadness, panic/anxiety, difficulty bonding, feelings of worthlessness, insomnia even when baby sleeps.',
      treatment: 'Professional counseling (CBT), support groups, self-care routines, breastfeeding-safe medications.',
      badge: 'bg-rose-100 text-rose-800 border-rose-200'
    },
    {
      type: 'Postpartum Psychosis',
      timing: 'Rare (1 in 1,000 births). Usually starts rapidly within first 2 weeks.',
      symptoms: 'Hallucinations, delusions, rapid mood shifts, paranoia, confusion, severe agitation.',
      treatment: 'Medical emergency requiring immediate hospital evaluation and psychiatric intervention.',
      badge: 'bg-red-100 text-red-800 border-red-200'
    }
  ];

  const symptoms = [
    {
      icon: '🌧️',
      title: 'Emotional Exhaustion',
      points: [
        'Persistent sadness, crying spells, or feeling emotionally empty.',
        'Loss of pleasure or interest in things you used to enjoy.',
        'Intense feelings of guilt, inadequacy, or believing your baby deserves a "better mother".'
      ]
    },
    {
      icon: '⚡',
      title: 'Anxiety & Intrusive Thoughts',
      points: [
        'Constant worry that something terrible will happen to the baby.',
        'Sudden panic attacks, racing heartbeat, or tightness in the chest.',
        'Distressing "what-if" intrusive thoughts that cause shame (these are anxiety symptoms, not desires).'
      ]
    },
    {
      icon: '💤',
      title: 'Physical & Cognitive Depletion',
      points: [
        'Inability to sleep or rest even when the baby is sleeping peacefully.',
        'Brain fog, memory lapses, and difficulty making everyday decisions.',
        'Sudden appetite changes, severe fatigue, or unexplained physical aches.'
      ]
    },
    {
      icon: '🫂',
      title: 'Disconnection & Withdrawal',
      points: [
        'Feeling emotionally numb or detached from your baby or partner.',
        'Withdrawing from family and friends, avoiding phone calls or visits.',
        'Hesitation to ask for help due to fear of being judged.'
      ]
    }
  ];

  const myths = [
    {
      myth: 'PPD means you are a weak mother or do not love your baby.',
      fact: 'PPD is a temporary neurochemical and hormonal medical condition. It has nothing to do with your character, strength, or love for your child.'
    },
    {
      myth: 'It will just go away if you "think positively" or push through.',
      fact: 'PPD involves real biological changes (estrogen and progesterone drop by over 90% within 48 hours). It benefits from real support, just like any physical medical recovery.'
    },
    {
      myth: 'PPD always begins in the first few days after delivery.',
      fact: 'While baby blues happen in days 1–14, postpartum depression can develop gradually anytime in the first year of your child’s life.'
    },
    {
      myth: 'Taking medication means you have to stop breastfeeding.',
      fact: 'Modern psychiatry offers several highly effective, well-researched medications (SSRIs) that are considered very safe during breastfeeding.'
    }
  ];

  const treatments = [
    {
      step: '1',
      title: 'Evidence-Based Psychotherapy (CBT & IPT)',
      desc: 'Cognitive Behavioral Therapy helps gently challenge intrusive worries, restore self-compassion, and build healthy coping routines.'
    },
    {
      step: '2',
      title: 'Specialized Medical & Hormonal Guidance',
      desc: 'Consulting with a perinatal psychiatrist or OB-GYN allows safe medical rebalancing, checking thyroid/iron levels, and prescribing safe medications when needed.'
    },
    {
      step: '3',
      title: 'Self-Care & Daily Micro-Goals',
      desc: 'Breaking the day into tiny, manageable wins (like our Dear Canary To-Do list): 10 minutes in the sun, a warm bath, or an uninterrupted glass of water.'
    },
    {
      step: '4',
      title: 'Community Connection & Lived Stories',
      desc: 'Hearing from other mothers who have walked through this valley and healed breaks the isolation and guilt faster than almost anything else.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#fef2f2] via-[#fff1f2] to-[#fce7f3] border border-pink-200/80 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-sm">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-[#be185d] font-bold text-xs uppercase tracking-wider">
            <span>🌸</span> Comprehensive Maternal Health Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#500724] tracking-tight font-serif">
            Understanding Postpartum Depression (PPD)
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Giving birth is one of the most intense biological, hormonal, and psychological transitions in human life.
            If you feel overwhelmed, sad, or unlike yourself, <strong className="text-pink-600">it is not your fault</strong>.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Link
              to="/assessment"
              className="bg-[#d94676] hover:bg-[#c23363] text-white font-bold px-7 py-3 rounded-full shadow-md transition text-sm flex items-center gap-2"
            >
              <span>📋</span> Take EPDS Screening
            </Link>
            <Link
              to="/doctors"
              className="bg-white hover:bg-pink-50 text-[#831843] border border-pink-200 font-bold px-7 py-3 rounded-full shadow-sm transition text-sm flex items-center gap-2"
            >
              <span>👩‍⚕️</span> Find a Specialist
            </Link>
          </div>
        </div>
      </div>

      {/* Global Statistics Cards */}
      <div className="space-y-4">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800">You Are Far From Alone</h2>
          <p className="text-sm text-gray-500 mt-1">Global prevalence of perinatal mental health conditions.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-pink-100 text-center hover:shadow-md transition">
              <div className="text-4xl font-extrabold text-pink-600 font-serif">{s.figure}</div>
              <div className="text-sm font-bold text-gray-800 mt-2">{s.label}</div>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What happens in the body */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-pink-100 space-y-6">
        <div className="border-b border-pink-100 pb-4">
          <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">The Biology</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">What Actually Happens in Your Body?</h2>
          <p className="text-sm text-gray-500 mt-1">PPD is rooted in rapid neuroendocrine changes, not personal weakness.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-700">
          <div className="p-6 bg-pink-50/40 rounded-2xl border border-pink-100/70 space-y-2">
            <span className="text-3xl">📉</span>
            <h3 className="font-bold text-gray-800 text-base">The 90% Hormonal Plunge</h3>
            <p className="text-xs leading-relaxed text-gray-600">
              During pregnancy, estrogen and progesterone levels rise up to 1,000%. Within 48 hours of birth, they collapse back to baseline levels. This sudden hormonal withdrawal directly affects serotonin and dopamine pathways.
            </p>
          </div>

          <div className="p-6 bg-purple-50/40 rounded-2xl border border-purple-100/70 space-y-2">
            <span className="text-3xl">🧠</span>
            <h3 className="font-bold text-gray-800 text-base">Brain Plasticity & Rewiring</h3>
            <p className="text-xs leading-relaxed text-gray-600">
              A mother’s brain physically adapts to become hyper-responsive to infant cues. When coupled with exhaustion, this evolutionary alert system can misfire into chronic panic, hyper-vigilance, and intrusive thoughts.
            </p>
          </div>

          <div className="p-6 bg-rose-50/40 rounded-2xl border border-rose-100/70 space-y-2">
            <span className="text-3xl">🌙</span>
            <h3 className="font-bold text-gray-800 text-base">Sleep Fragmentation</h3>
            <p className="text-xs leading-relaxed text-gray-600">
              REM sleep deprivation alters emotional regulation centers in the amygdala and prefrontal cortex. Without uninterrupted restorative sleep cycles, mood stabilization becomes biologically difficult.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison: Baby Blues vs PPD vs Psychosis */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-pink-100 space-y-6">
        <div>
          <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">Clinical Differentiation</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">Baby Blues vs. PPD vs. Psychosis</h2>
          <p className="text-sm text-gray-500 mt-1">Understanding where your experience falls on the spectrum.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {comparison.map((item, idx) => (
            <div key={idx} className="p-6 rounded-3xl border border-pink-100 bg-pink-50/20 flex flex-col justify-between space-y-4">
              <div>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${item.badge}`}>
                  {item.type}
                </span>
                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <span className="font-bold text-gray-700 block">⏱️ When It Happens:</span>
                    <span className="text-gray-600">{item.timing}</span>
                  </div>
                  <div>
                    <span className="font-bold text-gray-700 block">📋 Key Signs:</span>
                    <span className="text-gray-600">{item.symptoms}</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-pink-100 text-xs">
                <span className="font-bold text-gray-700 block">💡 Recommended Action:</span>
                <span className="text-gray-600">{item.treatment}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Symptoms Breakdown */}
      <div className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Recognizing the Common Symptoms</h2>
          <p className="text-sm text-gray-500 mt-1">PPD affects the mind, body, emotions, and relationships.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {symptoms.map((s, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-pink-100 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl p-3 bg-pink-50 rounded-2xl">{s.icon}</span>
                <h3 className="text-lg font-bold text-gray-800">{s.title}</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 pt-2">
                {s.points.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-pink-500 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Myths vs Facts */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-pink-100 space-y-6">
        <div>
          <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">Dispelling Stigma</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">Myths vs. Medical Facts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myths.map((m, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-pink-50/30 border border-pink-100 space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2">
                <span className="text-red-500 font-bold">❌ MYTH:</span>
                <span className="text-gray-700 italic font-medium">"{m.myth}"</span>
              </div>
              <div className="flex items-start gap-2 pt-1 border-t border-pink-100">
                <span className="text-green-600 font-bold">✅ FACT:</span>
                <span className="text-gray-800 font-semibold">{m.fact}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How PPD is Cured / Treated */}
      <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-pink-100 space-y-6">
        <div>
          <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">The Healing Path</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">How Postpartum Depression is Cured</h2>
          <p className="text-sm text-gray-500 mt-1">Recovery is not linear, but with multi-modal care, complete healing is expected.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((t, idx) => (
            <div key={idx} className="p-6 rounded-3xl bg-pink-50/20 border border-pink-100 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-pink-500 text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
                {t.step}
              </div>
              <h3 className="font-bold text-gray-800 text-sm sm:text-base">{t.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Emergency Reassurance & Actions */}
      <div className="bg-gradient-to-r from-rose-50 to-pink-50 rounded-3xl p-8 sm:p-10 border border-rose-200 text-center space-y-4">
        <span className="text-4xl">🕊️</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">Ready to Take the Next Step for Yourself?</h2>
        <p className="text-sm text-gray-600 max-w-2xl mx-auto">
          Start by taking our 3-minute confidential EPDS screening, or connect with a verified perinatal therapist who understands exactly what you are experiencing.
        </p>

        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <Link
            to="/assessment"
            className="px-6 py-3 bg-[#d94676] hover:bg-[#c23363] text-white font-bold rounded-full shadow-md text-sm transition"
          >
            Start Assessment 📋
          </Link>
          <Link
            to="/doctors"
            className="px-6 py-3 bg-white text-[#831843] border border-pink-200 font-bold rounded-full shadow-sm text-sm transition hover:bg-pink-50"
          >
            View 10 Specialists 👩‍⚕️
          </Link>
          <Link
            to="/community"
            className="px-6 py-3 bg-pink-100 text-pink-700 font-bold rounded-full text-sm transition hover:bg-pink-200"
          >
            Read Mothers' Stories 💬
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutPPD;
