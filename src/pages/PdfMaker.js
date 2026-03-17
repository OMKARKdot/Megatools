import React, { useState } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";

function PdfMaker() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [fontSize, setFontSize] = useState(12);
  const [status, setStatus] = useState("");

  const generatePdf = () => {
    if (!content.trim()) {
      setStatus("⚠ Please enter some content first.");
      return;
    }

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - margin * 2;
    let yPos = margin;

    if (title.trim()) {
      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      doc.text(title, pageWidth / 2, yPos, { align: "center" });
      yPos += 16;
      doc.setDrawColor(37, 99, 235);
      doc.setLineWidth(0.5);
      doc.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 12;
    }

    doc.setFontSize(fontSize);
    doc.setFont("helvetica", "normal");

    const lines = doc.splitTextToSize(content, maxWidth);
    const lineHeight = fontSize * 0.5;

    for (let i = 0; i < lines.length; i++) {
      if (yPos + lineHeight > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        yPos = margin;
      }
      doc.text(lines[i], margin, yPos);
      yPos += lineHeight;
    }

    doc.save(title.trim() ? `${title}.pdf` : "document.pdf");
    setStatus("✅ PDF downloaded successfully!");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Maker</h2>
        <p>Create professional PDF documents from your text content instantly.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ marginBottom: "16px" }}>
          <label className="field-label">Document Title (optional)</label>
          <input
            type="text"
            className="text-input"
            style={{ width: "100%", marginTop: "6px" }}
            placeholder="Enter document title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
          <label className="field-label" style={{ whiteSpace: "nowrap", marginBottom: 0 }}>
            Font Size: {fontSize}px
          </label>
          <input
            type="range"
            min="8"
            max="24"
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
            style={{ flex: 1, accentColor: "#2563eb" }}
          />
        </div>

        <label className="field-label">Content</label>
        <textarea
          placeholder="Type or paste your document content here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={{ marginTop: "6px" }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "16px" }}>
          <button className="btn-primary" onClick={generatePdf}>
            📥 Generate & Download PDF
          </button>
          {status && (
            <span style={{ fontSize: "14px", fontWeight: 500, color: status.startsWith("⚠") ? "#dc2626" : "#16a34a" }}>
              {status}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default PdfMaker;
