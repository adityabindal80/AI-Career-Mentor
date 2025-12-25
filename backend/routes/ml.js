import express from "express";
import multer from "multer";
import axios from "axios";
import FormData from "form-data";
import fs from "fs";

const router = express.Router();

// ✅ Flask runs on 5001 (after fix)
const FLASK_URL = "http://127.0.0.1:5001";

// Multer upload folder
const upload = multer({ dest: "uploads/" });

/**
 * ✅ Resume Analyzer (optional route)
 * Frontend must send: FormData with key "resume"
 */
router.post("/analyze_resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded. Send with key: resume" });
    }

    const formData = new FormData();
    formData.append("resume", fs.createReadStream(req.file.path));

    // ✅ Flask has /parse_resume
    const response = await axios.post(
      `${FLASK_URL}/parse_resume`,
      formData,
      { headers: formData.getHeaders() }
    );

    return res.json(response.data);
  } catch (error) {
    console.error("❌ Resume ML error:", error.message);
    return res.status(500).json({ msg: "ML analysis failed", error: error.message });
  }
});

// ✅ Job Prediction
router.post("/predict_job", async (req, res) => {
  try {
    const response = await axios.post(
      `${FLASK_URL}/predict_job`,
      req.body
    );
    return res.json(response.data);
  } catch (error) {
    console.error("❌ Error connecting to Flask:", error.message);
    return res.status(500).json({ msg: "ML service unavailable" });
  }
});

// ✅ Skill Recommendation
router.post("/recommend_skill", async (req, res) => {
  try {
    const response = await axios.post(
      `${FLASK_URL}/recommend_skill`,
      req.body
    );
    return res.json(response.data);
  } catch (error) {
    console.error("❌ Error connecting to Flask:", error.message);
    return res.status(500).json({ msg: "ML service unavailable" });
  }
});

export default router;
