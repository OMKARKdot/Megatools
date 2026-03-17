import React, { useState } from "react";
import { Link } from "react-router-dom";

const LOREM_PARAGRAPHS = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris. Integer in mauris eu nibh euismod gravida.",
  "Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat. Aliquam erat volutpat. Nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus.",
  "Phasellus ultrices nulla quis nibh. Quisque a lectus. Donec consectetuer ligula vulputate sem tristique cursus. Nam nulla quam, gravida non, commodo a, sodales sit amet, nisi. Pellentesque fermentum dolor.",
  "Etiam ultrices. Suspendisse in justo eu magna luctus suscipit. Sed lectus. Integer euismod lacus luctus magna. Quisque cursus, metus vitae pharetra auctor, sem massa mattis sem, at interdum magna augue eget diam.",
  "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Morbi lacinia molestie dui. Praesent blandit dolor. Sed non quam. In vel mi sit amet augue congue elementum.",
  "Morbi in ipsum sit amet pede facilisis laoreet. Donec lacus nunc, viverra nec, blandit vel, egestas et, augue. Vestibulum tincidunt malesuada tellus. Ut ultrices ultrices enim. Curabitur sit amet mauris.",
];

function LoremGenerator() {
  const [count, setCount] = useState(3);
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const paragraphs = [];
    for (let i = 0; i < count; i++) {
      paragraphs.push(LOREM_PARAGRAPHS[i % LOREM_PARAGRAPHS.length]);
    }
    setOutput(paragraphs.join("\n\n"));
    setCopied(false);
  };

  const copyText = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Lorem Ipsum Generator</h2>
        <p>Generate placeholder text for your designs and mockups.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
          <label style={{ fontSize: "14px", fontWeight: 600, color: "#475569", whiteSpace: "nowrap" }}>
            Paragraphs: {count}
          </label>
          <input
            type="range"
            min="1"
            max="8"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            style={{ flex: 1, accentColor: "#2563eb" }}
          />
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button className="btn-primary" onClick={generate}>📄 Generate Text</button>
          {output && (
            <button className="btn-copy" onClick={copyText}>
              {copied ? "✓ Copied!" : "Copy Text"}
            </button>
          )}
        </div>

        {output && (
          <div className="result-box" style={{ marginTop: "24px" }}>
            <h3>Generated Text</h3>
            <pre style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default LoremGenerator;
