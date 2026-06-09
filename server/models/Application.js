import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: '' },
    trade: { type: String, required: true, trim: true },
    experience: { type: String, required: true, trim: true },
    certifications: { type: String, trim: true, default: '' },
    availability: {
      type: String,
      required: true,
      enum: ['Immediately', 'Within 30 days', 'Within 3 months', 'Future'],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Application', applicationSchema);
