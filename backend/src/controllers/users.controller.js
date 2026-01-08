import User from "../models/User.js";

// Get user profile by ID
export const getUserProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Allow users to fetch their own profile or any profile if they're admin
    if (req.user.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: "Not authorized to access this profile" 
      });
    }

    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    res.status(200).json({ 
      success: true, 
      user 
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const {
      name,
      email,
      phone,
      location,
      bio,
      skills,
      experience,
      linkedin,
      github,
      companyName,
      companyWebsite,
    } = req.body;

    // Find user
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    // Check if email is being changed and if it's already taken
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email, _id: { $ne: userId } });
      if (emailExists) {
        return res.status(400).json({ 
          success: false, 
          message: "Email already in use" 
        });
      }
    }

    // Update fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;
    if (skills !== undefined) user.skills = skills;
    if (experience !== undefined) user.experience = experience;
    if (linkedin !== undefined) user.linkedin = linkedin;
    if (github !== undefined) user.github = github;
    
    // Recruiter-specific fields
    if (user.role === 'recruiter' || user.role === 'admin') {
      if (companyName) user.companyName = companyName;
      if (companyWebsite !== undefined) user.companyWebsite = companyWebsite;
    }

    await user.save();

    // Return updated user without password
    const updatedUser = user.toJSON();

    res.status(200).json({ 
      success: true, 
      message: "Profile updated successfully",
      user: updatedUser 
    });
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error" 
    });
  }
};