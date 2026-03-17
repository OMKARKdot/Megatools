import React, { useState } from "react";
import { Link } from "react-router-dom";

function WordCounter() {
  const [text, setText] = useState("");

  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const characters = text.length;
  const sentences = text.trim() === "" ? 0 : text.split(/[.!?]+/).filter(s => s.trim()).length;

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Word Counter</h2>
        <p>Paste or type your text below for instant word, character, and sentence analysis.</p>
      </div>

      <div className="tool-card-container">
        <textarea
          placeholder="Start typing or paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "20px" }}>
          <div className="result-box">
            <h3>Words</h3>
            <div className="result-value">{words}</div>
          </div>
          <div className="result-box">
            <h3>Characters</h3>
            <div className="result-value">{characters}</div>
          </div>
          <div className="result-box">
            <h3>Sentences</h3>
            <div className="result-value">{sentences}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WordCounter;
