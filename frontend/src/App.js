import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/resume/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>📄 AI Resume Analyzer</h1>
        <p className="subtitle">
          Upload your resume and get skill analysis & job matching scores.
        </p>

      <input type="file" className="file-input" onChange={(e) => setFile(e.target.files[0])} />

        <button className="upload-btn" onClick={handleUpload}>
          Analyze Resume
        </button>

      {result && (
          <div className="result-card">
            <h2>Analysis Result</h2>

            <div className="info-box">
              <p>
                <strong>📁 File:</strong> {result.fileName}
              </p>

              <p>
                <strong>⭐ Resume Score:</strong> {result.score}
              </p>

              <p>
                <strong>🛠 Skills:</strong> {result.skills}
              </p>
            </div>

            {result.job_matches && (
              <>
                <h3>🎯 Job Match Scores</h3>

                {Object.entries(result.job_matches).map(([job, score]) => (
                  <div key={job} className="job-match">
                    <div className="job-header">
                      <span>{job}</span>
                      <span>{score}%</span>
                    </div>

                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${score}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </>
            )}
            </div>
          )}
        </div>

    </div>
  );
}

export default App;