import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PDFDocument, degrees } from "pdf-lib";

function PdfRotator() {
  const [pdfBytes, setPdfBytes] = useState(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [rotations, setRotations] = useState([]);
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") { setStatus("⚠ Please select a valid PDF."); return; }
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    setPdfBytes(bytes);
    setFileName(file.name.replace(/\.pdf$/i, ""));
    const count = doc.getPageCount();
    setPageCount(count);
    setRotations(Array(count).fill(0));
    setStatus("");
  };

  const rotatePage = (index, angle) => {
    const updated = [...rotations];
    updated[index] = (updated[index] + angle + 360) % 360;
    setRotations(updated);
  };

  const rotateAll = (angle) => {
    setRotations(rotations.map((r) => (r + angle + 360) % 360));
  };

  const downloadRotated = async () => {
    if (!pdfBytes) return;
    try {
      const doc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      for (let i = 0; i < doc.getPageCount(); i++) {
        if (rotations[i] !== 0) {
          const page = doc.getPage(i);
          const current = page.getRotation().angle;
          page.setRotation(degrees(current + rotations[i]));
        }
      }
      const out = await doc.save();
      const blob = new Blob([out], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}_rotated.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("✅ Rotated PDF downloaded!");
    } catch {
      setStatus("⚠ Failed to rotate PDF.");
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Page Rotator</h2>
        <p>Rotate individual pages or all pages of your PDF by 90°, 180°, or 270°.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${fileName ? " has-file" : ""}`}>
          <input type="file" accept=".pdf" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">📁</div>
          <p className="file-upload-text">{fileName ? `${fileName}.pdf` : "Upload a PDF file to get started"}</p>
          {pageCount > 0 && <p className="file-upload-meta">{pageCount} pages</p>}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {fileName ? "Change File" : "Choose File"}
          </button>
          {!fileName && <p className="file-upload-or">or drag & drop your file here</p>}
        </div>
        {pdfBytes && (
          <>
            <div style={{ display: "flex", gap: "8px", marginTop: "20px", marginBottom: "16px" }}>
              <span className="field-label" style={{ marginBottom: 0, lineHeight: "32px" }}>Rotate All:</span>
              <button className="btn-copy" onClick={() => rotateAll(90)}>↻ 90°</button>
              <button className="btn-copy" onClick={() => rotateAll(180)}>↻ 180°</button>
              <button className="btn-copy" onClick={() => rotateAll(270)}>↻ 270°</button>
              <button className="btn-copy" onClick={() => rotateAll(-rotations[0] || 0)}>Reset</button>
            </div>
            <div className="annotation-list">
              {rotations.map((rot, i) => (
                <div className="annotation-item" key={i}>
                  <div>
                    <strong>Page {i + 1}</strong>
                    <span className="annotation-meta">Rotation: {rot}°</span>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button className="btn-copy" onClick={() => rotatePage(i, 90)} style={{ padding: "4px 10px", fontSize: "12px" }}>↻ 90°</button>
                    <button className="btn-copy" onClick={() => rotatePage(i, -90)} style={{ padding: "4px 10px", fontSize: "12px" }}>↺ 90°</button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "16px" }}>
              <button className="btn-primary" onClick={downloadRotated}>📥 Download Rotated PDF</button>
            </div>
          </>
        )}
        {status && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: status.startsWith("⚠") ? "#dc2626" : "#16a34a" }}>{status}</p>
        )}
      </div>
    </div>
  );
}

export default PdfRotator;
