import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";

function ImageToPdf() {
  const [images, setImages] = useState([]);
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleFiles = (e) => {
    const files = Array.from(e.target.files).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) { setStatus("⚠ Please select valid image files."); return; }
    const newImages = files.map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...newImages]);
    setStatus("");
    e.target.value = "";
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(images[index].url);
    setImages(images.filter((_, i) => i !== index));
  };

  const moveImage = (index, dir) => {
    const arr = [...images];
    const target = index + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    setImages(arr);
  };

  const generatePdf = async () => {
    if (images.length === 0) return;
    setStatus("⏳ Generating PDF...");

    const doc = new jsPDF({ unit: "px" });
    let first = true;

    for (const img of images) {
      const image = await loadImage(img.url);
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const ratio = Math.min(pageWidth / image.width, pageHeight / image.height) * 0.9;
      const w = image.width * ratio;
      const h = image.height * ratio;
      const x = (pageWidth - w) / 2;
      const y = (pageHeight - h) / 2;

      if (!first) doc.addPage();
      first = false;
      doc.addImage(img.url, "JPEG", x, y, w, h);
    }

    doc.save("images.pdf");
    setStatus(`✅ PDF created with ${images.length} image(s)!`);
  };

  const loadImage = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.src = src;
    });

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image to PDF</h2>
        <p>Convert one or more images into a single PDF document.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${images.length > 0 ? " has-file" : ""}`}>
          <input type="file" accept="image/*" multiple ref={fileRef} onChange={handleFiles} style={{ display: "none" }} />
          <div className="file-upload-icon">🖼️</div>
          <p className="file-upload-text">{images.length > 0 ? `${images.length} image(s) added` : "Upload images to convert"}</p>
          <p className="file-upload-meta">PNG, JPG, WebP — select multiple</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {images.length > 0 ? "Add More Images" : "Choose Images"}
          </button>
          {images.length === 0 && <p className="file-upload-or">or drag & drop your images here</p>}
        </div>
        {images.length > 0 && (
          <>
            <div className="image-preview-grid" style={{ marginTop: "20px" }}>
              {images.map((img, i) => (
                <div className="image-preview-item" key={i}>
                  <img src={img.url} alt={img.name} />
                  <div className="image-preview-actions">
                    <button className="btn-copy" onClick={() => moveImage(i, -1)} disabled={i === 0} style={{ padding: "2px 6px", fontSize: "11px" }}>↑</button>
                    <button className="btn-copy" onClick={() => moveImage(i, 1)} disabled={i === images.length - 1} style={{ padding: "2px 6px", fontSize: "11px" }}>↓</button>
                    <button className="btn-remove" onClick={() => removeImage(i)} style={{ width: "22px", height: "22px", fontSize: "10px" }}>✕</button>
                  </div>
                  <p className="image-preview-name">{img.name}</p>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={generatePdf}>📥 Convert to PDF</button>
              <button className="btn-copy" onClick={() => { images.forEach((img) => URL.revokeObjectURL(img.url)); setImages([]); }}>Clear All</button>
            </div>
          </>
        )}
        {status && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: status.startsWith("⚠") ? "#dc2626" : status.startsWith("⏳") ? "#64748b" : "#16a34a" }}>{status}</p>
        )}
      </div>
    </div>
  );
}

export default ImageToPdf;
