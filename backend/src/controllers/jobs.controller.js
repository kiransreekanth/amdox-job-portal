import Job from "../models/Job.js";

export const createJob = async (req, res) => {
  try {
    const { title, company, location, salary, experience, type, skills, description, deadline } = req.body;

    // Validation
    if (!title || !company || !location || !salary || !experience || !description || !deadline) {
      return res.status(400).json({ 
        message: "Please provide all required fields" 
      });
    }

    // Parse skills - handle both comma-separated string and array
    let parsedSkills = [];
    if (skills) {
      if (typeof skills === 'string') {
        parsedSkills = skills.split(',').map(skill => skill.trim()).filter(skill => skill);
      } else if (Array.isArray(skills)) {
        parsedSkills = skills.map(skill => skill.trim()).filter(skill => skill);
      }
    }

    // Create job
    const job = await Job.create({
      title,
      company,
      location,
      salary,
      experience,
      type: type || 'full-time',
      skills: parsedSkills,
      description,
      deadline: new Date(deadline),
      postedBy: req.user.id
    });

    res.status(201).json({ 
      message: "Job posted successfully",
      job 
    });
  } catch (error) {
    console.error("Create job error:", error);
    res.status(500).json({ 
      message: "Error creating job", 
      error: error.message 
    });
  }
};

export const listJobs = async (req, res) => {
  try {
    const { search, location, type, experience } = req.query;
    
    let filter = { status: 'active' };
    
    // Search filter
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    // Location filter
    if (location && location !== 'All') {
      filter.location = { $regex: location, $options: 'i' };
    }
    
    // Job type filter
    if (type && type !== 'All') {
      filter.type = type.toLowerCase();
    }
    
    // Experience filter
    if (experience && experience !== 'All') {
      filter.experience = { $regex: experience, $options: 'i' };
    }
    
    const jobs = await Job.find(filter)
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.json({ 
      jobs,
      count: jobs.length 
    });
  } catch (error) {
    console.error("List jobs error:", error);
    res.status(500).json({ 
      message: "Error fetching jobs", 
      error: error.message 
    });
  }
};

export const getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'name email');
    
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    res.json({ job });
  } catch (error) {
    console.error("Get job error:", error);
    res.status(500).json({ 
      message: "Error fetching job", 
      error: error.message 
    });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    // Parse skills if provided
    if (req.body.skills) {
      if (typeof req.body.skills === 'string') {
        req.body.skills = req.body.skills.split(',').map(skill => skill.trim()).filter(skill => skill);
      }
    }
    
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    res.json({ 
      message: "Job updated successfully",
      job: updatedJob 
    });
  } catch (error) {
    console.error("Update job error:", error);
    res.status(500).json({ 
      message: "Error updating job", 
      error: error.message 
    });
  }
};

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    await Job.findByIdAndDelete(req.params.id);
    
    res.json({ 
      ok: true,
      message: "Job deleted successfully" 
    });
  } catch (error) {
    console.error("Delete job error:", error);
    res.status(500).json({ 
      message: "Error deleting job", 
      error: error.message 
    });
  }
};