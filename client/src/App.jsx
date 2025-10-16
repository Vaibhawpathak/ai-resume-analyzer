import React, { useState } from "react";

function App() {
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim() && !file) {
      alert("Please paste resume text or upload a file!");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resumeText);
    formData.append("jobDescription", jobDesc);
    if (file) formData.append("resumeFile", file);

    try {
      const response = await fetch("http://localhost:4000/analyze", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Resume Analyzer</h1>

      <textarea
        placeholder="Paste your resume text here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        style={{ width: "100%", height: "150px", marginBottom: "10px" }}
      />

      <p>OR upload a resume file (PDF/TXT/DOCX)</p>
      <input
        type="file"
        accept=".pdf,.txt,.doc,.docx"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: "10px" }}
      />

      <textarea
        placeholder="Paste the job description here (optional)..."
        value={jobDesc}
        onChange={(e) => setJobDesc(e.target.value)}
        style={{ width: "100%", height: "100px", marginBottom: "10px" }}
      />

      <button onClick={handleAnalyze} style={{ padding: "10px 20px" }}>
        Analyze
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h2>AI Suggestions</h2>
          <p><strong>Score:</strong> {result.score}%</p>
          <p><strong>Job Description:</strong> {result.jobDescription}</p>
          <ul>
            {result.suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
