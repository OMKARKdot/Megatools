import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function ImageWatermark() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("© MegaTools");
  const [fontSize, setFontSize] = useState(32);
  const [opacity, setOpacity] = useState(0.3);
  const [color, setColor] = useState("#ffffff");
  const [position, setPosition] = useState("center");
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
      setStatus("");
    };
    img.src = url;
  };

  const positions = ["top-left", "top-right", "center", "bottom-left", "bottom-right"];

  const apply = () => {
    if (!image || !text.trim()) return;
    const canvas = canvasRef.current;
    const { width, height } = image.element;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image.element, 0, 0);

    ctx.globalAlpha = opacity;
    ctx.font = `bold ${fontSize}px Inter, Arial, sans-serif`;
    ctx.fillStyle = color;

    const metrics = ctx.measureText(text);
    const textW = metrics.width;
    const textH = fontSize;
    const pad = 20;
    let x, y;

    switch (position) {
      case "top-left": x = pad; y = textH + pad; break;
      case "top-right": x = width - textW - pad; y = textH + pad; break;
      case "bottom-left": x = pad; y = height - pad; break;
      case "bottom-right": x = width - textW - pad; y = height - pad; break;
      default: x = (width - textW) / 2; y = (height + textH) / 2; break;
    }

    ctx.fillText(text, x, y);
    ctx.globalAlpha = 1;

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `watermarked_${image.name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("✅ Watermarked image downloaded!");
    }, "image/png");
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Watermark</h2>
        <p>Add a custom text watermark to your images with full control over placement.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">💧</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ marginTop: "20px" }}>
              <label className="field-label">Watermark Text</label>
              <input type="text" className="text-input" style={{ width: "100%", marginTop: "6px" }} value={text} onChange={(e) => setText(e.target.value)} />
            </div>
            <div className="annotation-controls" style={{ marginTop: "16px" }}>
              <div className="control-group">
                <label>Font Size</label>
                <input type="number" min="8" max="120" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Opacity</label>
                <input type="number" min="0.05" max="1" step="0.05" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Color</label>
                <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ height: "36px" }} />
              </div>
            </div>
            <div style={{ marginTop: "16px" }}>
              <label className="field-label">Position</label>
              <div className="toggle-group" style={{ marginTop: "6px" }}>
                {positions.map((p) => (
                  <button key={p} className={`toggle-btn ${position === p ? "active" : ""}`} onClick={() => setPosition(p)} style={{ fontSize: "12px", padding: "6px 12px" }}>
                    {p.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>
            <button className="btn-primary" onClick={apply} style={{ marginTop: "16px" }}>💧 Apply & Download</button>
            <div style={{ marginTop: "16px" }}>
              <img src={image.url} alt="preview" style={{ maxWidth: "100%", maxHeight: "250px", borderRadius: "10px", border: "1px solid #e2e8f0" }} />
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

export default ImageWatermark;
