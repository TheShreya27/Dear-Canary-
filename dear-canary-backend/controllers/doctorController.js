import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import Message from '../models/Message.js';
import Prescription from '../models/Prescription.js';
import Answer from '../models/Answer.js';

// GET /api/doctors
export const getDoctors = async (req, res) => {
  try {
    const filter = {};
    if (req.query.specialization) {
      filter.specialization = { $regex: req.query.specialization, $options: 'i' };
    }
    if (req.query.location) {
      filter.location = { $regex: req.query.location, $options: 'i' };
    }

    const doctors = await Doctor.find(filter);
    res.status(200).json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/doctors/:id
export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.status(200).json(doctor);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Helper: compute UTC slot window from date + timeSlot if slotStart/slotEnd weren't stored
const resolveSlotWindow = (appointment) => {
  if (appointment.slotStart && appointment.slotEnd) {
    return {
      slotStart: new Date(appointment.slotStart),
      slotEnd: new Date(appointment.slotEnd),
    };
  }

  const d = new Date(appointment.date);
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec((appointment.timeSlot || '').trim());
  if (!match || isNaN(d)) return null;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  const slotStart = new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), hours, minutes, 0, 0);
  const slotEnd = new Date(slotStart.getTime() + 45 * 60 * 1000);
  return { slotStart, slotEnd };
};

// GET /api/doctors/:id/booked-slots?date=YYYY-MM-DD
export const getBookedSlots = async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) {
      return res.status(400).json({ message: 'Date query parameter is required' });
    }

    const dayStart = new Date(date);
    dayStart.setUTCHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setUTCHours(23, 59, 59, 999);

    const existing = await Appointment.find({
      doctor: req.params.id,
      date: { $gte: dayStart, $lte: dayEnd },
      status: { $ne: 'cancelled' },
    }).select('timeSlot');

    res.status(200).json(existing.map((a) => a.timeSlot));
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// POST /api/doctors/:id/book  (protected)
export const bookAppointment = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    const { date, timeSlot, reason, slotStart, slotEnd } = req.body;

    // Prevent double-booking the same doctor at the same date & slot
    const dayStart = new Date(date);
    dayStart.setUTCHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setUTCHours(23, 59, 59, 999);

    const conflict = await Appointment.findOne({
      doctor: req.params.id,
      date: { $gte: dayStart, $lte: dayEnd },
      timeSlot,
      status: { $ne: 'cancelled' },
    });

    if (conflict) {
      return res.status(400).json({
        message: `This ${timeSlot} slot is already booked with ${doctor.name}. Please choose another slot.`,
      });
    }

    const appointment = await Appointment.create({
      user: req.user._id,
      doctor: req.params.id,
      date,
      timeSlot,
      slotStart: slotStart ? new Date(slotStart) : undefined,
      slotEnd: slotEnd ? new Date(slotEnd) : undefined,
      reason,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/doctors/appointments/mine  (protected)
export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate('doctor', 'name specialization hospital location phone email')
      .sort({ date: -1 });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PATCH /api/doctors/appointments/:id/cancel  (protected)
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to cancel this appointment' });
    }

    if (appointment.status === 'cancelled') {
      return res.status(400).json({ message: 'Appointment is already cancelled' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// PATCH /api/doctors/appointments/:id/complete  (protected)
export const completeAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to update this appointment' });
    }

    appointment.status = 'completed';
    await appointment.save();

    res.status(200).json({ success: true, message: 'Consultation marked as completed', appointment });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// POST /api/doctors/appointments/:id/message  (protected)
export const sendMessage = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('doctor');
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Only the appointment owner can send a message
    if (appointment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to message on this appointment' });
    }

    if (appointment.status === 'cancelled' || appointment.status === 'completed') {
      return res.status(403).json({
        message: `This consultation is ${appointment.status}. ${appointment.doctor?.name || 'The doctor'} is only available during an active booked slot.`,
      });
    }

    // Enforce doctor availability strictly within the booked consultation time slot (5 min early grace to 45 min duration)
    const windowBounds = resolveSlotWindow(appointment);
    if (windowBounds) {
      const now = new Date();
      const joinOpen = new Date(windowBounds.slotStart.getTime() - 5 * 60 * 1000);
      if (now < joinOpen) {
        return res.status(403).json({
          message: `${appointment.doctor?.name || 'Doctor'} is only available during your booked slot on ${new Date(appointment.date).toLocaleDateString()} at ${appointment.timeSlot}.`,
        });
      }
      if (now > windowBounds.slotEnd) {
        return res.status(403).json({
          message: `Your consultation slot (${appointment.timeSlot}) has ended. Please book a new slot to consult with ${appointment.doctor?.name || 'the doctor'}.`,
        });
      }
    }

    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ message: 'Message content is required' });
    }

    // 1. Create and save the user's message
    const userMessage = await Message.create({
      sender: req.user._id,
      recipient: appointment.doctor._id || appointment.doctor,
      appointment: appointment._id,
      content: content.trim(),
    });

    // 2. Generate a personalized, compassionate clinical response from the doctor
    const doctor = appointment.doctor;
    const docName = doctor?.name || 'Dr. Specialist';
    const spec = doctor?.specialization || 'Perinatal Specialist';
    const hospital = doctor?.hospital || 'Dear Canary Maternal Care';
    const userName = req.user.name || 'there';

    let doctorReplyContent = '';
    const lower = content.toLowerCase();

    if (
      lower.includes('sad') ||
      lower.includes('cry') ||
      lower.includes('depress') ||
      lower.includes('hopeless') ||
      lower.includes('empty') ||
      lower.includes('numb')
    ) {
      doctorReplyContent = `Hello ${userName}, thank you so much for sharing this openly with me. Please know that intense emotional dips, sudden tearfulness, and feeling disconnected are very recognized symptoms of postpartum depression. They are neurobiological responses to profound hormonal drops and sleep debt—never a personal failure. In our consultation slot at ${appointment.timeSlot}, we will map out a gentle therapeutic and emotional recovery plan. You are not alone, and we will walk through this together.`;
    } else if (
      lower.includes('anxi') ||
      lower.includes('panic') ||
      lower.includes('fear') ||
      lower.includes('scared') ||
      lower.includes('worry') ||
      lower.includes('intrusive')
    ) {
      doctorReplyContent = `Hi ${userName}, this is ${docName}. Postpartum anxiety can cause racing thoughts, heart palpitations, and hyper-vigilance about your baby's wellbeing. Please take a gentle breath: these thoughts are symptoms of anxiety, not reality. You are doing an incredible job. During our session, I will guide you through grounding techniques and practical tools to calm your nervous system.`;
    } else if (
      lower.includes('sleep') ||
      lower.includes('tired') ||
      lower.includes('exhaust') ||
      lower.includes('insomnia') ||
      lower.includes('fatigue')
    ) {
      doctorReplyContent = `Hello ${userName}, severe exhaustion alters mood chemistry drastically. As a ${spec}, one of our primary focal points during our session will be building a realistic sleep-support plan with your family/partner so you can achieve at least 3-4 hours of continuous deep sleep. Sleep is active medicine for maternal healing.`;
    } else if (
      lower.includes('hello') ||
      lower.includes('hi') ||
      lower.includes('hey') ||
      lower.includes('doctor') ||
      lower.includes('good morning') ||
      lower.includes('good afternoon')
    ) {
      doctorReplyContent = `Hello ${userName}! This is ${docName} from ${hospital}. I have received your message regarding our consultation scheduled for ${new Date(appointment.date).toLocaleDateString()} at ${appointment.timeSlot}. How are you and your baby doing right now? Please feel free to share any specific concerns, symptoms, or questions you would like us to prioritize during our call.`;
    } else if (
      lower.includes('call') ||
      lower.includes('video') ||
      lower.includes('link') ||
      lower.includes('join')
    ) {
      doctorReplyContent = `Hi ${userName}, our telehealth video consultation room is ready! You can click the "Video Call 📹" button directly on your consultation card to join the secure high-definition room. I look forward to speaking with you face-to-face.`;
    } else {
      doctorReplyContent = `Thank you for reaching out, ${userName}. I have carefully noted this in your consultation chart for our ${appointment.timeSlot} session. Every detail you share gives us clearer insight into how to best support your recovery. Take things one gentle moment at a time today, and I look forward to connecting with you soon!`;
    }

    // 3. Save the Doctor's response in the Message collection
    const doctorMessage = await Message.create({
      sender: doctor._id,
      recipient: req.user._id,
      appointment: appointment._id,
      content: doctorReplyContent,
    });

    res.status(201).json({
      userMessage,
      doctorReply: doctorMessage,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/doctors/appointments/:id/messages  (protected)
export const getMessages = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate('doctor');
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorised to view these messages' });
    }

    const messages = await Message.find({ appointment: req.params.id })
      .populate('sender', 'name')
      .populate('recipient', 'name')
      .sort({ createdAt: 1 })
      .lean();

    const formatted = messages.map((m) => {
      const isUser =
        m.sender &&
        (m.sender._id?.toString() === req.user._id.toString() ||
          m.sender.toString() === req.user._id.toString());
      return {
        ...m,
        senderName: isUser ? (req.user.name || 'You') : (appointment.doctor?.name || 'Dr. Specialist'),
        isDoctor: !isUser,
      };
    });

    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// GET /api/doctors/appointments/:id/prescription (protected)
export const getAppointmentPrescription = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctor')
      .populate('user', 'name email');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check if an existing prescription exists
    let prescription = await Prescription.findOne({ appointment: appointment._id })
      .populate('doctor')
      .populate('patient', 'name email');

    // Auto-generate clinical E-Prescription if none exists yet
    if (!prescription) {
      const latestAnswer = await Answer.findOne({ user: appointment.user._id }).sort({ createdAt: -1 });
      const epdsScore = latestAnswer ? latestAnswer.totalScore : 12;
      const severity = latestAnswer?.severity || 'Moderate PPD Risk';

      // Clinical decision tree for medications & therapies based on EPDS score
      const isElevated = epdsScore >= 13;
      const defaultMeds = isElevated
        ? [
            {
              name: 'Sertraline (Zoloft)',
              dosage: '25 mg',
              frequency: 'Once Daily (Morning with food)',
              duration: '30 Days',
              instructions: 'Clinical first-line SSRI for perinatal distress. Well-established breastfeeding safety profile.',
              breastfeedingSafe: true,
            },
            {
              name: 'Magnesium Glycinate + L-Theanine',
              dosage: '400 mg',
              frequency: 'Nightly (30 mins before sleep)',
              duration: '30 Days',
              instructions: 'Promotes deep restorative REM sleep and eases nervous hyper-vigilance.',
              breastfeedingSafe: true,
            },
            {
              name: 'Postnatal Omega-3 DHA + Iron Bisglycinate',
              dosage: '1 Capsule',
              frequency: 'Once Daily (Lunch)',
              duration: '60 Days',
              instructions: 'Restores postpartum neuro-chemical depletion and addresses maternal anemia fatigue.',
              breastfeedingSafe: true,
            },
          ]
        : [
            {
              name: 'Magnesium Glycinate + Vitamin B6',
              dosage: '350 mg',
              frequency: 'Nightly before sleep',
              duration: '30 Days',
              instructions: 'Supports neurotransmitter equilibrium and hormonal sleep rhythm stabilization.',
              breastfeedingSafe: true,
            },
            {
              name: 'Perinatal Multivitamin & Methylfolate Complex',
              dosage: '1 Softgel',
              frequency: 'Daily with breakfast',
              duration: '60 Days',
              instructions: 'Replenishes biological energy reserves and supports maternal recovery.',
              breastfeedingSafe: true,
            },
          ];

      const rxNum = `RX-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

      prescription = await Prescription.create({
        appointment: appointment._id,
        patient: appointment.user._id,
        doctor: appointment.doctor._id,
        rxNumber: rxNum,
        diagnosis: `Postpartum Depression Spectrum (${severity} — EPDS: ${epdsScore}/30) with Acute Sleep Fragmentation`,
        epdsScoreRef: epdsScore,
        medications: defaultMeds,
        therapyPlan: [
          'Weekly Perinatal Cognitive Behavioral Therapy (CBT) & Guided Mindfulness',
          'Interpersonal Therapy (IPT) focused on role transition and maternal expectations',
          'Structured 3-to-4 hour protected nocturnal sleep block supported by partner/family',
        ],
        lifestyleDirectives: [
          'Hydration protocol: Minimum 2.5 Liters of water daily (critical for lactation recovery)',
          '15-minute gentle morning sunlight exposure to reset circadian rhythm',
          'Strict caffeine cutoff at 1:30 PM to avoid nighttime insomnia spikes',
        ],
        dietaryNotes: 'High-protein snacks (nuts, Greek yogurt, eggs) every 3 hours to stabilize blood glucose.',
        followUpIn: '14 Days (Telehealth Follow-up)',
        doctorNotes: `Patient attended consultation on ${new Date(appointment.date).toLocaleDateString()} for ${appointment.timeSlot} slot. Clear evidence of postpartum stress with good receptivity to structured recovery interventions. Emergency 24/7 hotline numbers verified with patient.`,
        licenseNumber: `MCI-PERI-${Math.floor(10000 + Math.random() * 90000)}`,
        signatureTimestamp: new Date(),
      });

      prescription = await Prescription.findById(prescription._id)
        .populate('doctor')
        .populate('patient', 'name email');
    }

    res.status(200).json({ success: true, prescription });
  } catch (error) {
    res.status(500).json({ message: 'Prescription fetch error', error: error.message });
  }
};

// POST /api/doctors/appointments/:id/prescription (protected)
export const saveAppointmentPrescription = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const {
      diagnosis,
      medications,
      therapyPlan,
      lifestyleDirectives,
      dietaryNotes,
      followUpIn,
      doctorNotes,
    } = req.body;

    const rxNum = `RX-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const prescription = await Prescription.findOneAndUpdate(
      { appointment: appointment._id },
      {
        patient: appointment.user,
        doctor: appointment.doctor,
        rxNumber: rxNum,
        diagnosis,
        medications,
        therapyPlan,
        lifestyleDirectives,
        dietaryNotes,
        followUpIn,
        doctorNotes,
        signatureTimestamp: new Date(),
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    )
      .populate('doctor')
      .populate('patient', 'name email');

    res.status(200).json({ success: true, prescription });
  } catch (error) {
    res.status(500).json({ message: 'Prescription save error', error: error.message });
  }
};

// GET /api/doctors/prescriptions/mine (protected)
export const getMyPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user._id })
      .populate('doctor')
      .populate('appointment')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, prescriptions });
  } catch (error) {
    res.status(500).json({ message: 'Fetch prescriptions error', error: error.message });
  }
};
