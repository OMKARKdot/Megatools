import React, { useState } from "react";
import { Link } from "react-router-dom";

function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    try {
      if (mode === "encode") {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(decodeURIComponent(input));
      }
    } catch {
      setOutput("⚠ Invalid input — could not decode.");
    }
  };

  const copyResult = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>URL Encoder / Decoder</h2>
        <p>Encode or decode URL components for safe use in web addresses.</p>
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
          placeholder={mode === "encode" ? "Enter URL or text to encode..." : "Enter encoded URL to decode..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <div style={{ marginTop: "16px" }}>
          <button className="btn-primary" onClick={handleConvert}>
            {mode === "encode" ? "🔗 Encode URL" : "🔓 Decode URL"}
          </button>
        </div>

        {output && (
          <div className="result-box" style={{ marginTop: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3>Result</h3>
              <button className="btn-copy" onClick={copyResult}>
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>
            <pre>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default UrlEncoder;
