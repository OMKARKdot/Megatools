import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PDFDocument } from "pdf-lib";

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

function PdfMerger() {
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleFiles = (e) => {
    const newFiles = Array.from(e.target.files).filter(
      (f) => f.type === "application/pdf"
    );
    if (newFiles.length === 0) {
      setStatus("⚠ Please select valid PDF files.");
      return;
    }
    setFiles((prev) => [...prev, ...newFiles]);
    setStatus("");
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const moveFile = (index, direction) => {
    const newFiles = [...files];
    const target = index + direction;
    if (target < 0 || target >= newFiles.length) return;
    [newFiles[index], newFiles[target]] = [newFiles[target], newFiles[index]];
    setFiles(newFiles);
  };

  const mergePdfs = async () => {
    if (files.length < 2) {
      setStatus("⚠ Please add at least 2 PDF files to merge.");
      return;
    }

    setProcessing(true);
    setStatus("");

    try {
      const mergedDoc = await PDFDocument.create();

      for (const file of files) {
        const bytes = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
        const pages = await mergedDoc.copyPages(srcDoc, srcDoc.getPageIndices());
        pages.forEach((page) => mergedDoc.addPage(page));
      }

      const merged = await mergedDoc.save();
      const blob = new Blob([merged], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "merged.pdf";
      a.click();
      URL.revokeObjectURL(url);

      setStatus(`✅ Merged ${files.length} files successfully! (${formatBytes(merged.byteLength)})`);
      setProcessing(false);
    } catch {
      setProcessing(false);
      setStatus("⚠ Failed to merge. One or more files might be encrypted.");
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Merger</h2>
        <p>Combine multiple PDF files into a single document. Drag to reorder.</p>
      </div>

      <div className="tool-card-container">
        <div className={`file-upload-zone${files.length > 0 ? " has-file" : ""}`}>
          <input
            type="file"
            accept=".pdf"
            multiple
            ref={fileRef}
            onChange={handleFiles}
            style={{ display: "none" }}
          />
          <div className="file-upload-icon">📁</div>
          <p className="file-upload-text">{files.length > 0 ? `${files.length} file(s) added` : "Upload PDF files to merge"}</p>
          <p className="file-upload-meta">Select multiple files at once</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {files.length > 0 ? "Add More Files" : "Choose Files"}
          </button>
          {files.length === 0 && <p className="file-upload-or">or drag & drop your files here</p>}
        </div>

        {files.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <label className="field-label">Files to merge ({files.length})</label>
            <div className="annotation-list">
              {files.map((file, i) => (
                <div className="annotation-item" key={i}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 600, minWidth: "20px" }}>{i + 1}.</span>
                    <div>
                      <strong>{file.name}</strong>
                      <span className="annotation-meta">{formatBytes(file.size)}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button className="btn-copy" onClick={() => moveFile(i, -1)} disabled={i === 0} style={{ padding: "4px 8px", fontSize: "12px" }}>↑</button>
                    <button className="btn-copy" onClick={() => moveFile(i, 1)} disabled={i === files.length - 1} style={{ padding: "4px 8px", fontSize: "12px" }}>↓</button>
                    <button className="btn-remove" onClick={() => removeFile(i)}>✕</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={mergePdfs} disabled={processing}>
                {processing ? "⏳ Merging..." : "🔗 Merge PDFs"}
              </button>
              <button className="btn-copy" onClick={() => setFiles([])}>Clear All</button>
            </div>
          </div>
        )}

        {status && (
          <p style={{
            marginTop: "16px",
            fontSize: "14px",
            fontWeight: 500,
            color: status.startsWith("⚠") ? "#dc2626" : "#16a34a",
          }}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
}

export default PdfMerger;
