import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

function PdfEditor() {
  const [pdfFile, setPdfFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [annotations, setAnnotations] = useState([]);
  const [newText, setNewText] = useState("");
  const [pageNum, setPageNum] = useState(1);
  const [xPos, setXPos] = useState(50);
  const [yPos, setYPos] = useState(700);
  const [textSize, setTextSize] = useState(14);
  const [textColor, setTextColor] = useState("#000000");
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      setStatus("⚠ Please select a valid PDF file.");
      return;
    }

    const bytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(bytes);
    setPdfFile(bytes);
    setFileName(file.name);
    setPageCount(pdfDoc.getPageCount());
    setAnnotations([]);
    setStatus("");
  };

  const addAnnotation = () => {
    if (!newText.trim()) return;
    setAnnotations([
      ...annotations,
      { text: newText, page: pageNum, x: xPos, y: yPos, size: textSize, color: textColor },
    ]);
    setNewText("");
  };

  const removeAnnotation = (index) => {
    setAnnotations(annotations.filter((_, i) => i !== index));
  };

  const downloadEdited = async () => {
    if (!pdfFile) return;

    const pdfDoc = await PDFDocument.load(pdfFile);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    for (const ann of annotations) {
      const page = pdfDoc.getPage(ann.page - 1);
      const hex = ann.color.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16) / 255;
      const g = parseInt(hex.substring(2, 4), 16) / 255;
      const b = parseInt(hex.substring(4, 6), 16) / 255;

      page.drawText(ann.text, {
        x: ann.x,
        y: ann.y,
        size: ann.size,
        font,
        color: rgb(r, g, b),
      });
    }

    const edited = await pdfDoc.save();
    const blob = new Blob([edited], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `edited_${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
    setStatus("✅ Edited PDF downloaded!");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Editor</h2>
        <p>Upload a PDF and add text annotations to any page.</p>
      </div>

      <div className="tool-card-container">
        <div className={`file-upload-zone${fileName ? " has-file" : ""}`}>
          <input
            type="file"
            accept=".pdf"
            ref={fileRef}
            onChange={handleFileUpload}
            style={{ display: "none" }}
          />
          <div className="file-upload-icon">📁</div>
          <p className="file-upload-text">
            {fileName ? fileName : "Upload a PDF file to get started"}
          </p>
          {pageCount > 0 && (
            <p className="file-upload-meta">{pageCount} page{pageCount > 1 ? "s" : ""}</p>
          )}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {fileName ? "Change File" : "Choose File"}
          </button>
          {!fileName && <p className="file-upload-or">or drag & drop your file here</p>}
        </div>

        {pdfFile && (
          <>
            <div className="annotation-form">
              <label className="field-label">Add Text Annotation</label>
              <input
                type="text"
                className="text-input"
                style={{ width: "100%", marginTop: "6px", marginBottom: "12px" }}
                placeholder="Enter text to add..."
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
              />

              <div className="annotation-controls">
                <div className="control-group">
                  <label>Page</label>
                  <input type="number" min="1" max={pageCount} value={pageNum} onChange={(e) => setPageNum(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label>X Position</label>
                  <input type="number" min="0" max="600" value={xPos} onChange={(e) => setXPos(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label>Y Position</label>
                  <input type="number" min="0" max="842" value={yPos} onChange={(e) => setYPos(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label>Size</label>
                  <input type="number" min="6" max="72" value={textSize} onChange={(e) => setTextSize(Number(e.target.value))} />
                </div>
                <div className="control-group">
                  <label>Color</label>
                  <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} style={{ height: "36px" }} />
                </div>
              </div>

              <button className="btn-primary" onClick={addAnnotation} style={{ marginTop: "12px" }}>
                ➕ Add Annotation
              </button>
            </div>

            {annotations.length > 0 && (
              <div style={{ marginTop: "20px" }}>
                <label className="field-label">Annotations ({annotations.length})</label>
                <div className="annotation-list">
                  {annotations.map((ann, i) => (
                    <div className="annotation-item" key={i}>
                      <div>
                        <strong>"{ann.text}"</strong>
                        <span className="annotation-meta">
                          Page {ann.page} · ({ann.x}, {ann.y}) · {ann.size}px
                        </span>
                      </div>
                      <button className="btn-remove" onClick={() => removeAnnotation(i)}>✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "20px" }}>
              <button className="btn-primary" onClick={downloadEdited}>
                📥 Download Edited PDF
              </button>
              {status && (
                <span style={{ fontSize: "14px", fontWeight: 500, color: "#16a34a" }}>{status}</span>
              )}
            </div>
          </>
        )}

        {status && !pdfFile && (
          <p style={{ marginTop: "12px", fontSize: "14px", color: "#dc2626" }}>{status}</p>
        )}
      </div>
    </div>
  );
}

export default PdfEditor;
