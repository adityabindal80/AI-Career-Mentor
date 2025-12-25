import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  
  // ✅ Basic details
  skills: { type: [String], default: [] },
  education: { type: String, default: "" },
  interests: { type: [String], default: [] },
  goal: { type: String, default: "" },

  // ✅ Resume upload info
  resume: {
    fileName: { type: String },
    fileUrl: { type: String },
    parsedText: { type: String },
    extractedSkills: { type: [String], default: [] },
  },

  // ✅ AI-generated recommendations (optional)
  recommendations: {
    suggestedRoles: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] },
    courses: { type: [Object], default: [] },
  }
}, { timestamps: true });

export default mongoose.model("Profile", profileSchema);
