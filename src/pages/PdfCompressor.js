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

function PdfCompressor() {
  const [originalFile, setOriginalFile] = useState(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);
  const [fileName, setFileName] = useState("");
  const [compressedBlob, setCompressedBlob] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState("");
  const fileRef = useRef();

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      setStatus("⚠ Please select a valid PDF file.");
      return;
    }

    setOriginalFile(file);
    setOriginalSize(file.size);
    setFileName(file.name);
    setCompressedBlob(null);
    setCompressedSize(0);
    setStatus("");
  };

  const compressPdf = async () => {
    if (!originalFile) return;

    setProcessing(true);
    setStatus("");

    try {
      const bytes = await originalFile.arrayBuffer();
      const srcDoc = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const newDoc = await PDFDocument.create();

      const pages = await newDoc.copyPages(srcDoc, srcDoc.getPageIndices());
      pages.forEach((page) => newDoc.addPage(page));

      const newInfo = srcDoc.getTitle();
      if (newInfo) newDoc.setTitle(newInfo);

      const compressed = await newDoc.save({
        useObjectStreams: true,
        addDefaultPage: false,
      });

      const blob = new Blob([compressed], { type: "application/pdf" });
      setCompressedBlob(blob);
      setCompressedSize(compressed.byteLength);
      setProcessing(false);

      if (compressed.byteLength < originalFile.size) {
        const savings = ((1 - compressed.byteLength / originalFile.size) * 100).toFixed(1);
        setStatus(`✅ Compressed! Saved ${savings}% (${formatBytes(originalFile.size - compressed.byteLength)})`);
      } else {
        setStatus("ℹ️ PDF is already optimized — file size stayed about the same.");
      }
    } catch (err) {
      setProcessing(false);
      setStatus("⚠ Failed to compress. The file might be encrypted or corrupted.");
    }
  };

  const downloadCompressed = () => {
    if (!compressedBlob) return;
    const url = URL.createObjectURL(compressedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `compressed_${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>PDF Compressor</h2>
        <p>Reduce PDF file size by re-optimizing the document structure.</p>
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
          {originalSize > 0 && (
            <p className="file-upload-meta">Original size: {formatBytes(originalSize)}</p>
          )}
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {fileName ? "Change File" : "Choose File"}
          </button>
          {!fileName && <p className="file-upload-or">or drag & drop your file here</p>}
        </div>

        {originalFile && (
          <div style={{ marginTop: "20px" }}>
            <button className="btn-primary" onClick={compressPdf} disabled={processing}>
              {processing ? "⏳ Compressing..." : "🗜️ Compress PDF"}
            </button>
          </div>
        )}

        {compressedSize > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginTop: "20px" }}>
            <div className="result-box" style={{ marginTop: 0 }}>
              <h3>Original</h3>
              <div className="result-value" style={{ fontSize: "20px" }}>{formatBytes(originalSize)}</div>
            </div>
            <div className="result-box" style={{ marginTop: 0 }}>
              <h3>Compressed</h3>
              <div className="result-value" style={{ fontSize: "20px" }}>{formatBytes(compressedSize)}</div>
            </div>
            <div className="result-box" style={{ marginTop: 0 }}>
              <h3>Savings</h3>
              <div className="result-value" style={{ fontSize: "20px", color: compressedSize < originalSize ? "#16a34a" : "#64748b" }}>
                {compressedSize < originalSize
                  ? `-${((1 - compressedSize / originalSize) * 100).toFixed(1)}%`
                  : "~0%"}
              </div>
            </div>
          </div>
        )}

        {compressedBlob && (
          <div style={{ marginTop: "16px" }}>
            <button className="btn-primary" onClick={downloadCompressed}>
              📥 Download Compressed PDF
            </button>
          </div>
        )}

        {status && (
          <p style={{
            marginTop: "16px",
            fontSize: "14px",
            fontWeight: 500,
            color: status.startsWith("⚠") ? "#dc2626" : status.startsWith("ℹ") ? "#64748b" : "#16a34a"
          }}>
            {status}
          </p>
        )}
      </div>
    </div>
  );
}

export default PdfCompressor;
