import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
  getDoctors,
  getDoctorById,
  getBookedSlots,
  bookAppointment,
  getUserAppointments,
  cancelAppointment,
  completeAppointment,
  sendMessage,
  getMessages,
  getAppointmentPrescription,
  saveAppointmentPrescription,
  getMyPrescriptions,
} from '../controllers/doctorController.js';

const router = express.Router();

// Doctor listing & detail
router.get('/', getDoctors);
router.get('/:id/booked-slots', getBookedSlots);
router.get('/:id', getDoctorById);

// Booking
router.post('/:id/book', protect, bookAppointment);

// Appointments
router.get('/appointments/mine', protect, getUserAppointments);
router.patch('/appointments/:id/cancel', protect, cancelAppointment);
router.patch('/appointments/:id/complete', protect, completeAppointment);

// E-Prescriptions & Clinical Notes
router.get('/prescriptions/mine', protect, getMyPrescriptions);
router.get('/appointments/:id/prescription', protect, getAppointmentPrescription);
router.post('/appointments/:id/prescription', protect, saveAppointmentPrescription);

// Messaging
router.post('/appointments/:id/message', protect, sendMessage);
router.get('/appointments/:id/messages', protect, getMessages);

export default router;
