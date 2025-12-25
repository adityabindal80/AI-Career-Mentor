import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import axios from "axios";
import FormData from "form-data";
import Profile from "../models/Profile.js";

const router = express.Router();

// Flask runs on 5001
const FLASK_URL = "http://127.0.0.1:5001";

// -------------------- Helpers --------------------
const toArray = (val) => {
  if (!val) return [];
  if (Array.isArray(val)) return val.map((x) => String(x).trim()).filter(Boolean);

  // if user sends "a, b, c"
  return String(val)
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
};

// -------------------- Multer Config --------------------
const uploadDir = path.join(process.cwd(), "uploads", "resumes");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/\s+/g, "_").replace(/[^\w.-]/g, "");
    cb(null, `${Date.now()}_${Math.round(Math.random() * 1e9)}_${safe}`);
  },
});

const fileFilter = (req, file, cb) => {
  // accept only pdf
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF files are allowed"), false);
};

const upload = multer({ storage, fileFilter });

// -------------------- Routes --------------------

// ✅ CREATE / UPDATE PROFILE
// Frontend calls: POST http://localhost:5000/api/profile
router.post("/", async (req, res) => {
  try {
    const { userId, skills, education, interests, goal } = req.body;

    if (!userId) {
      return res.status(400).json({ msg: "userId is required" });
    }

    const update = {
      userId,
      skills: toArray(skills),
      education: education || "",
      interests: toArray(interests),
      goal: goal || "",
    };

    const profile = await Profile.findOneAndUpdate(
      { userId },
      { $set: update },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.json(profile);
  } catch (err) {
    console.error("❌ POST /api/profile error:", err.message);
    return res.status(500).json({ msg: "Server error" });
  }
});

// ✅ UPLOAD RESUME + SEND TO FLASK PARSER
// Frontend calls: POST http://localhost:5000/api/profile/upload-resume
router.post("/upload-resume", upload.single("resume"), async (req, res) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      // clean uploaded file if userId missing
      if (req.file?.path) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ msg: "userId is required" });
    }

    if (!req.file) {
      return res.status(400).json({ msg: "No resume file uploaded (PDF required)" });
    }

    const filePath = req.file.path;

    // Send file to Flask: /parse_resume
    const formData = new FormData();
    formData.append("resume", fs.createReadStream(filePath), {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    let parsed = { text: "", skills: [], filename: req.file.originalname };

    try {
      const flaskRes = await axios.post(`${FLASK_URL}/parse_resume`, formData, {
        headers: formData.getHeaders(),
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      });

      parsed = flaskRes.data || parsed;
    } catch (flaskErr) {
      console.error("❌ Flask parse_resume error:", flaskErr.message);
      // continue saving resume file info even if parsing fails
    }

    const fileUrl = `/uploads/resumes/${req.file.filename}`;

    const profile = await Profile.findOneAndUpdate(
      { userId },
      {
        $set: {
          userId,
          resume: {
            fileName: parsed.filename || req.file.originalname,
            fileUrl,
            parsedText: parsed.text || "",
            extractedSkills: Array.isArray(parsed.skills) ? parsed.skills : [],
          },
        },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.json({
      msg: "Resume uploaded successfully",
      profile,
    });
  } catch (err) {
    console.error("❌ POST /api/profile/upload-resume error:", err);
    return res.status(500).json({ msg: "Error uploading or parsing resume" });
  }
});

// ✅ GET PROFILE
// Frontend calls: GET http://localhost:5000/api/profile/:id
router.get("/:id", async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.params.id });
    if (!profile) return res.status(404).json({ msg: "Profile not found" });
    return res.json(profile);
  } catch (err) {
    console.error("❌ GET /api/profile/:id error:", err.message);
    return res.status(500).json({ msg: "Server error" });
  }
});

export default router;
