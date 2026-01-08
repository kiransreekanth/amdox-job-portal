import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true
  },
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  candidateName: {
    type: String,
    required: [true, "Name is required"]
  },
  candidateEmail: {
    type: String,
    required: [true, "Email is required"]
  },
  candidatePhone: {
    type: String,
    required: [true, "Phone number is required"]
  },
  resume: {
    type: String, // URL or file path
    required: [true, "Resume is required"]
  },
  coverLetter: {
    type: String,
    required: [true, "Cover letter is required"]
  },
  experience: {
    type: String
  },
  currentCompany: {
    type: String
  },
  expectedSalary: {
    type: String
  },
  noticePeriod: {
    type: String
  },
  status: {
    type: String,
    enum: ['applied', 'under_review', 'shortlisted', 'rejected', 'accepted'],
    default: 'applied'
  }
}, {
  timestamps: true
});

// Index for faster queries
applicationSchema.index({ job: 1, candidate: 1 });
applicationSchema.index({ status: 1 });

// Prevent duplicate applications
applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

export default mongoose.model("Application", applicationSchema);