import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

function ImageResizer() {
  const [image, setImage] = useState(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [newW, setNewW] = useState(0);
  const [newH, setNewH] = useState(0);
  const [lock, setLock] = useState(true);
  const [status, setStatus] = useState("");
  const fileRef = useRef();
  const canvasRef = useRef();

  const handleUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) { setStatus("⚠ Please select a valid image."); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({ url, name: file.name, element: img });
      setOrigW(img.width);
      setOrigH(img.height);
      setNewW(img.width);
      setNewH(img.height);
      setStatus("");
    };
    img.src = url;
  }, []);

  const handleWidth = (val) => {
    const w = Number(val);
    setNewW(w);
    if (lock && origW > 0) setNewH(Math.round((w / origW) * origH));
  };

  const handleHeight = (val) => {
    const h = Number(val);
    setNewH(h);
    if (lock && origH > 0) setNewW(Math.round((h / origH) * origW));
  };

  const resize = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    canvas.width = newW;
    canvas.height = newH;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image.element, 0, 0, newW, newH);
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `resized_${image.name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`✅ Resized to ${newW}×${newH} and downloaded!`);
    }, "image/png");
  };

  const presets = [
    { label: "25%", factor: 0.25 },
    { label: "50%", factor: 0.5 },
    { label: "75%", factor: 0.75 },
    { label: "1080p", w: 1920, h: 1080 },
    { label: "720p", w: 1280, h: 720 },
    { label: "Thumbnail", w: 150, h: 150 },
  ];

  const applyPreset = (preset) => {
    if (preset.factor) {
      setNewW(Math.round(origW * preset.factor));
      setNewH(Math.round(origH * preset.factor));
    } else {
      setNewW(preset.w);
      setNewH(preset.h);
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Resizer</h2>
        <p>Resize images by exact dimensions or percentage. Maintains aspect ratio.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🖼️</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          {origW > 0 && <p className="file-upload-meta">Original: {origW} × {origH}px</p>}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ marginTop: "20px" }}>
              <label className="field-label">Quick Presets</label>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "6px" }}>
                {presets.map((p) => (
                  <button className="btn-copy" key={p.label} onClick={() => applyPreset(p)}>{p.label}</button>
                ))}
              </div>
            </div>
            <div className="annotation-controls" style={{ marginTop: "16px" }}>
              <div className="control-group">
                <label>Width (px)</label>
                <input type="number" min="1" value={newW} onChange={(e) => handleWidth(e.target.value)} />
              </div>
              <div className="control-group">
                <label>Height (px)</label>
                <input type="number" min="1" value={newH} onChange={(e) => handleHeight(e.target.value)} />
              </div>
              <div className="control-group">
                <label>Lock Ratio</label>
                <button className="btn-copy" onClick={() => setLock(!lock)} style={{ padding: "8px 12px" }}>
                  {lock ? "🔒 Locked" : "🔓 Free"}
                </button>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={resize}>📥 Resize & Download</button>
              {newW > 0 && newH > 0 && (
                <span style={{ fontSize: "13px", color: "#64748b" }}>Output: {newW} × {newH}px</span>
              )}
            </div>
            <div style={{ marginTop: "16px" }}>
              <img src={image.url} alt="preview" style={{ maxWidth: "100%", maxHeight: "200px", borderRadius: "10px", border: "1px solid #e2e8f0" }} />
            </div>
          </>
        )}
        {status && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: status.startsWith("⚠") ? "#dc2626" : "#16a34a" }}>{status}</p>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}

export default ImageResizer;
