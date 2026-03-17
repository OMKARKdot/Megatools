import React, { useState } from "react";
import { Link } from "react-router-dom";

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : null;
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
      default: h = 0;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function ColorConverter() {
  const [hex, setHex] = useState("#2563eb");
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Color Converter</h2>
        <p>Pick a color or enter a HEX value to convert between HEX, RGB, and HSL.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "24px" }}>
          <input
            type="color"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            style={{ width: "64px", height: "64px", border: "none", borderRadius: "12px", cursor: "pointer", padding: 0 }}
          />
          <div>
            <label style={{ fontSize: "13px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
              HEX Value
            </label>
            <input
              type="text"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              className="text-input"
              style={{ display: "block", marginTop: "6px" }}
            />
          </div>
        </div>

        {rgb && hsl && (
          <>
            <div
              className="color-preview"
              style={{
                width: "100%",
                height: "80px",
                borderRadius: "12px",
                background: hex,
                marginBottom: "20px",
                border: "1px solid #e2e8f0",
              }}
            />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
              <div className="result-box" style={{ marginTop: 0 }}>
                <h3>HEX</h3>
                <div className="result-value" style={{ fontSize: "20px" }}>{hex.toUpperCase()}</div>
              </div>
              <div className="result-box" style={{ marginTop: 0 }}>
                <h3>RGB</h3>
                <div className="result-value" style={{ fontSize: "20px" }}>
                  {rgb.r}, {rgb.g}, {rgb.b}
                </div>
              </div>
              <div className="result-box" style={{ marginTop: 0 }}>
                <h3>HSL</h3>
                <div className="result-value" style={{ fontSize: "20px" }}>
                  {hsl.h}°, {hsl.s}%, {hsl.l}%
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ColorConverter;
