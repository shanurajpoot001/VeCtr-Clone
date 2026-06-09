import mongoose from 'mongoose';

const crewRequestSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    workEmail: { type: String, required: true, trim: true, lowercase: true },
    contactNumber: { type: String, trim: true, default: '' },
    industry: {
      type: String,
      required: true,
      enum: ['Nuclear', 'Gas', 'Data Centers', 'Semiconductors', 'Other'],
    },
  },
  { timestamps: true }
);

export default mongoose.model('CrewRequest', crewRequestSchema);
