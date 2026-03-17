import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";

function ImageCropper() {
  const [image, setImage] = useState(null);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(200);
  const [cropH, setCropH] = useState(200);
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
      setCropX(0);
      setCropY(0);
      setCropW(Math.min(img.width, 400));
      setCropH(Math.min(img.height, 400));
      setStatus("");
    };
    img.src = url;
  }, []);

  const crop = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    canvas.width = cropW;
    canvas.height = cropH;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image.element, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cropped_${image.name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`✅ Cropped to ${cropW}×${cropH} and downloaded!`);
    }, "image/png");
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Cropper</h2>
        <p>Crop images by specifying exact pixel coordinates and dimensions.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">✂️</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          {image && <p className="file-upload-meta">{image.element.width} × {image.element.height}px</p>}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div className="annotation-controls" style={{ marginTop: "20px" }}>
              <div className="control-group">
                <label>X Offset</label>
                <input type="number" min="0" max={image.element.width} value={cropX} onChange={(e) => setCropX(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Y Offset</label>
                <input type="number" min="0" max={image.element.height} value={cropY} onChange={(e) => setCropY(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Width</label>
                <input type="number" min="1" max={image.element.width - cropX} value={cropW} onChange={(e) => setCropW(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Height</label>
                <input type="number" min="1" max={image.element.height - cropY} value={cropH} onChange={(e) => setCropH(Number(e.target.value))} />
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={crop}>✂️ Crop & Download</button>
              <button className="btn-copy" onClick={() => { setCropX(0); setCropY(0); setCropW(image.element.width); setCropH(image.element.height); }}>Full Size</button>
            </div>
            <div style={{ marginTop: "16px", position: "relative", display: "inline-block" }}>
              <img src={image.url} alt="preview" style={{ maxWidth: "100%", maxHeight: "300px", borderRadius: "10px", border: "1px solid #e2e8f0" }} />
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

export default ImageCropper;
