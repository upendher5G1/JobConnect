import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // Basic account information
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    role: {
      type: String,
      enum: ["jobseeker", "recruiter", "admin"],
      default: "jobseeker"
    },

    profileImage: {
      type: String,
      default: ""
    },

    // Contact information
    phone: {
      type: String,
      default: "",
      trim: true
    },

    location: {
      type: String,
      default: "",
      trim: true
    },

    // Professional information
    headline: {
      type: String,
      default: "",
      maxlength: 150,
      trim: true
    },

    bio: {
      type: String,
      default: "",
      maxlength: 1000,
      trim: true
    },

    skills: {
      type: [String],
      default: []
    },

    // Education details
    education: [
      {
        degree: { type: String, default: "" },
        institution: { type: String, default: "" },
        fieldOfStudy: { type: String, default: "" },
        startYear: { type: Number },
        endYear: { type: Number },
        description: { type: String, default: "" }
      }
    ],

    // Work experience
    experience: [
      {
        company: { type: String, default: "" },
        position: { type: String, default: "" },
        employmentType: { type: String, default: "" },
        startDate: { type: Date },
        endDate: { type: Date },
        currentlyWorking: { type: Boolean, default: false },
        description: { type: String, default: "" }
      }
    ],

    // Resume and professional links
    resume: {
      type: String,
      default: ""
    },

    portfolio: {
      type: String,
      default: ""
    },

    linkedin: {
      type: String,
      default: ""
    },

    github: {
      type: String,
      default: ""
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

export default User;