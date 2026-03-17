import React, { useState } from "react";
import { Link } from "react-router-dom";

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);
  const [length, setLength] = useState(16);

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setPassword(pass);
    setCopied(false);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Password Generator</h2>
        <p>Generate strong, secure passwords instantly. Click to copy.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <label style={{ fontSize: "14px", fontWeight: 600, color: "#475569", whiteSpace: "nowrap" }}>
            Length: {length}
          </label>
          <input
            type="range"
            min="8"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            style={{ flex: 1, accentColor: "#2563eb" }}
          />
        </div>

        <button className="btn-primary" onClick={generatePassword}>
          ⚡ Generate Password
        </button>

        {password && (
          <div className="password-display">
            <span className="password-text">{password}</span>
            <button className="btn-copy" onClick={copyPassword}>
              {copied ? "✓ Copied!" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PasswordGenerator;
