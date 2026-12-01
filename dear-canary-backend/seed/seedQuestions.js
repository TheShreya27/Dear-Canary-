import mongoose from "mongoose";
import dotenv from "dotenv";
import Question from "../models/question.js";
import questions from "./questions.js";

dotenv.config();

// connect DB
await mongoose.connect(process.env.MONGO_URI);

// clear old questions (optional)
await Question.deleteMany();

// insert all questions
await Question.insertMany(questions);

console.log("✅ Questions inserted successfully");

process.exit();