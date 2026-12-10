
import User from "../models/User.js";

// Get logged-in user's profile
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.status(200).json({
      success: true,
      profile: user
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
      error: error.message
    });
  }
};


// Update logged-in user's profile
export const updateMyProfile = async (req, res) => {
  try {
    const {
      name,
      phone,
      location,
      headline,
      bio,
      skills,
      education,
      experience,
      resume,
      portfolio,
      linkedin,
      github,
      profileImage
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Update only the permitted fields
    const allowedFields = {
      name,
      phone,
      location,
      headline,
      bio,
      skills,
      education,
      experience,
      resume,
      portfolio,
      linkedin,
      github,
      profileImage
    };

    Object.entries(allowedFields).forEach(([key, value]) => {
      if (value !== undefined) {
        user[key] = value;
      }
    });

    await user.save();

    const updatedUser = await User.findById(user._id).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      profile: updatedUser
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message
    });
  }
};
