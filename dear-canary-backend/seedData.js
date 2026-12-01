import mongoose from "mongoose";
import dotenv from "dotenv";
import Doctor from "./models/Doctor.js";
import Question from "./models/question.js";

dotenv.config();

const sampleDoctors = [
  {
    name: "Dr. Sarah Jenkins",
    specialization: "Perinatal Psychiatrist",
    qualifications: ["MD (Psychiatry)", "Fellowship in Maternal Mental Health"],
    hospital: "Grace Women's Health Clinic",
    location: "New York, NY",
    phone: "+1 (555) 234-5678",
    email: "dr.jenkins@gracewomens.org",
    availableDays: ["Monday", "Wednesday", "Friday"],
    consultationFee: 120,
    languages: ["English", "Spanish"],
    bio: "Over 12 years of specialized experience supporting mothers through postpartum depression, anxiety, and early motherhood transitions.",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.9,
    reviewCount: 38,
    isAvailable: true
  },
  {
    name: "Dr. Ananya Sharma",
    specialization: "Clinical Psychologist & Postpartum Counselor",
    qualifications: ["PhD Clinical Psychology", "Licensed CBT Specialist"],
    hospital: "Lotus Mind Wellness Center",
    location: "Chicago, IL",
    phone: "+1 (555) 456-7890",
    email: "ananya.sharma@lotusmind.com",
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    consultationFee: 95,
    languages: ["English", "Hindi"],
    bio: "Passionate about cognitive behavioral therapy (CBT) and compassionate support groups for new mothers experiencing baby blues and PPD.",
    image: "https://images.unsplash.com/photo-1594824813576-0f81d48c3b7a?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.8,
    reviewCount: 45,
    isAvailable: true
  },
  {
    name: "Dr. Emily Carter",
    specialization: "Obstetrician & Maternal Wellness Guide",
    qualifications: ["MD (OB-GYN)", "FACOG"],
    hospital: "St. Jude Mother & Child Care",
    location: "Los Angeles, CA",
    phone: "+1 (555) 678-9012",
    email: "emily.carter@stjudematernal.com",
    availableDays: ["Monday", "Tuesday", "Thursday"],
    consultationFee: 150,
    languages: ["English", "French"],
    bio: "Holistic care addressing both physical recovery after childbirth and psychological well-being for mothers and families.",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 5.0,
    reviewCount: 62,
    isAvailable: true
  },
  {
    name: "Dr. Priya Nair",
    specialization: "Reproductive Psychiatrist",
    qualifications: ["MD (Psychiatry)", "Board Certified Perinatal Specialist"],
    hospital: "Memorial Hermann Women's Center",
    location: "Houston, TX",
    phone: "+1 (555) 345-6789",
    email: "priya.nair@hermannwomens.org",
    availableDays: ["Monday", "Wednesday", "Thursday"],
    consultationFee: 135,
    languages: ["English", "Malayalam", "Tamil"],
    bio: "Specialist in postpartum hormonal fluctuations, pregnancy-related mood disorders, and medication management while breastfeeding.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.9,
    reviewCount: 51,
    isAvailable: true
  },
  {
    name: "Dr. Marcus Vance",
    specialization: "Licensed Marriage & Family Therapist (LMFT)",
    qualifications: ["PsyD Family & Couples Therapy", "Certified PMH-C"],
    hospital: "Pacific Crest Maternal Family Clinic",
    location: "Seattle, WA",
    phone: "+1 (555) 789-0123",
    email: "m.vance@pacificcrestwellness.com",
    availableDays: ["Tuesday", "Wednesday", "Friday"],
    consultationFee: 110,
    languages: ["English"],
    bio: "Dedicated to helping couples navigate postpartum relationship strains, paternal post-baby blues, and maternal bonding challenges.",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.8,
    reviewCount: 39,
    isAvailable: true
  },
  {
    name: "Dr. Elena Rostova",
    specialization: "Postpartum Neuropsychologist",
    qualifications: ["PhD Neuropsychology", "Member of Postpartum Support International"],
    hospital: "Beacon Hill Mind Institute",
    location: "Boston, MA",
    phone: "+1 (555) 890-1234",
    email: "elena.rostova@beaconmind.org",
    availableDays: ["Monday", "Thursday", "Saturday"],
    consultationFee: 140,
    languages: ["English", "Russian"],
    bio: "Focuses on sleep deprivation, brain fog, and neurochemical rebalancing techniques for new mothers in the fourth trimester.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.9,
    reviewCount: 42,
    isAvailable: true
  },
  {
    name: "Dr. Olivia Taylor",
    specialization: "Certified Nurse-Midwife & Postnatal Coach",
    qualifications: ["MSN", "CNM", "Maternal Mental Health Advocate"],
    hospital: "Piedmont Maternity Care",
    location: "Atlanta, GA",
    phone: "+1 (555) 901-2345",
    email: "olivia.taylor@piedmontmat.org",
    availableDays: ["Wednesday", "Friday", "Sunday"],
    consultationFee: 85,
    languages: ["English"],
    bio: "Warm, gentle care empowering first-time and experienced mothers with recovery routines, pelvic healing, and emotional wellness.",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 5.0,
    reviewCount: 78,
    isAvailable: true
  },
  {
    name: "Dr. Michael Chen",
    specialization: "Cognitive Behavioral Therapist",
    qualifications: ["PhD Clinical Psychology", "Postpartum Anxiety Specialist"],
    hospital: "Bay Area Mind & Wellness",
    location: "San Francisco, CA",
    phone: "+1 (555) 012-3456",
    email: "mchen@baymindwellness.com",
    availableDays: ["Tuesday", "Thursday", "Friday"],
    consultationFee: 125,
    languages: ["English", "Mandarin"],
    bio: "Evidence-based therapy targeting postpartum intrusive thoughts, panic symptoms, and healthy maternal-infant attachment.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.7,
    reviewCount: 34,
    isAvailable: true
  },
  {
    name: "Dr. Fatima Al-Mansoor",
    specialization: "Perinatal Counselor & Doula Wellness Lead",
    qualifications: ["MD Maternal Child Health", "IBCLC Certified"],
    hospital: "Penn Maternal Wellness Alliance",
    location: "Philadelphia, PA",
    phone: "+1 (555) 123-9876",
    email: "fatima.almansoor@pennmat.edu",
    availableDays: ["Monday", "Tuesday", "Saturday"],
    consultationFee: 105,
    languages: ["English", "Arabic"],
    bio: "Combining lactation consultation with perinatal emotional therapy to resolve breastfeeding grief and early motherhood overwhelm.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.9,
    reviewCount: 56,
    isAvailable: true
  },
  {
    name: "Dr. Rebecca Stone",
    specialization: "Integrative Postpartum Physician",
    qualifications: ["MD Internal Medicine", "Fellow in Integrative Maternal Care"],
    hospital: "Rocky Mountain Wellness Center",
    location: "Denver, CO",
    phone: "+1 (555) 654-3210",
    email: "rebecca.stone@rockymountainmat.org",
    availableDays: ["Monday", "Wednesday", "Friday"],
    consultationFee: 130,
    languages: ["English"],
    bio: "Integrates nutritional medicine, mindfulness, and trauma-informed psychotherapy to nurture mothers back to vitality.",
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=400&h=400",
    rating: 4.8,
    reviewCount: 47,
    isAvailable: true
  }
];

const sampleQuestions = [
  {
    question: "I have been able to laugh and see the funny side of things:",
    options: [
      { text: "As much as I always could", score: 0 },
      { text: "Not quite so much now", score: 1 },
      { text: "Definitely not so much now", score: 2 },
      { text: "Not at all", score: 3 }
    ],
    type: "EPDS",
    category: "Anhedonia"
  },
  {
    question: "I have looked forward with enjoyment to things:",
    options: [
      { text: "As much as I ever did", score: 0 },
      { text: "Rather less than I used to", score: 1 },
      { text: "Definitely less than I used to", score: 2 },
      { text: "Hardly at all", score: 3 }
    ],
    type: "EPDS",
    category: "Anhedonia"
  },
  {
    question: "I have blamed myself unnecessarily when things went wrong:",
    options: [
      { text: "Yes, most of the time", score: 3 },
      { text: "Yes, some of the time", score: 2 },
      { text: "Not very often", score: 1 },
      { text: "No, never", score: 0 }
    ],
    type: "EPDS",
    category: "Guilt"
  },
  {
    question: "I have been anxious or worried for no good reason:",
    options: [
      { text: "No, not at all", score: 0 },
      { text: "Hardly ever", score: 1 },
      { text: "Yes, sometimes", score: 2 },
      { text: "Yes, very often", score: 3 }
    ],
    type: "EPDS",
    category: "Anxiety"
  },
  {
    question: "I have felt scared or panicky for no very good reason:",
    options: [
      { text: "Yes, quite a lot", score: 3 },
      { text: "Yes, sometimes", score: 2 },
      { text: "No, not much", score: 1 },
      { text: "No, not at all", score: 0 }
    ],
    type: "EPDS",
    category: "Anxiety"
  },
  {
    question: "Things have been getting on top of me:",
    options: [
      { text: "Yes, most of the time I haven't been able to cope at all", score: 3 },
      { text: "Yes, sometimes I haven't been coping as well as usual", score: 2 },
      { text: "No, most of the time I have coped quite well", score: 1 },
      { text: "No, I have been coping as well as ever", score: 0 }
    ],
    type: "EPDS",
    category: "Coping"
  },
  {
    question: "I have been so unhappy that I have had difficulty sleeping:",
    options: [
      { text: "Yes, most of the time", score: 3 },
      { text: "Yes, sometimes", score: 2 },
      { text: "Not very often", score: 1 },
      { text: "No, not at all", score: 0 }
    ],
    type: "EPDS",
    category: "Sleep"
  },
  {
    question: "I have felt sad or miserable:",
    options: [
      { text: "Yes, most of the time", score: 3 },
      { text: "Yes, quite often", score: 2 },
      { text: "Not very often", score: 1 },
      { text: "No, not at all", score: 0 }
    ],
    type: "EPDS",
    category: "Depression"
  },
  {
    question: "I have been so unhappy that I have been crying:",
    options: [
      { text: "Yes, most of the time", score: 3 },
      { text: "Yes, quite often", score: 2 },
      { text: "Only occasionally", score: 1 },
      { text: "No, never", score: 0 }
    ],
    type: "EPDS",
    category: "Depression"
  },
  {
    question: "The thought of harming myself has occurred to me:",
    options: [
      { text: "Yes, quite often", score: 3 },
      { text: "Sometimes", score: 2 },
      { text: "Hardly ever", score: 1 },
      { text: "Never", score: 0 }
    ],
    type: "EPDS",
    category: "Self-Harm"
  }
];

export const seedDatabase = async () => {
  try {
    // Upsert all 10 doctors so the directory is fully populated with photos
    for (const sample of sampleDoctors) {
      await Doctor.updateOne(
        { name: sample.name },
        { $set: sample },
        { upsert: true }
      );
    }
    console.log("🌸 Seeded and synced all 10 doctors successfully!");

    const questionCount = await Question.countDocuments();
    if (questionCount === 0) {
      await Question.insertMany(sampleQuestions);
      console.log("📋 Seeded official 10-item Edinburgh Postnatal Depression Scale (EPDS) questions!");
    }
  } catch (error) {
    console.error("Error seeding initial data:", error.message);
  }
};
