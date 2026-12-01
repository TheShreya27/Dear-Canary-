import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

// Auto-sync uploaded mockup asset to frontend public directory (local dev only)
if (!process.env.VERCEL) {
  try {
    const directMotherBaby = "C:/Users/shreya bajpai/.gemini/antigravity/brain/005afd44-b275-430b-a90b-ac53ab78b519/.user_uploaded/media_1795248611067_d23eb0f9.jpg";
    const sourceImg2 = "C:/Users/shreya bajpai/.gemini/antigravity/brain/005afd44-b275-430b-a90b-ac53ab78b519/.user_uploaded/media_1795248246627_92d92a79.jpg";
    const publicDir = "c:/Users/shreya bajpai/Desktop/Dear Canary/dear-canary-frontend/public";
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    if (fs.existsSync(directMotherBaby)) {
      fs.copyFileSync(directMotherBaby, path.join(publicDir, "mother-baby.jpg"));
    }
    if (fs.existsSync(sourceImg2)) {
      fs.copyFileSync(sourceImg2, path.join(publicDir, "logo-hd.jpg"));
    }
  } catch (e) {
    console.log("Image copy note:", e.message);
  }
}

import connectDB from "./config/db.js";
import { seedDatabase } from "./seedData.js";

let seeded = false;
const ensureDBAndSeed = async () => {
  const conn = await connectDB();
  if (conn && !seeded) {
    seeded = true;
    await seedDatabase();
  }
};

ensureDBAndSeed();
import userRoutes from "./routes/authRoutes.js";
import moodRoutes from "./routes/moodRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import answerRoutes from "./routes/answerRoutes.js";
import todoRoutes from "./routes/todoRoutes.js";
import doctorRoutes from "./routes/doctorRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import communityRoutes from "./routes/communityRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Ensure MongoDB connection is ready on serverless cold starts
app.use(async (req, res, next) => {
  await ensureDBAndSeed();
  next();
});

// Test / Health routes
app.get("/", (req, res) => {
  res.send("Dear Canary Backend Running 🚀");
});
app.get("/api", (req, res) => {
  res.json({ status: "ok", message: "Dear Canary API Running 🚀" });
});
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Dear Canary API Running 🚀" });
});

app.use("/api/users", userRoutes);
app.use("/api/moods", moodRoutes); 
app.use("/api/questions", questionRoutes);
app.use("/api/answers", answerRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/ai", aiRoutes);

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;