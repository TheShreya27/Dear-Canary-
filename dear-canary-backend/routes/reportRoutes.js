import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  generateWeeklyReport,
  getMyReports,
  getReportById,
  getPatientReportByAppointment,
} from "../controllers/reportController.js";

const router = express.Router();

router.post("/generate", protect, generateWeeklyReport);
router.get("/", protect, getMyReports);
router.get("/appointment/:appointmentId", protect, getPatientReportByAppointment);
router.get("/:id", protect, getReportById);

export default router;
