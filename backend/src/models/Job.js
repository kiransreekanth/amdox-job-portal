import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, 'Job title is required'],
    trim: true
  },
  company: { 
    type: String, 
    required: [true, 'Company name is required'],
    trim: true
  },
  location: { 
    type: String, 
    required: [true, 'Location is required'],
    trim: true
  },
  salary: {
    type: String,
    required: [true, 'Salary range is required'],
    trim: true
  },
  experience: {
    type: String,
    required: [true, 'Experience requirement is required'],
    trim: true
  },
  type: { 
    type: String, 
    enum: ["full-time", "part-time", "internship", "contract"], 
    default: "full-time" 
  },
  skills: [{
    type: String,
    trim: true
  }],
  description: { 
    type: String, 
    required: [true, 'Job description is required']
  },
  deadline: {
    type: Date,
    required: [true, 'Application deadline is required']
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'draft'],
    default: 'active'
  },
  postedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  }
}, { 
  timestamps: true 
});

// Index for better search performance
jobSchema.index({ title: 'text', company: 'text', description: 'text' });
jobSchema.index({ location: 1, type: 1, status: 1 });

export default mongoose.model("Job", jobSchema);