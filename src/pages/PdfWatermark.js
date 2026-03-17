import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";

function PdfWatermark() {
  const [pdfBytes, setPdfBytes] = useState(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [watermarkText, setWatermarkText] = useState("CONFIDENTIAL");
  const [fontSize, setFontSize] = useState(50);
  const [opacity, setOpacity] = useState(0.15);
  const [rotation, setRotation] = useState(45);
  const [color, setColor] = useState("#888888");
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") { setStatus("⚠ Please select a valid PDF."); return; }
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    setPdfBytes(bytes);
    setFileName(file.name.replace(/\.pdf$/i, ""));
    setPageCount(doc.getPageCount());
    setStatus("");
  };

  const applyWatermark = async () => {
    if (!pdfBytes || !watermarkText.trim()) return;
    try {
      const doc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const hex = color.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16) / 255;
      const g = parseInt(hex.substring(2, 4), 16) / 255;
      const b = parseInt(hex.substring(4, 6), 16) / 255;

      for (let i = 0; i < doc.getPageCount(); i++) {
        const page = doc.getPage(i);
        const { width, height } = page.getSize();
        const textWidth = font.widthOfTextAtSize(watermarkText, fontSize);
        page.drawText(watermarkText, {
          x: (width - textWidth * Math.cos(rotation * Math.PI / 180)) / 2,
          y: height / 2,
          size: fontSize,
          font,
          color: rgb(r, g, b),
          opacity,
          rotate: degrees(rotation),
        });
      }

      const out = await doc.save();
      const blob = new Blob([out], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}_watermarked.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`✅ Watermark added to ${pageCount} page(s)!`);
    } catch {
      setStatus("⚠ Failed to add watermark.");
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Watermark</h2>
        <p>Add a custom text watermark to every page of your PDF.</p>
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
            <div style={{ marginTop: "20px" }}>
              <label className="field-label">Watermark Text</label>
              <input type="text" className="text-input" style={{ width: "100%", marginTop: "6px" }} value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} />
            </div>
            <div className="annotation-controls" style={{ marginTop: "16px" }}>
              <div className="control-group">
                <label>Font Size</label>
                <input type="number" min="10" max="120" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Opacity</label>
                <input type="number" min="0.05" max="1" step="0.05" value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Rotation°</label>
                <input type="number" min="-90" max="90" value={rotation} onChange={(e) => setRotation(Number(e.target.value))} />
              </div>
              <div className="control-group">
                <label>Color</label>
                <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ height: "36px" }} />
              </div>
            </div>
            <div style={{ marginTop: "16px" }}>
              <button className="btn-primary" onClick={applyWatermark}>💧 Apply Watermark & Download</button>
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

export default PdfWatermark;
