# 🐦 Dear Canary — AI-Integrated Postpartum Depression Prediction & Maternal Recovery Platform

> **"For the mother behind the motherhood."**  
> *An intelligent, AI-integrated full-stack web application revolutionizing maternal mental healthcare. Powered by clinical predictive machine learning, real-time NLP sentiment analysis, 24/7 conversational AI support, and encrypted telehealth video consultations—Dear Canary predicts postpartum depression (PPD) risks early, nurtures holistic recovery, and connects mothers globally in a compassionate community.*

---

## 👩‍💻 Author & Creator
**Author:** **Shreya Bajpai**  
*Maternal Health & Full-Stack Web Development Initiative*

---

##  Complete Technology Stack

### Frontend Architecture
- **React.js 18.2**: Component-based Single Page Application (SPA) utilizing modern hooks (`useState`, `useEffect`, `useRef`, `useContext`, `useParams`, `useNavigate`).
- **Vite 5.0**: Lightning-fast build tool and development server with instant Hot Module Replacement (HMR).
- **Tailwind CSS 3.4**: Utility-first CSS framework customized for a soothing, pastel maternal palette (`#fdf2f8`, `#fdeef3`, `#be185d`, `#db2777`).
- **React Router DOM 6.21**: Declarative client-side routing, nested layouts, and token-verified `ProtectedRoute` route guarding.
- **Axios 1.6**: Promise-based HTTP client equipped with centralized base URLs and automatic JWT authorization interceptors (`api/axios.js`).
- **WebRTC & HTML5 MediaDevices API**: Real-time telehealth video and audio streaming using `navigator.mediaDevices.getUserMedia` for peer-to-physician consultations.
- **HTML5 Canvas 2D Engine**: Native client-side pixel manipulation used for:
  - Real-time border flood-fill background transparency removal.
  - Symmetrical artistic brush-stroke mirroring for artwork.
  - High-DPI close-up logo rendering and transparent background processing.
- **PostCSS & Autoprefixer**: Cross-browser CSS pre-processing and vendor prefixing.

### Backend Architecture
- **Node.js**: Event-driven, asynchronous JavaScript runtime environment.
- **Express.js 4.18**: Modular RESTful API backend structured with clean Controller-Route-Model separation across 8 service domains.
- **MongoDB Atlas & Mongoose 8.0**: Cloud-hosted NoSQL database utilizing strict object modeling, relationships (`ObjectId`, `ref`, `.populate()`), validation, and optimized single-query `$in` batch lookups.
- **JSON Web Tokens (JWT)**: Stateless authentication generating cryptographically signed Bearer tokens for secure session validation.
- **bcryptjs 3.0**: One-way salted password hashing for robust credential protection.
- **CORS (Cross-Origin Resource Sharing)**: Secure multi-origin API access configuration.
- **Dotenv 16.4**: Zero-dependency environment variable isolation.
- **Nodemon 3.0**: Hot-reloading daemon for backend development productivity.

### Machine Learning & Artificial Intelligence Architecture
- **Predictive Logistic Regression Risk Classifier**: Multi-variable maternal regression model (`services/mlPredictorService.js`) trained on clinical risk indicators (EPDS score vectors, sleep debt hours, anxiety index, partner support buffers, and past clinical history) generating probability percentages (0–100%) and Explainable AI (XAI) feature importance breakdowns.
- **Natural Language Processing (NLP) Sentiment & Burnout Analyzer**: Real-time lexical analysis of maternal journal entries, extracting emotional polarity (-1.0 to +1.0), burnout intensity index, and generating personalized Cognitive Behavioral Therapy (CBT) reframes.
- **24/7 Language-Matching Canary AI Conversational Companion**: Real-time perinatal virtual companion featuring automatic bilingual dialect detection and natural language mirroring (English, Hinglish, Hindi), specializing in maternal de-escalation, 4-4-6 guided breathing groundings, non-judgmental active listening, and maternal crisis safety triage. Optional fallback integration with Google Gemini Generative AI.
- **Computer Vision Segmentation**: Dynamic spatial border flood-fill transparency and cleft-axis stroke mirroring engine on HTML5 Canvas.

### Clinical & Research Framework
- **Edinburgh Postnatal Depression Scale (EPDS)**: 10-item clinically validated screening mechanism measuring postpartum emotional states over the past 7 days (scored 0–30 across 4 risk tiers).
- **Telehealth Consultation Engine**: Real-time video interface with live call duration timer, camera/microphone toggle controls, Picture-in-Picture patient preview, and in-call clinical messaging.
- **Clinical Auto-Responder**: Intelligent doctor chat engine that analyzes maternal distress keywords (sadness, panic, insomnia, baby blues) and generates empathetic, medically grounded responses personalized to each physician's specific medical field.

---

##  Key Application Features

### 1.  PPD Screening & Predictive Scoring Engine
- Validated **10-question Edinburgh Postnatal Depression Scale (EPDS)**.
- Real-time score computation (0 to 30) with risk stratification:
  - **Minimal (0–8)**: Normal postpartum emotional adjustment.
  - **Mild (9–12)**: Elevated anxiety / stress; monitoring advised.
  - **Moderate (13–18)**: Likely clinical PPD; consultation recommended.
  - **Severe (19–30)**: High clinical risk; urgent doctor consultation and immediate emergency helplines provided.
- Automated initial database seeding with official EPDS questions (`seedData.js`).
- Seamless retake capability and score history preservation.

### 2.  Telehealth Video Consultations & Live Messaging
- **Doctor Directory**: 10 verified perinatal psychiatrists, clinical psychologists, and OB-GYNs with photos, bios, hospital affiliations, locations, and fees.
- **Search & Filter**: Search doctors by medical specialization or city location.
- **Interactive Video Call Room**:
  - Live doctor stream with animated audio soundwaves and clinical credentials.
  - Patient Picture-in-Picture (PIP) camera preview powered by WebRTC.
  - Mute microphone, camera privacy toggle, call timer (`00:00`), and safe track cleanup upon ending call.
- **Real-Time Doctor Consultation Chat**:
  - Direct messaging within the booked slot.
  - Automated empathetic clinical responses from the doctor tailored to user symptoms.
  - Typing indicator (`"Dr. [Name] is reviewing and typing a response..."`) and live polling every 3.5 seconds.

### 3.  Daily Mood Tracking
- 6 intuitive maternal emotional states: *Happy, Calm, Tired, Anxious, Sad, Overwhelmed*.
- Optional personal reflection notes (e.g., sleep duration, emotional milestones).
- Historical mood logs feeding into weekly analytical reports.

### 4.  Gentle Self-Care & To-Do Checklist
- Daily manageable micro-tasks categorized into:
  -  *Self-Care*
  -  *Medical*
  -  *Gentle Walk / Yoga*
  -  *Reach Out / Family*
  -  *General / Baby*
- Create, toggle completion, delete, and filter by status (*All, Pending, Completed*).

### 5.  Weekly Maternal Health Reports
- One-click holistic synthesis of the past 7 days:
  - Aggregated mood entries and dominant emotional states.
  - Latest EPDS score and severity tier breakdown.
  - Clinical rule-based insights and customized recommendations for the upcoming week.

### 6.  Canary Mothers' Circle (Community Support)
- Safe global community forum where mothers share stories, recovery milestones, and questions.
- **Anonymous Mode**: Option to share vulnerable experiences with complete privacy.
- Interactive likes and supportive comment threads.

### 7.  Dedicated "About PPD" Educational Guide (`/about-ppd`)
- In-depth, compassionate resource covering:
  - What is Postpartum Depression (PPD)?
  - Baby Blues vs. Postpartum Depression vs. Postpartum Psychosis.
  - Common emotional, physical, and behavioral symptoms.
  - Statistical insights (1 in 7 mothers globally; higher prevalence across specific demographics).
  - Biological, psychological, and hormonal risk factors.
  - Evidence-based recovery paths (therapy, medication, support networks).
  - 24/7 Immediate Crisis Helpline directory.

### 8.  Machine Learning PPD Probability & Explainable AI (XAI)
- Multi-variable predictive logistic regression model mapping EPDS scores, nocturnal sleep debt, anxiety hyperarousal, and partner support buffers.
- Outputs an exact PPD probability percentage (0–100%) and color-coded clinical risk tier.
- Interactive variable simulator: lets mothers and physicians slide variables (e.g. increase sleep from 4h to 7h) to preview risk reduction in real time.

### 9.  24/7 Language-Matching Canary AI Maternal Virtual Companion
- **Always-Available Perinatal Support**: Floating conversational companion drawer accessible on every page with real-time responsive interaction.
- **Bilingual & Natural Language Mirroring (Hinglish & English)**:
  - **Dynamic Language Detection**: Analyzes user input in real time to distinguish between English, Romanized Hindi (Hinglish), and Devanagari Hindi.
  - **Contextual Language Mirroring**:
    - When mothers ask in natural Hinglish (e.g., *"tm kaun ho"*, *"kya kar sakte ho"*, *"rona aa raha hai"*, *"neend nahi aa rahi"*), Canary AI automatically replies in warm, empathetic Hinglish with maternal psychology backing.
    - When addressed in English (e.g., *"who are you"*, *"I feel overwhelmed"*, *"what can you do"*), it communicates in clear, compassionate, and clinically grounded English.
- **Specialized Maternal Support Features**:
  - **4-4-6 Guided Calming Breathing**: Quick-access somatic de-escalation protocol to reduce cortisol and relieve hyperarousal during panic or acute distress.
  - **Cognitive Behavioral Therapy (CBT) Reframes**: Empathetic cognitive reframing targeting common postpartum intrusive thoughts (*"bad mom"*, maternal guilt, perceived inadequacy).
  - **Protected Sleep Hygiene Directives**: Practical strategies for protected 3–4 hour nocturnal sleep blocks and partner care delegation.
  - **24/7 Immediate Crisis Safety Triage**: Instant priority escalation providing hotlines (988 Lifeline, PSI 1-800-944-4773, Vandrevala Foundation) whenever self-harm or severe crisis keywords are recognized.

### 10.  Doctor-Accessible Patient Clinical Reports
- **Real-Time Clinical Report Viewer (`/api/reports/appointment/:id`)**: Doctors can review their patient's generated weekly health reports directly within their consultation card and live telehealth video room.
- Synthesizes latest EPDS scores, dominant 7-day mood reflections, behavioral logs, and targeted medical recommendations into an encrypted clinical summary.
- One-click print / export for hospital records and psychiatric consultation notes.

### 11. Digital E-Prescriptions & Physician Clinical Notes
- **Official Digital Rx Issuance (`/api/doctors/appointments/:id/prescription`)**: Specialists can issue structured, verified digital medical prescriptions linked to scheduled consultations.
- Comprehensive clinical breakdown covering:
  - **Pharmacotherapy & Nutrient Supplements** with Lactation / Breastfeeding Safety ratings (e.g., Sertraline / Zoloft, Magnesium Glycinate, Postnatal Omega-3 DHA).
  - **Therapy & Behavioral Directives** (Perinatal CBT, Interpersonal Therapy, Protected 4-hour Sleep blocks).
  - **Circadian & Lifestyle Guidelines** (morning sunlight, hydration, caffeine cutoff protocols).
  - **Physician Consultation Notes & Next Follow-Up Schedule**.
  - **Verified Digital Physician Signature Stamp & License Identification**.
- **One-Click Export**: Mothers and physicians can print or save the prescription as an official medical PDF document.

---

##  System Architecture

```mermaid
flowchart TD
    subgraph Client["🖥️ Frontend Client Tier (React 18 + Vite)"]
        UI["Tailwind CSS 3 Soothing UI / SPA Views"]
        WebRTC["WebRTC MediaDevices (Video & Audio)"]
        Canvas["HTML5 Canvas 2D Engine (Alpha Segmentation)"]
        CanaryAI_UI["24/7 Canary AI Floating Companion"]
        ML_UI["ML Explainable AI Risk Simulator (XAI)"]
    end

    subgraph Gateway["🛡️ API Gateway & Security Tier (Node.js + Express)"]
        Router["Express Modular Router (8 RESTful Domains)"]
        AuthGuard["JWT Authentication Guard & bcryptjs"]
        CORS_MW["CORS & Request Body Sanitization"]
    end

    subgraph Engines["🧠 Intelligence & Business Logic Tier"]
        EPDS_Engine["Edinburgh Scoring Engine (EPDS 0-30)"]
        ML_Predictor["Logistic Regression Risk Predictor"]
        NLP_Sentiment["NLP Sentiment & CBT Reframe Engine"]
        CanaryAI_NLU["Language-Matching Canary AI NLU (Bilingual / Hinglish)"]
        Doctor_Bot["Physician Clinical Auto-Responder"]
        Report_Compiler["Longitudinal Weekly Report Compiler"]
        Telehealth_Hub["Telehealth Room & Slot Coordination"]
    end

    subgraph DataTier["🗄️ Database & Storage Tier (MongoDB Atlas)"]
        DB_Users[("Users Collection")]
        DB_Assessments[("EPDS Answers & Scores")]
        DB_Moods[("Daily Mood & Notes")]
        DB_Appointments[("Consultations & Telehealth Slots")]
        DB_Messages[("Doctor-Patient Messages")]
        DB_Reports[("Weekly Clinical Reports")]
        DB_Community[("Canary Circle Posts & Comments")]
    end

    %% Client to Gateway
    UI -->|HTTPS / Axios Requests| Router
    WebRTC -->|Local Camera & Mic Stream| UI
    Canvas -->|Dynamic Image Processing| UI
    CanaryAI_UI -->|Live Chat Stream| Router
    ML_UI -->|Feature Weights Query| Router

    %% Gateway to Logic
    Router --> AuthGuard
    AuthGuard --> CORS_MW
    CORS_MW --> EPDS_Engine
    CORS_MW --> ML_Predictor
    CORS_MW --> NLP_Sentiment
    CORS_MW --> CanaryAI_NLU
    CORS_MW --> Doctor_Bot
    CORS_MW --> Report_Compiler
    CORS_MW --> Telehealth_Hub

    %% Logic to Database
    EPDS_Engine --> DB_Assessments
    ML_Predictor --> DB_Assessments
    NLP_Sentiment --> DB_Moods
    Doctor_Bot --> DB_Messages
    Report_Compiler --> DB_Reports
    Telehealth_Hub --> DB_Appointments
    Report_Compiler -.->|Doctor Report Review| Telehealth_Hub
    AuthGuard --> DB_Users
    Router --> DB_Community
```

---

## 📁 Repository Directory Structure

```
Dear Canary/
├── package.json
├── README.md
├── dear-canary-backend/
│   ├── server.js                      # Central Express server & route mounter
│   ├── seedData.js                    # 10 Doctors & 10 EPDS questions database seeder
│   ├── config/
│   │   └── db.js                      # MongoDB Atlas Mongoose connection
│   ├── middleware/
│   │   └── authMiddleware.js          # JWT Bearer token authentication guard
│   ├── models/
│   │   ├── User.js                    # User account schema with bcrypt
│   │   ├── Mood.js                    # Daily maternal mood tracking
│   │   ├── question.js                # EPDS 10-item question schema
│   │   ├── Answer.js                  # PPD assessment submissions & score
│   │   ├── Todo.js                    # Self-care tasks with categories
│   │   ├── Doctor.js                  # Specialist physician directory
│   │   ├── Appointment.js             # Patient consultations & slots
│   │   ├── Message.js                 # Doctor-patient messaging
│   │   ├── Report.js                  # Weekly compiled maternal reports
│   │   ├── Post.js                    # Community forum posts (anonymous mode)
│   │   └── Comment.js                 # Community post comments
│   ├── controllers/
│   │   ├── authController.js          # Registration, login, profile
│   │   ├── answerController.js        # EPDS scoring & batch lookup
│   │   ├── todoController.js          # CRUD self-care micro-tasks
│   │   ├── doctorController.js        # Directory, booking, telehealth & auto-chat
│   │   ├── reportController.js        # Weekly report compiler
│   │   └── communityController.js     # Circle posts, likes, comments
│   └── routes/
│       ├── authRoutes.js              # /api/users
│       ├── moodRoutes.js              # /api/moods
│       ├── questionRoutes.js          # /api/questions
│       ├── answerRoutes.js            # /api/answers
│       ├── todoRoutes.js              # /api/todos
│       ├── doctorRoutes.js            # /api/doctors
│       ├── reportRoutes.js            # /api/reports
│       └── communityRoutes.js         # /api/community
│
└── dear-canary-frontend/
    ├── public/
    │   ├── mother-baby.jpg            # High-resolution maternal illustration
    │   └── logo-hd.jpg                # High-DPI Dear Canary brand asset
    └── src/
        ├── api/
        │   └── axios.js               # Central Axios client with JWT interceptor
        ├── context/
        │   └── AuthContext.jsx        # Authentication state & localStorage session
        ├── components/
        │   ├── Navbar.jsx             # Navigation bar with DearCanaryLogo & active links
        │   ├── ProtectedRoute.jsx     # Route guard redirecting to /login
        │   ├── DearCanaryLogo.jsx     # High-DPI canvas logo with alpha transparency
        │   └── MotherBabyArtwork.jsx  # Canvas flood-fill transparency & symmetrical heart
        └── pages/
            ├── Login.jsx              # User sign in
            ├── Signup.jsx             # User account creation
            ├── Dashboard.jsx          # Welcome hero, mood tracker, self-care & helplines
            ├── Assessment.jsx         # 10-item EPDS assessment flow & result score
            ├── Todos.jsx              # Self-care micro-task manager with categories
            ├── Doctors.jsx            # Specialist directory, specialization & location search
            ├── DoctorDetail.jsx       # Doctor biography, fees & consultation booking
            ├── Appointments.jsx       # Consultation manager, Telehealth Video Call & chat
            ├── Reports.jsx            # Weekly report generator & recovery charts
            ├── Community.jsx          # Canary Circle stories, anonymous toggle & comments
            └── AboutPPD.jsx           # Educational guide on postpartum depression
```

---

##  How to Run the Application Locally

### 1. Start the Backend Server
```bash
cd "dear-canary-backend"
npm install
npm run dev
```
> The backend connects to MongoDB Atlas, automatically seeds the 10 doctors and EPDS questions, and listens on **http://localhost:5000**.

### 2. Start the Frontend Application
In a separate terminal:
```bash
cd "dear-canary-frontend"
npm install
npm run dev
```
> The Vite development server launches at **http://localhost:3000** (or active port).

---

##  License & Attribution
Developed with care by **Shreya Bajpai** for mothers navigating the sacred, vulnerable journey of postpartum recovery.  
*Clinical questions adapted from the Edinburgh Postnatal Depression Scale (EPDS) by Cox, J.L., Holden, J.M., and Sagovsky, R. (1987).*
