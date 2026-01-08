import Application from "../models/Application.js";
import Job from "../models/Job.js";

// Submit a job application
export const createApplication = async (req, res) => {
  try {
    const { 
      jobId, 
      candidateName, 
      candidateEmail, 
      candidatePhone, 
      resume, 
      coverLetter,
      experience,
      currentCompany,
      expectedSalary,
      noticePeriod
    } = req.body;

    // Validation
    if (!jobId || !candidateName || !candidateEmail || !candidatePhone || !resume || !coverLetter) {
      return res.status(400).json({ 
        message: "Please provide all required fields" 
      });
    }

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      candidate: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({ 
        message: "You have already applied for this job" 
      });
    }

    // Create application
    const application = await Application.create({
      job: jobId,
      candidate: req.user.id,
      candidateName,
      candidateEmail,
      candidatePhone,
      resume,
      coverLetter,
      experience,
      currentCompany,
      expectedSalary,
      noticePeriod,
      status: 'applied'
    });

    // Populate job and candidate details
    await application.populate('job', 'title company location');
    await application.populate('candidate', 'name email');

    res.status(201).json({
      message: "Application submitted successfully",
      application
    });
  } catch (error) {
    console.error("Create application error:", error);
    
    // Handle duplicate application error
    if (error.code === 11000) {
      return res.status(400).json({ 
        message: "You have already applied for this job" 
      });
    }
    
    res.status(500).json({ 
      message: "Error submitting application", 
      error: error.message 
    });
  }
};

// Get all applications by current user (candidate)
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user.id })
      .populate('job', 'title company location salary type status')
      .sort({ createdAt: -1 });

    res.json({
      applications,
      count: applications.length
    });
  } catch (error) {
    console.error("Get applications error:", error);
    res.status(500).json({ 
      message: "Error fetching applications", 
      error: error.message 
    });
  }
};

// Check if user has applied to a specific job
export const checkApplicationStatus = async (req, res) => {
  try {
    const { jobId } = req.params;

    const application = await Application.findOne({
      job: jobId,
      candidate: req.user.id
    });

    res.json({
      hasApplied: !!application,
      application: application || null
    });
  } catch (error) {
    console.error("Check application error:", error);
    res.status(500).json({ 
      message: "Error checking application status", 
      error: error.message 
    });
  }
};

// Get all applications for a specific job (for recruiters)
export const getJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if job exists and user owns it
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Only job owner or admin can see applications
    if (job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        message: "Not authorized to view these applications" 
      });
    }

    const applications = await Application.find({ job: jobId })
      .populate('candidate', 'name email')
      .sort({ createdAt: -1 });

    res.json({
      applications,
      count: applications.length
    });
  } catch (error) {
    console.error("Get job applications error:", error);
    res.status(500).json({ 
      message: "Error fetching applications", 
      error: error.message 
    });
  }
};

// Update application status (for recruiters)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['applied', 'under_review', 'shortlisted', 'rejected', 'accepted'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: "Invalid status" 
      });
    }

    const application = await Application.findById(id).populate('job');
    
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Only job owner or admin can update status
    if (application.job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ 
        message: "Not authorized to update this application" 
      });
    }

    application.status = status;
    await application.save();

    res.json({
      message: "Application status updated successfully",
      application
    });
  } catch (error) {
    console.error("Update application error:", error);
    res.status(500).json({ 
      message: "Error updating application", 
      error: error.message 
    });
  }
};

// Get single application details
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    const application = await Application.findById(id)
      .populate('job', 'title company location salary type')
      .populate('candidate', 'name email');

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Only application owner, job owner, or admin can view
    const isOwner = application.candidate._id.toString() === req.user.id;
    const isJobOwner = application.job.postedBy?.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isJobOwner && !isAdmin) {
      return res.status(403).json({ 
        message: "Not authorized to view this application" 
      });
    }

    res.json({ application });
  } catch (error) {
    console.error("Get application error:", error);
    res.status(500).json({ 
      message: "Error fetching application", 
      error: error.message 
    });
  }
};