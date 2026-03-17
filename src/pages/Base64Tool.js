import React, { useState } from "react";
import { Link } from "react-router-dom";

function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");

  const handleConvert = () => {
    try {
      if (mode === "encode") {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch {
      setOutput("⚠ Invalid input — could not decode.");
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Base64 Encoder / Decoder</h2>
        <p>Encode text to Base64 or decode Base64 back to plain text.</p>
      </div>

      <div className="tool-card-container">
        <div className="toggle-group">
          <button
            className={`toggle-btn ${mode === "encode" ? "active" : ""}`}
            onClick={() => { setMode("encode"); setOutput(""); }}
          >
            Encode
          </button>
          <button
            className={`toggle-btn ${mode === "decode" ? "active" : ""}`}
            onClick={() => { setMode("decode"); setOutput(""); }}
          >
            Decode
          </button>
        </div>

        <textarea
          placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 string to decode..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div style={{ marginTop: "16px" }}>
          <button className="btn-primary" onClick={handleConvert}>
            {mode === "encode" ? "🔒 Encode" : "🔓 Decode"}
          </button>
        </div>

        {output && (
          <div className="result-box" style={{ marginTop: "24px" }}>
            <h3>Result</h3>
            <pre>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default Base64Tool;
