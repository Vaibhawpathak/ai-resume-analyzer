const express = require("express");
const cors = require("cors");
const fileUpload = require("express-fileupload"); // file upload support
const fs = require("fs");
const pdfParse = require("pdf-parse"); // PDF parsing (install: npm i pdf-parse)

const app = express();
const PORT = 4000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(fileUpload());

// Helper to extract text from PDF
async function extractText(file) {
  if (file.mimetype === "application/pdf") {
    const data = await pdfParse(file.data);
    return data.text;
  } else {
    return file.data.toString("utf-8");
  }
}

// Analyze route
app.post("/analyze", async (req, res) => {
  try {
    let resumeText = req.body.resume || "";

    // If file uploaded
    if (req.files && req.files.resumeFile) {
      const fileText = await extractText(req.files.resumeFile);
      resumeText += "\n" + fileText;
    }

    const jobDescription = req.body.jobDescription || "";

    if (!resumeText.trim()) {
      return res.status(400).json({ error: "Resume is required!" });
    }

    // Dummy AI logic (replace with OpenAI API call)
    const score = Math.floor(Math.random() * 100) + 1;
    const suggestions = ["Use action verbs", "Highlight relevant skills", "Check formatting"];

    res.json({
      score,
      suggestions,
      jobDescription: jobDescription || "Not provided",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
