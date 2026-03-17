import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function ImageCompressor() {
  const [image, setImage] = useState(null);
  const [quality, setQuality] = useState(0.7);
  const [origSize, setOrigSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [compressedUrl, setCompressedUrl] = useState(null);
  const [status, setStatus] = useState("");
  const fileRef = useRef();
  const canvasRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) { setStatus("⚠ Please select a valid image."); return; }
    setOrigSize(file.size);
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({ url, name: file.name, element: img });
      setCompressedUrl(null);
      setCompressedSize(0);
      setStatus("");
    };
    img.src = url;
  };

  const compress = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    canvas.width = image.element.width;
    canvas.height = image.element.height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image.element, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (compressedUrl) URL.revokeObjectURL(compressedUrl);
        const url = URL.createObjectURL(blob);
        setCompressedUrl(url);
        setCompressedSize(blob.size);
        const savings = ((1 - blob.size / origSize) * 100).toFixed(1);
        setStatus(blob.size < origSize ? `✅ Compressed! Saved ${savings}%` : "ℹ️ Image is already well-optimized.");
      },
      "image/jpeg",
      quality
    );
  };

  const download = () => {
    if (!compressedUrl) return;
    const a = document.createElement("a");
    a.href = compressedUrl;
    a.download = `compressed_${image.name.replace(/\.\w+$/, "")}.jpg`;
    a.click();
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Compressor</h2>
        <p>Reduce image file size by adjusting JPEG quality. Preview before downloading.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🖼️</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          {origSize > 0 && <p className="file-upload-meta">Original: {formatBytes(origSize)}</p>}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "20px" }}>
              <label className="field-label" style={{ marginBottom: 0, whiteSpace: "nowrap" }}>
                Quality: {Math.round(quality * 100)}%
              </label>
              <input type="range" min="0.1" max="1" step="0.05" value={quality} onChange={(e) => setQuality(Number(e.target.value))} style={{ flex: 1, accentColor: "#2563eb" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={compress}>🗜️ Compress</button>
              {compressedUrl && <button className="btn-primary" onClick={download}>📥 Download</button>}
            </div>
            {compressedSize > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "20px" }}>
                <div className="result-box" style={{ marginTop: 0 }}>
                  <h3>Original</h3>
                  <div className="result-value" style={{ fontSize: "20px" }}>{formatBytes(origSize)}</div>
                </div>
                <div className="result-box" style={{ marginTop: 0 }}>
                  <h3>Compressed</h3>
                  <div className="result-value" style={{ fontSize: "20px" }}>{formatBytes(compressedSize)}</div>
                </div>
                <div className="result-box" style={{ marginTop: 0 }}>
                  <h3>Savings</h3>
                  <div className="result-value" style={{ fontSize: "20px", color: compressedSize < origSize ? "#16a34a" : "#64748b" }}>
                    {compressedSize < origSize ? `-${((1 - compressedSize / origSize) * 100).toFixed(1)}%` : "~0%"}
                  </div>
                </div>
              </div>
            )}
            {compressedUrl && (
              <div style={{ marginTop: "16px" }}>
                <label className="field-label">Preview</label>
                <img src={compressedUrl} alt="Compressed preview" style={{ maxWidth: "100%", maxHeight: "300px", borderRadius: "10px", border: "1px solid #e2e8f0", marginTop: "6px" }} />
              </div>
            )}
          </>
        )}
        {status && !compressedSize && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: "#dc2626" }}>{status}</p>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}

export default ImageCompressor;
