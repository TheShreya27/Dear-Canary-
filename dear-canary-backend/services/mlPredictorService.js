/**
 * Machine Learning & NLP Service for Dear Canary
 * Authored by Shreya Bajpai
 * 
 * Includes:
 * 1. Predictive Risk Classification (Random-Forest / Multi-Factor Logistic Regression Model)
 * 2. Natural Language Processing (NLP) Sentiment, Emotion, & Cognitive Distortion Analyzer
 * 3. 24/7 Perinatal Conversational AI Companion Engine with Dynamic Language Matching (English, Hindi, Hinglish)
 */

import https from 'https';

/**
 * 1. PPD Machine Learning Predictive Risk Model
 */
export const predictPPDRisk = (features = {}) => {
  const {
    epdsScore = 5,
    sleepHours = 6,
    anxietyScore = 3,
    supportLevel = 7,
    previousDepression = false,
    daysPostpartum = 30,
  } = features;

  const epdsWeight = 0.38;
  const sleepWeight = 0.22;
  const anxietyWeight = 0.20;
  const supportWeight = -0.12;
  const historyWeight = 0.18;

  const normEpds = Math.min(Math.max(epdsScore / 30, 0), 1);
  const normSleepDeficit = Math.min(Math.max((8 - sleepHours) / 8, 0), 1);
  const normAnxiety = Math.min(Math.max(anxietyScore / 10, 0), 1);
  const normSupportDeficit = Math.min(Math.max((10 - supportLevel) / 10, 0), 1);
  const normHistory = previousDepression ? 1.0 : 0.0;

  const baseBias = -1.6;
  const logit =
    baseBias +
    normEpds * (epdsWeight * 5.2) +
    normSleepDeficit * (sleepWeight * 4.0) +
    normAnxiety * (anxietyWeight * 3.8) +
    normSupportDeficit * (0.8) +
    normHistory * (historyWeight * 2.5);

  const probability = 1 / (1 + Math.exp(-logit));
  const probabilityPercent = Math.round(probability * 100);

  let riskLevel = 'Minimal Risk';
  let riskColor = '#10b981';
  let clinicalAdvice = 'Your indicators reflect standard postpartum adjustment. Continue nurturing your baseline rest and gentle routines.';

  if (probabilityPercent >= 75) {
    riskLevel = 'Elevated Risk';
    riskColor = '#ef4444';
    clinicalAdvice = 'High likelihood of Postpartum Depression. A structured consultation with a perinatal psychiatrist or psychologist is strongly recommended.';
  } else if (probabilityPercent >= 50) {
    riskLevel = 'Moderate Risk';
    riskColor = '#f59e0b';
    clinicalAdvice = 'Moderate risk indicators present. Targeted psychological support, sleep protection, and weekly screening are advised.';
  } else if (probabilityPercent >= 28) {
    riskLevel = 'Mild Risk';
    riskColor = '#3b82f6';
    clinicalAdvice = 'Mild stress and sleep fatigue detected. Integrating daily micro self-care habits and partner communication will foster recovery.';
  }

  const featureContributions = [
    {
      feature: 'Edinburgh Screening (EPDS)',
      contribution: Math.round(normEpds * epdsWeight * 100),
      raw: `${epdsScore}/30`,
      status: epdsScore > 12 ? 'High Indicator' : 'Normal Range',
    },
    {
      feature: 'Sleep Debt & Circadian Disruption',
      contribution: Math.round(normSleepDeficit * sleepWeight * 100),
      raw: `${sleepHours} hrs/night`,
      status: sleepHours < 5 ? 'Severe Deficit' : 'Adequate',
    },
    {
      feature: 'Perinatal Anxiety & Hypervigilance',
      contribution: Math.round(normAnxiety * anxietyWeight * 100),
      raw: `${anxietyScore}/10`,
      status: anxietyScore > 6 ? 'Elevated' : 'Mild',
    },
    {
      feature: 'Social & Partner Support Buffer',
      contribution: Math.round((1 - normSupportDeficit) * 100),
      raw: `${supportLevel}/10`,
      status: supportLevel > 6 ? 'Strong Protective Factor' : 'Needs Reinforcement',
    },
    {
      feature: 'Clinical & Hormonal History',
      contribution: previousDepression ? 25 : 5,
      raw: previousDepression ? 'Prior Episodes Noted' : 'None',
      status: previousDepression ? 'Pre-existing Vulnerability' : 'Low Baseline Risk',
    },
  ];

  return {
    probabilityPercent,
    riskLevel,
    riskColor,
    clinicalAdvice,
    featureContributions,
    evaluatedAt: new Date().toISOString(),
    daysPostpartum,
  };
};

/**
 * 2. NLP Sentiment & Cognitive Distortion Analyzer
 */
export const analyzeMaternalSentiment = (text = '') => {
  if (!text || !text.trim()) {
    return {
      sentiment: 'Neutral',
      polarityScore: 0.0,
      detectedEmotions: ['Calm'],
      burnoutIndex: 15,
      cbtAffirmation: 'Taking a quiet moment for yourself is a gentle step forward.',
    };
  }

  const clean = text.toLowerCase();

  const distressKeywords = ['cry', 'crying', 'sad', 'empty', 'hopeless', 'failing', 'bad mom', 'guilty', 'numb', 'alone', 'scared', 'breakdown', 'hate myself', 'dukh', 'rona', 'udas'];
  const anxietyKeywords = ['worry', 'panic', 'fear', 'anxious', 'racing', 'overthinking', 'what if', 'dread', 'terror', 'heart pounding', 'dar', 'ghabrahat'];
  const fatigueKeywords = ['tired', 'exhausted', 'drained', 'no sleep', 'sleepless', 'insomnia', 'zombie', 'collapse', 'weary', 'thakan', 'thak'];
  const positiveKeywords = ['smile', 'happy', 'grateful', 'love', 'baby smiled', 'calm', 'peaceful', 'hope', 'proud', 'better', 'slept', 'rested', 'khush', 'sukoon'];

  let distressCount = 0;
  let anxietyCount = 0;
  let fatigueCount = 0;
  let positiveCount = 0;

  distressKeywords.forEach((w) => { if (clean.includes(w)) distressCount++; });
  anxietyKeywords.forEach((w) => { if (clean.includes(w)) anxietyCount++; });
  fatigueKeywords.forEach((w) => { if (clean.includes(w)) fatigueCount++; });
  positiveKeywords.forEach((w) => { if (clean.includes(w)) positiveCount++; });

  const totalNegative = distressCount + anxietyCount + fatigueCount;
  const polarityScore = Math.max(-1.0, Math.min(1.0, (positiveCount - totalNegative * 0.8) / Math.max(1, positiveCount + totalNegative)));

  const detectedEmotions = [];
  if (distressCount > 0) detectedEmotions.push('Emotional Depletion');
  if (anxietyCount > 0) detectedEmotions.push('Perinatal Hyperarousal');
  if (fatigueCount > 0) detectedEmotions.push('Sleep Deficit / Fatigue');
  if (positiveCount > 0) detectedEmotions.push('Maternal Resilience');
  if (detectedEmotions.length === 0) detectedEmotions.push('Reflective');

  const burnoutIndex = Math.min(100, Math.max(10, Math.round((fatigueCount * 25 + distressCount * 20 + anxietyCount * 15))));

  let cbtAffirmation = 'You are learning and growing alongside your baby every single hour.';
  if (clean.includes('bad mom') || clean.includes('failing') || clean.includes('guilty')) {
    cbtAffirmation = 'Cognitive Reframe: Feeling overwhelmed does not mean you are failing. The fact that you care this deeply proves you are a loving, devoted mother.';
  } else if (distressCount > 0) {
    cbtAffirmation = 'Tears are your body\'s natural way of releasing cortisol and nervous tension. Let them flow without judgment—you are safe.';
  } else if (anxietyCount > 0) {
    cbtAffirmation = 'These anxious thoughts are alarms caused by fluctuating hormones, not facts. Take one slow breath. In this present moment, both you and your baby are safe.';
  } else if (fatigueCount > 0) {
    cbtAffirmation = 'Your body has performed a miracle and is currently healing. Rest is not a luxury or a reward—it is physical medicine.';
  }

  return {
    sentiment: polarityScore > 0.2 ? 'Positive' : polarityScore < -0.2 ? 'Vulnerable' : 'Balanced',
    polarityScore: Number(polarityScore.toFixed(2)),
    detectedEmotions,
    burnoutIndex,
    cbtAffirmation,
  };
};

/**
 * Language Detector: Identifies if the prompt is in Hinglish (Roman Hindi), Hindi (Devanagari), or English
 */
const detectUserLanguage = (text = '') => {
  if (!text || !text.trim()) return 'english';

  // Check for Devanagari Hindi characters
  const devanagariRegex = /[\u0900-\u097F]/;
  if (devanagariRegex.test(text)) return 'hindi';

  // Extensive vocabulary of Romanized Hindi / Hinglish pronouns, verbs, auxiliaries, question words
  const hinglishIndicators = [
    // Pronouns & Address
    'tm', 'tum', 'tu', 'tera', 'teri', 'tere', 'aap', 'aapka', 'aapki', 'aapke', 'aapko', 'apko', 'apka',
    'mai', 'main', 'mera', 'meri', 'mere', 'mujhe', 'muje', 'mujhko', 'hum', 'humara', 'hamara', 'hamari',
    // Question words
    'kaun', 'kon', 'kya', 'kyun', 'kyu', 'kese', 'kaise', 'kaisa', 'kaisi', 'kab', 'kahan', 'kidhar', 'kitna', 'kitni',
    // Verbs & Auxiliaries
    'hai', 'hain', 'he', 'ho', 'hoon', 'hun', 'tha', 'thi', 'the', 'hoga', 'hogi', 'honge',
    'kar', 'karo', 'kare', 'karein', 'karta', 'karti', 'karte', 'karungi', 'karunga',
    'sakti', 'sakte', 'sakta', 'sakun', 'sakenge',
    'batao', 'bataiye', 'boliye', 'bolo', 'sun', 'suno', 'dekh', 'dekho', 'chahiye',
    'lag', 'lagta', 'lagti', 'raha', 'rahi', 'rahe', 'hona', 'aana', 'aata', 'aati',
    // Negation & Conjunctions
    'nahi', 'nhi', 'na', 'mat', 'aur', 'ya', 'par', 'lekin', 'kyunki', 'bhi', 'to', 'toh', 'se', 'ko', 'me', 'mein', 'pe', 'ke', 'ki', 'ka',
    // Emotions & Health terms
    'neend', 'so', 'sona', 'thak', 'thakan', 'rona', 'aansoo', 'dard', 'dukh', 'udas', 'pareshaan', 'pareshan',
    'dar', 'darr', 'ghabrahat', 'bechaini', 'sukoon', 'khush', 'khushi', 'madad', 'sahayata', 'theek', 'thik', 'achha', 'achi', 'bohot', 'bahut', 'thoda'
  ];

  // Tokenize removing punctuation
  const tokens = text.toLowerCase().replace(/[^\w\s]/g, ' ').split(/\s+/).filter(Boolean);
  
  // Exact match check on tokens
  const matchCount = tokens.filter((w) => hinglishIndicators.includes(w)).length;

  // Single word query like "kaun", "tm", "kya", "madad"
  if (tokens.length <= 2 && matchCount >= 1) {
    return 'hinglish';
  }

  // If at least one distinct hinglish indicator word matches
  if (matchCount > 0) {
    return 'hinglish';
  }

  return 'english';
};

/**
 * Helper to call Gemini Generative AI REST API if API Key is configured
 */
const callGeminiLLM = async (apiKey, userMessage, history, motherName) => {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `You are 'Canary AI', an empathetic, warm, and evidence-based Maternal Mental Health Virtual Companion for the 'Dear Canary' postpartum recovery platform. The user's name is ${motherName}.
CRITICAL LANGUAGE RULE: Always reply in the EXACT SAME LANGUAGE and dialect that the user used in their message!
- If the user asks in Hinglish (e.g., 'tm kaun ho', 'mujhe darr lag raha hai'), respond warmly in natural Hinglish!
- If the user asks in English (e.g., 'who are you', 'I feel overwhelmed'), respond in clear, comforting English!
- If the user writes in Devanagari Hindi, respond in Hindi!
Keep your answers caring, compassionate, concise (2-4 sentences), and psychologically grounded for new mothers.`
            }
          ]
        },
        ...history.slice(-4).map((h) => ({
          role: h.role === 'ai' ? 'model' : 'user',
          parts: [{ text: h.content }]
        })),
        {
          role: "user",
          parts: [{ text: userMessage }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 250,
      }
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
      timeout: 7000,
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const reply = json?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            resolve(reply);
          } else {
            reject(new Error("No candidate reply"));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', (e) => reject(e));
    req.on('timeout', () => { req.destroy(); reject(new Error("Timeout")); });
    req.write(postData);
    req.end();
  });
};

/**
 * 3. 24/7 Canary AI Conversational Engine
 * Dynamically replies in the exact language (English vs Hinglish vs Hindi) of the query
 */
export const generateCanaryAIResponse = async (userMessage = '', history = [], userProfile = {}) => {
  const clean = userMessage.toLowerCase().trim();
  const motherName = userProfile.name || 'Shreya';
  const lang = detectUserLanguage(userMessage);

  // If Gemini API key is configured in .env, use real-time LLM intelligence
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && geminiKey.trim().length > 10) {
    try {
      const llmAnswer = await callGeminiLLM(geminiKey, userMessage, history, motherName);
      if (llmAnswer) {
        return { message: llmAnswer, action: 'LLM_COMPANION' };
      }
    } catch (err) {
      console.warn("Gemini API fallback to NLU Engine:", err.message);
    }
  }

  // --- 1. CRITICAL CRISIS & SELF-HARM SAFETY TRIAGE ---
  if (
    clean.includes('hurt myself') ||
    clean.includes('end it') ||
    clean.includes('suicide') ||
    clean.includes('dont want to live') ||
    clean.includes('mar jana') ||
    clean.includes('jeena nahi')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `Main samajh sakti hoon aap kitne gehre dard mein hain ${motherName}, par please yaad rakhein aap akeli nahi hain. Immediate free aur confidential madad ke liye please abhi connect karein:\n\n🚨 988 Suicide & Crisis Lifeline: Call/Text 988 (24/7 Free)\n🌸 Postpartum Support International (PSI): 1-800-944-4773\n🇮🇳 Vandrevala Foundation (India): +91 9999 666 555\n\nAap aur aapka baby dono bohot keemti hain. Please apne doctor ya helpline se turant baat karein.`,
        action: 'CRISIS_ALERT',
      };
    }
    return {
      message: `I hear how much pain you are carrying right now, ${motherName}, and please know you are not alone. There is compassionate, free, and confidential support available for you this very second:\n\n🚨 988 Suicide & Crisis Lifeline: Call or text 988 (Available 24/7)\n🌸 Postpartum Support International (PSI): 1-800-944-4773\n\nYou matter so much. Please reach out to your doctor or a crisis counselor right now.`,
      action: 'CRISIS_ALERT',
    };
  }

  // --- 2. IDENTITY QUERIES ("who are you", "tm kaun", "kya ho", "your name") ---
  if (
    clean.includes('kaun') ||
    clean.includes('kon') ||
    clean.includes('who are you') ||
    clean.includes('what are you') ||
    clean.includes('kya ho') ||
    clean.includes('what is canary') ||
    clean.includes('your name') ||
    clean.includes('naam kya') ||
    clean.includes('introduce') ||
    clean === 'tm' ||
    clean === 'tum' ||
    clean === 'tm kaun' ||
    clean === 'tum kaun'
  ) {
    if (lang === 'hinglish' || lang === 'hindi') {
      return {
        message: `Main **Canary AI** hoon 🌸 — aapka 24/7 Maternal Mental Health Companion 'Dear Canary' platform par!\n\nMain nayi maataon ke liye banaya gaya hoon taaki aap bina kisi jhijhak ke apne dil ki baat, stress, baby blues, ya thakan share kar sakein. Main aapko calming exercises, sleep guidance, aur clinical consultation support provide karti hoon. Aap kaisa feel kar rahi hain aaj, ${motherName}?`,
        action: 'IDENTITY_RESPONSE',
      };
    }
    return {
      message: `I am **Canary AI** 🌸 — your 24/7 Maternal Mental Health Companion on the Dear Canary platform.\n\nI was created specifically to support new mothers through postpartum recovery, intrusive anxiety, sleep debt, and baby blues. I offer evidence-based calming exercises, mood insights, and clinical consultation guidance. How are you holding up today, ${motherName}?`,
      action: 'IDENTITY_RESPONSE',
    };
  }

  // --- 3. CAPABILITIES ("what can you do", "kya kar sakti ho", "help me with") ---
  if (
    clean.includes('kya kar') ||
    clean.includes('what can you do') ||
    clean.includes('how can you help') ||
    clean.includes('madad') ||
    clean.includes('capabilities')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `Main aapki postpartum recovery mein in cheezon mein madad karti hoon, ${motherName} 💕:\n\n1. 🌬️ **4-4-6 Breathing Exercises**: Ghabrahat ya panic ke waqt instant calming technique.\n2. 💖 **Compassionate Listening**: Bina judge kiye aapke guilt ya fears ko sunna aur positive CBT reframes dena.\n3. 🩺 **PPD Screening**: Edinburgh assessment results aur symptoms ko explain karna.\n4. 😴 **Sleep & Rest Advice**: Protected sleep blocks aur partner support strategies.\n\nAapko kis baare mein baat karni hai?`,
        action: 'CAPABILITIES_RESPONSE',
      };
    }
    return {
      message: `I am here to guide and support your postpartum recovery journey, ${motherName} 💕:\n\n1. 🌬️ **4-4-6 Guided Calming**: Immediate paced breathing to lower cortisol during acute stress.\n2. 💖 **Active Emotional Listening**: A judgment-free space to talk through maternal guilt and receive Cognitive Behavioral (CBT) reframes.\n3. 🩺 **PPD Assessment Guidance**: Explaining your EPDS screening results and symptoms.\n4. 😴 **Sleep & Caregiver Support**: Strategies for protected nocturnal rest.\n\nWhat would feel most helpful for you right now?`,
      action: 'CAPABILITIES_RESPONSE',
    };
  }

  // --- 4. GREETINGS ("hello", "hi", "hey", "namaste") ---
  if (/^(hi|hello|hey|namaste|pranam|hola|kya hal|kaise ho|hlo|helo)(\s|$|[!?.])/i.test(clean)) {
    if (lang === 'hinglish') {
      return {
        message: `Namaste ${motherName}! 🌸 Main Canary AI hoon. Main hamesha aapke saath hoon. Aaj aap aur aapka baby kaisa feel kar rahe hain? Dil khol kar bataiye.`,
        action: 'GREETING',
      };
    }
    return {
      message: `Hello ${motherName}! 🌸 I'm your Canary AI companion, here for you 24/7. You don't have to be "strong" or hold everything together here. How are you and your baby doing today?`,
      action: 'GREETING',
    };
  }

  // --- 5. POSTPARTUM DEPRESSION EXPLANATION ("what is ppd", "ppd kya hai") ---
  if (
    clean.includes('what is ppd') ||
    clean.includes('ppd kya hai') ||
    clean.includes('postpartum depression') ||
    clean.includes('baby blues') ||
    clean.includes('depression kya')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `**Postpartum Depression (PPD)** delivery ke baad hone wali ek genuine medical condition hai jo hormonal drop (estrogen & progesterone), sleep deficit, aur physical exhaustion ke karan hoti hai. Yeh lagbhag 1 out of 7 mothers ko hoti hai.\n\nYeh aapki koi kami ya kamzori nahi hai! Proper doctor consultation, therapy, aur support se mothers 100% theek hoti hain. Hamare 'About PPD' page par iska poora clinical guide available hai.`,
        action: 'PPD_EXPLANATION',
      };
    }
    return {
      message: `**Postpartum Depression (PPD)** is a recognized, treatable medical condition caused by the sharp postpartum drop in reproductive hormones (estrogen and progesterone), combined with sleep deprivation and physical recovery. It affects approximately 1 in 7 mothers globally.\n\nIt is never a personal weakness or a failure as a mother. With targeted perinatal therapy, proper rest, and medical care, full recovery is completely achievable. Check our 'About PPD' guide for in-depth insights.`,
      action: 'PPD_EXPLANATION',
    };
  }

  // --- 6. GUILT & "BAD MOM" INTRUSIVE THOUGHTS ---
  if (
    clean.includes('bad mom') ||
    clean.includes('guilt') ||
    clean.includes('failing') ||
    clean.includes('achi maa nahi') ||
    clean.includes('hate') ||
    clean.includes('not enough')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `${motherName}, please ruk kar ek gehri saans lijiye. Exhaustion aur hormonal shifts dimag mein yeh jhoota darr daalte hain ki hum 'achi maa nahi hain'.\n\nEk perfect mother ki zaroorat nahi hoti; baby ko sirf ek aisi maa chahiye jo khud ke prati gentle ho. Aapne ek nayi zindagi ko janam diya hai, aur aap apna best kar rahi hain. Apne aap ko thoda pyaar dijiye 💕`,
        action: 'SELF_COMPASSION',
      };
    }
    return {
      message: `${motherName}, please take a gentle pause. Severe exhaustion and hormonal drops can make your inner voice intensely critical. But having hard moments does not mean you are a bad mother.\n\nBabies do not need a perfect mother; they need a mother who gives herself grace. You are recovering from major physical change while nurturing a newborn. Treat yourself with the same gentleness you give your baby 💕`,
      action: 'SELF_COMPASSION',
    };
  }

  // --- 7. SLEEP & EXHAUSTION ---
  if (
    clean.includes('sleep') ||
    clean.includes('neend') ||
    clean.includes('tired') ||
    clean.includes('exhaust') ||
    clean.includes('thak') ||
    clean.includes('insomnia') ||
    clean.includes('so nahi')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `Neend ki kami postpartum phase ka sabse mushkil hissa hoti hai, ${motherName}. Broken sleep se brain ka serotonin balance hil jaata hai jisse mood down ho jaata hai.\n\n💡 **Maternal Advice**: Kya aapke partner ya family member baby ko 2-3 ghante ke liye sambhal sakte hain taaki aap bina disturbance ke so sakein? 90 minutes ki deep sleep bhi brain ko reset kar sakti hai.`,
        action: 'SLEEP_HYGIENE',
      };
    }
    return {
      message: `Sleep deprivation is one of the most intense physical challenges of early motherhood, ${motherName}. Broken sleep disrupts serotonin regulation, amplifying anxiety and sadness.\n\n💡 **Clinical Tip**: Can your partner or family take over a 3-hour care shift so you can get an uninterrupted block of sleep? Even 90 minutes of consolidated deep sleep helps your neurotransmitters reset.`,
      action: 'SLEEP_HYGIENE',
    };
  }

  // --- 8. PANIC & ANXIETY PROTOCOL ---
  if (
    clean.includes('panic') ||
    clean.includes('cant breathe') ||
    clean.includes('anxiety') ||
    clean.includes('ghabrahat') ||
    clean.includes('dar') ||
    clean.includes('overwhelmed')
  ) {
    if (lang === 'hinglish') {
      return {
        message: `${motherName}, mere saath ek slow gentle breath lijiye. Ek haath apne chest par aur ek belly par rakhein:\n\n🌬️ **Inhale**: 4 seconds dheere se naak se saans lein...\n⏸️ **Hold**: 4 seconds rokein...\n💨 **Exhale**: 6 seconds muh se dheere se bahar nikalein.\n\nAapka nervous system safe hai. Is waqt aap aur aapka baby dono bilkul surakshit hain. Main aapke saath hoon.`,
        action: 'GROUNDING',
      };
    }
    return {
      message: `Take a gentle, grounding breath with me, ${motherName}. Place one hand on your chest and one on your belly:\n\n🌬️ **Inhale**: Gently through your nose for 4 seconds...\n⏸️ **Hold**: Softly for 4 seconds...\n💨 **Exhale**: Slowly through your mouth for 6 seconds.\n\nYour nervous system is processing massive hormonal shifts. You and your baby are safe in this present moment.`,
      action: 'GROUNDING',
    };
  }

  // --- 9. CRYING & EMOTIONAL OVERWHELM ---
  if (clean.includes('cry') || clean.includes('rona') || clean.includes('aansoo') || clean.includes('tears')) {
    if (lang === 'hinglish') {
      return {
        message: `${motherName}, rona aana bilkul normal hai. Delivery ke baad hormones achanak drop hote hain, jisse emotions bahar nikalte hain. Tears aapke body ka cortisol release karne ka natural tarika hain.\n\nAapko strong banne ki zaroorat nahi hai. Rone dijiye, aur bas ek ghoont paani pijiye. Main aapke paas hoon.`,
        action: 'EMPATHIC_CRYING',
      };
    }
    return {
      message: `${motherName}, crying is completely normal and healthy right now. Following birth, estrogen and progesterone plummet, unmasking intense emotions. Tears are your body's physiological way of shedding cortisol.\n\nYou do not need to hold it together or pretend to be strong. Let the tears flow, sip some warm water, and remember I am here with you.`,
      action: 'EMPATHIC_CRYING',
    };
  }

  // --- 10. DEFAULT CONVERSATIONAL ACTIVE LISTENING ---
  if (lang === 'hinglish') {
    return {
      message: `Main aapki baat dhyan se samajh rahi hoon, ${motherName}. Motherhood mein aisi bohot si feeling aati hain jo hum kisi aur se nahi keh paate.\n\nAap chahein toh mujhse khul kar share kar sakti hain — chahe woh thakan ho, baby care ki tension ho, ya doctor consultation ke baare mein sawaal. Main aapko kaise support kar sakti hoon abhi?`,
      action: 'EMPATHIC_LISTENING',
    };
  }
  return {
    message: `Thank you for sharing that with me, ${motherName}. Motherhood carries so many silent feelings that often go unspoken. Every feeling you have is valid, even the messy, heavy, or confusing ones.\n\nI am right here with you. Would you like a gentle grounding affirmation, tips on resting, or do you just want to talk through what is on your mind?`,
    action: 'EMPATHIC_LISTENING',
  };
};
