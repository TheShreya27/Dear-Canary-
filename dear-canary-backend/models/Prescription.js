import mongoose from 'mongoose';

const prescriptionSchema = new mongoose.Schema(
  {
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    doctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Doctor',
      required: true,
    },
    rxNumber: {
      type: String,
      required: true,
      unique: true,
    },
    diagnosis: {
      type: String,
      default: 'Postpartum Emotional Distress & Circadian Sleep Disruption',
    },
    epdsScoreRef: {
      type: Number,
      default: 12,
    },
    medications: [
      {
        name: { type: String, required: true },
        dosage: { type: String, required: true },
        frequency: { type: String, required: true },
        duration: { type: String, required: true },
        instructions: { type: String, default: 'Take with water after meal' },
        breastfeedingSafe: { type: Boolean, default: true },
      },
    ],
    therapyPlan: [String],
    lifestyleDirectives: [String],
    dietaryNotes: String,
    followUpIn: {
      type: String,
      default: '14 Days (Telehealth)',
    },
    doctorNotes: String,
    signatureTimestamp: {
      type: Date,
      default: Date.now,
    },
    licenseNumber: {
      type: String,
      default: 'MCI-PERI-89421',
    },
  },
  { timestamps: true }
);

const Prescription = mongoose.model('Prescription', prescriptionSchema);

export default Prescription;
