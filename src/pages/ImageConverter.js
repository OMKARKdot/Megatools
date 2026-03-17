import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

const FORMATS = [
  { value: "image/png", label: "PNG", ext: "png" },
  { value: "image/jpeg", label: "JPEG", ext: "jpg" },
  { value: "image/webp", label: "WebP", ext: "webp" },
  { value: "image/bmp", label: "BMP", ext: "bmp" },
];

function ImageConverter() {
  const [image, setImage] = useState(null);
  const [format, setFormat] = useState("image/png");
  const [status, setStatus] = useState("");
  const fileRef = useRef();
  const canvasRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) { setStatus("⚠ Please select a valid image."); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({ url, name: file.name, element: img, type: file.type });
      setStatus("");
    };
    img.src = url;
  };

  const convert = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    canvas.width = image.element.width;
    canvas.height = image.element.height;
    const ctx = canvas.getContext("2d");
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(image.element, 0, 0);
    const selected = FORMATS.find((f) => f.value === format);
    canvas.toBlob(
      (blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${image.name.replace(/\.\w+$/, "")}.${selected.ext}`;
        a.click();
        URL.revokeObjectURL(url);
        setStatus(`✅ Converted to ${selected.label} and downloaded!`);
      },
      format,
      0.92
    );
  };

  const getFormatLabel = (mime) => {
    const found = FORMATS.find((f) => f.value === mime);
    return found ? found.label : mime.split("/")[1]?.toUpperCase() || "Unknown";
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Format Converter</h2>
        <p>Convert images between PNG, JPEG, WebP, and BMP formats.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🖼️</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          {image && <p className="file-upload-meta">Current format: {getFormatLabel(image.type)}</p>}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ marginTop: "20px" }}>
              <label className="field-label">Convert To</label>
              <div className="toggle-group" style={{ marginTop: "6px" }}>
                {FORMATS.map((f) => (
                  <button
                    key={f.value}
                    className={`toggle-btn ${format === f.value ? "active" : ""}`}
                    onClick={() => setFormat(f.value)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary" onClick={convert} style={{ marginTop: "8px" }}>
              🔄 Convert & Download
            </button>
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

export default ImageConverter;
