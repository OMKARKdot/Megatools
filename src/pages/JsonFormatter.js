import React, { useState } from "react";
import { Link } from "react-router-dom";

function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState(false);

  const formatJSON = () => {
    try {
      const formatted = JSON.stringify(JSON.parse(input), null, 2);
      setOutput(formatted);
      setError(false);
    } catch {
      setOutput("⚠ Invalid JSON — please check your syntax and try again.");
      setError(true);
    }
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    setError(false);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>JSON Formatter</h2>
        <p>Paste your JSON below to beautify and validate it instantly.</p>
      </div>

      <div className="tool-card-container">
        <textarea
          placeholder='Paste your JSON here, e.g. {"name": "John", "age": 30}'
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
          <button className="btn-primary" onClick={formatJSON}>
            ✨ Format JSON
          </button>
          {input && (
            <button className="btn-copy" onClick={clearAll}>
              Clear
            </button>
          )}
        </div>

        {output && (
          <div className="result-box" style={{ marginTop: "24px" }}>
            <h3>{error ? "Error" : "Formatted Output"}</h3>
            <pre style={{ color: error ? "#dc2626" : "#1e293b" }}>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default JsonFormatter;
