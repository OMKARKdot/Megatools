import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PDFDocument } from "pdf-lib";

function PdfSplitter() {
  const [pdfBytes, setPdfBytes] = useState(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [rangeText, setRangeText] = useState("");
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      setStatus("⚠ Please select a valid PDF file.");
      return;
    }
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
    setPdfBytes(bytes);
    setFileName(file.name.replace(/\.pdf$/i, ""));
    setPageCount(doc.getPageCount());
    setRangeText(`1-${doc.getPageCount()}`);
    setStatus("");
  };

  const parseRanges = (text, total) => {
    const pages = new Set();
    text.split(",").forEach((part) => {
      const trimmed = part.trim();
      if (trimmed.includes("-")) {
        const [a, b] = trimmed.split("-").map(Number);
        for (let i = Math.max(1, a); i <= Math.min(total, b); i++) pages.add(i - 1);
      } else {
        const n = Number(trimmed);
        if (n >= 1 && n <= total) pages.add(n - 1);
      }
    });
    return Array.from(pages).sort((a, b) => a - b);
  };

  const splitAndDownload = async () => {
    if (!pdfBytes) return;
    const indices = parseRanges(rangeText, pageCount);
    if (indices.length === 0) {
      setStatus("⚠ No valid pages in the range.");
      return;
    }
    try {
      const srcDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      const newDoc = await PDFDocument.create();
      const pages = await newDoc.copyPages(srcDoc, indices);
      pages.forEach((p) => newDoc.addPage(p));
      const out = await newDoc.save();
      const blob = new Blob([out], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}_pages.pdf`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus(`✅ Extracted ${indices.length} page(s) successfully!`);
    } catch {
      setStatus("⚠ Failed to split PDF.");
    }
  };

  const splitAll = async () => {
    if (!pdfBytes) return;
    try {
      const srcDoc = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
      for (let i = 0; i < srcDoc.getPageCount(); i++) {
        const newDoc = await PDFDocument.create();
        const [page] = await newDoc.copyPages(srcDoc, [i]);
        newDoc.addPage(page);
        const out = await newDoc.save();
        const blob = new Blob([out], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${fileName}_page${i + 1}.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      }
      setStatus(`✅ Split into ${srcDoc.getPageCount()} individual files!`);
    } catch {
      setStatus("⚠ Failed to split PDF.");
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Splitter</h2>
        <p>Extract specific pages or split a PDF into individual page files.</p>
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
              <label className="field-label">Page Range</label>
              <input
                type="text"
                className="text-input"
                style={{ width: "100%", marginTop: "6px" }}
                placeholder="e.g. 1-3, 5, 8-10"
                value={rangeText}
                onChange={(e) => setRangeText(e.target.value)}
              />
              <p style={{ fontSize: "12px", color: "#94a3b8", marginTop: "6px" }}>
                Use commas and dashes. Example: 1-3, 5, 8-10
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={splitAndDownload}>📥 Extract Pages</button>
              <button className="btn-copy" onClick={splitAll}>Split All Pages</button>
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

export default PdfSplitter;
