import React, { useState } from "react";
import { Link } from "react-router-dom";

function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function UuidGenerator() {
  const [uuids, setUuids] = useState([]);
  const [count, setCount] = useState(1);
  const [copied, setCopied] = useState(null);

  const generate = () => {
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push(generateUUID());
    }
    setUuids(list);
    setCopied(null);
  };

  const copyUuid = (uuid, index) => {
    navigator.clipboard.writeText(uuid);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join("\n"));
    setCopied("all");
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>UUID Generator</h2>
        <p>Generate random UUID v4 identifiers instantly.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <label style={{ fontSize: "14px", fontWeight: 600, color: "#475569", whiteSpace: "nowrap" }}>
            Count: {count}
          </label>
          <input
            type="range"
            min="1"
            max="20"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={{ flex: 1, accentColor: "#2563eb" }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn-primary" onClick={generate}>⚡ Generate UUID{count > 1 ? "s" : ""}</button>
          {uuids.length > 1 && (
            <button className="btn-copy" onClick={copyAll}>
              {copied === "all" ? "✓ Copied All!" : "Copy All"}
            </button>
          )}
        </div>

        {uuids.length > 0 && (
          <div style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {uuids.map((uuid, i) => (
              <div className="password-display" key={i}>
                <span className="password-text" style={{ fontSize: "15px" }}>{uuid}</span>
                <button className="btn-copy" onClick={() => copyUuid(uuid, i)}>
                  {copied === i ? "✓ Copied!" : "Copy"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default UuidGenerator;
