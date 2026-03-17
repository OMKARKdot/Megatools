import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function ImageRotator() {
  const [image, setImage] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [status, setStatus] = useState("");
  const fileRef = useRef();
  const canvasRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) { setStatus("⚠ Please select a valid image."); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({ url, name: file.name, element: img });
      setRotation(0);
      setFlipH(false);
      setFlipV(false);
      setStatus("");
    };
    img.src = url;
  };

  const download = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    const { width, height } = image.element;
    const isRotated = rotation === 90 || rotation === 270;
    canvas.width = isRotated ? height : width;
    canvas.height = isRotated ? width : height;
    const ctx = canvas.getContext("2d");
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(image.element, -width / 2, -height / 2);
    ctx.restore();

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rotated_${image.name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("✅ Image downloaded!");
    }, "image/png");
  };

  const previewStyle = image
    ? {
        maxWidth: "100%",
        maxHeight: "300px",
        borderRadius: "10px",
        border: "1px solid #e2e8f0",
        transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
        transition: "transform 0.3s ease",
      }
    : {};

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Rotator & Flipper</h2>
        <p>Rotate images by 90° increments and flip horizontally or vertically.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🔄</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ display: "flex", gap: "8px", marginTop: "20px", flexWrap: "wrap" }}>
              <button className="btn-copy" onClick={() => setRotation((rotation + 90) % 360)}>↻ Rotate 90°</button>
              <button className="btn-copy" onClick={() => setRotation((rotation + 180) % 360)}>↻ Rotate 180°</button>
              <button className="btn-copy" onClick={() => setRotation((rotation + 270) % 360)}>↺ Rotate 270°</button>
              <button className={`btn-copy ${flipH ? "active-toggle" : ""}`} onClick={() => setFlipH(!flipH)}>↔ Flip H</button>
              <button className={`btn-copy ${flipV ? "active-toggle" : ""}`} onClick={() => setFlipV(!flipV)}>↕ Flip V</button>
              <button className="btn-copy" onClick={() => { setRotation(0); setFlipH(false); setFlipV(false); }}>Reset</button>
            </div>

            <div style={{ display: "flex", gap: "16px", marginTop: "12px" }}>
              <span style={{ fontSize: "13px", color: "#64748b" }}>Rotation: {rotation}°</span>
              {flipH && <span style={{ fontSize: "13px", color: "#2563eb" }}>Flipped H</span>}
              {flipV && <span style={{ fontSize: "13px", color: "#2563eb" }}>Flipped V</span>}
            </div>

            <button className="btn-primary" onClick={download} style={{ marginTop: "16px" }}>📥 Download</button>

            <div style={{ marginTop: "16px", textAlign: "center", overflow: "hidden", padding: "20px" }}>
              <img src={image.url} alt="preview" style={previewStyle} />
            </div>
          </>
        )}
        {status && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: "#16a34a" }}>{status}</p>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}

export default ImageRotator;
