const questions = [

  // ================= EPDS (10) =================

  {
    question: "I have been able to laugh and see the funny side of things",
    type: "EPDS",
    options: [
      { text: "As much as always", score: 0 },
      { text: "Not quite so much", score: 1 },
      { text: "Definitely less", score: 2 },
      { text: "Not at all", score: 3 }
    ]
  },
  {
    question: "I have looked forward with enjoyment to things",
    type: "EPDS",
    options: [
      { text: "As much as ever", score: 0 },
      { text: "Less than before", score: 1 },
      { text: "Much less", score: 2 },
      { text: "Hardly at all", score: 3 }
    ]
  },
  {
    question: "I have blamed myself unnecessarily",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Not often", score: 1 },
      { text: "Sometimes", score: 2 },
      { text: "Most of the time", score: 3 }
    ]
  },
  {
    question: "I have been anxious or worried without reason",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Hardly ever", score: 1 },
      { text: "Sometimes", score: 2 },
      { text: "Very often", score: 3 }
    ]
  },
  {
    question: "I have felt scared or panicky",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Very often", score: 3 }
    ]
  },
  {
    question: "Things have been getting on top of me",
    type: "EPDS",
    options: [
      { text: "Coping well", score: 0 },
      { text: "Sometimes struggling", score: 1 },
      { text: "Often struggling", score: 2 },
      { text: "Unable to cope", score: 3 }
    ]
  },
  {
    question: "I have been so unhappy that I had difficulty sleeping",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    question: "I have felt sad or miserable",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    question: "I have been so unhappy that I have been crying",
    type: "EPDS",
    options: [
      { text: "No", score: 0 },
      { text: "Sometimes", score: 1 },
      { text: "Often", score: 2 },
      { text: "Always", score: 3 }
    ]
  },
  {
    question: "The thought of harming myself has occurred to me",
    type: "EPDS",
    options: [
      { text: "Never", score: 0 },
      { text: "Hardly ever", score: 1 },
      { text: "Sometimes", score: 2 },
      { text: "Often", score: 3 }
    ]
  },

  // ================= CUSTOM (40) =================

  // 🔹 Mood (6)
  {
    question: "How often do you experience mood swings?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },
  {
    question: "Do you feel emotionally overwhelmed?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },
  {
    question: "Do you feel irritable frequently?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },
  {
    question: "Do small things make you upset easily?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },
  {
    question: "Do you feel emotionally numb?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },
  {
    question: "Do you feel disconnected from your baby or family?",
    type: "CUSTOM",
    category: "mood",
    options: standardOptions()
  },

  // 🔹 Sleep (6)
  {
    question: "How is your sleep quality?",
    type: "CUSTOM",
    category: "sleep",
    options: severityOptions()
  },
  {
    question: "Do you wake up frequently at night?",
    type: "CUSTOM",
    category: "sleep",
    options: standardOptions()
  },
  {
    question: "Do you have trouble falling asleep?",
    type: "CUSTOM",
    category: "sleep",
    options: standardOptions()
  },
  {
    question: "Do you feel tired even after sleeping?",
    type: "CUSTOM",
    category: "sleep",
    options: standardOptions()
  },
  {
    question: "Do you oversleep frequently?",
    type: "CUSTOM",
    category: "sleep",
    options: standardOptions()
  },
  {
    question: "Do you feel restless during sleep?",
    type: "CUSTOM",
    category: "sleep",
    options: standardOptions()
  },

  // 🔹 Anxiety (6)
  {
    question: "Do you feel anxious without reason?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },
  {
    question: "Do you experience panic attacks?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },
  {
    question: "Do you feel nervous most of the time?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },
  {
    question: "Do you overthink frequently?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },
  {
    question: "Do you feel fear without reason?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },
  {
    question: "Do you feel restless or on edge?",
    type: "CUSTOM",
    category: "anxiety",
    options: standardOptions()
  },

  // 🔹 Energy (5)
  {
    question: "Do you feel low energy?",
    type: "CUSTOM",
    category: "energy",
    options: standardOptions()
  },
  {
    question: "Do you feel fatigued most of the day?",
    type: "CUSTOM",
    category: "energy",
    options: standardOptions()
  },
  {
    question: "Do you lack motivation?",
    type: "CUSTOM",
    category: "energy",
    options: standardOptions()
  },
  {
    question: "Do daily tasks feel exhausting?",
    type: "CUSTOM",
    category: "energy",
    options: standardOptions()
  },
  {
    question: "Do you feel physically weak?",
    type: "CUSTOM",
    category: "energy",
    options: standardOptions()
  },

  // 🔹 Appetite (5)
  {
    question: "Have you lost appetite?",
    type: "CUSTOM",
    category: "appetite",
    options: severityOptions()
  },
  {
    question: "Do you overeat frequently?",
    type: "CUSTOM",
    category: "appetite",
    options: severityOptions()
  },
  {
    question: "Do you skip meals often?",
    type: "CUSTOM",
    category: "appetite",
    options: standardOptions()
  },
  {
    question: "Do you feel no interest in food?",
    type: "CUSTOM",
    category: "appetite",
    options: standardOptions()
  },
  {
    question: "Do you have irregular eating patterns?",
    type: "CUSTOM",
    category: "appetite",
    options: standardOptions()
  },

  // 🔹 Social (5)
  {
    question: "Do you avoid social interaction?",
    type: "CUSTOM",
    category: "social",
    options: standardOptions()
  },
  {
    question: "Do you isolate yourself?",
    type: "CUSTOM",
    category: "social",
    options: standardOptions()
  },
  {
    question: "Do you feel disconnected from others?",
    type: "CUSTOM",
    category: "social",
    options: standardOptions()
  },
  {
    question: "Do you avoid talking to family?",
    type: "CUSTOM",
    category: "social",
    options: standardOptions()
  },
  {
    question: "Do you feel lonely?",
    type: "CUSTOM",
    category: "social",
    options: standardOptions()
  },

  // 🔹 Thoughts (6)
  {
    question: "Do you have negative thoughts frequently?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  },
  {
    question: "Do you feel hopeless about future?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  },
  {
    question: "Do you feel worthless?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  },
  {
    question: "Do you feel guilty often?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  },
  {
    question: "Do you struggle to focus?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  },
  {
    question: "Do you feel life has no meaning?",
    type: "CUSTOM",
    category: "thoughts",
    options: standardOptions()
  }

];

// 🔹 reusable options
function standardOptions() {
  return [
    { text: "Never", score: 0 },
    { text: "Sometimes", score: 1 },
    { text: "Often", score: 2 },
    { text: "Always", score: 3 }
  ];
}

function severityOptions() {
  return [
    { text: "Normal", score: 0 },
    { text: "Slight issue", score: 1 },
    { text: "Moderate issue", score: 2 },
    { text: "Severe issue", score: 3 }
  ];
}

export default questions;