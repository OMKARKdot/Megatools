import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function ImageToBase64() {
  const [image, setImage] = useState(null);
  const [base64, setBase64] = useState("");
  const [copied, setCopied] = useState(false);
  const fileRef = useRef();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    const reader = new FileReader();
    reader.onload = (ev) => {
      setBase64(ev.target.result);
      setImage({ url, name: file.name });
      setCopied(false);
    };
    reader.readAsDataURL(file);
  };

  const copyBase64 = () => {
    navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTxt = () => {
    const blob = new Blob([base64], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${image.name}_base64.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image to Base64</h2>
        <p>Convert any image to a Base64-encoded data URI string.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🖼️</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {base64 && (
          <>
            <div style={{ marginTop: "20px" }}>
              <img src={image.url} alt="preview" style={{ maxWidth: "100%", maxHeight: "150px", borderRadius: "10px", border: "1px solid #e2e8f0" }} />
            </div>
            <div className="result-box" style={{ marginTop: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3>Base64 String ({(base64.length / 1024).toFixed(1)} KB)</h3>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn-copy" onClick={copyBase64}>{copied ? "✓ Copied!" : "Copy"}</button>
                  <button className="btn-copy" onClick={downloadTxt}>💾 .txt</button>
                </div>
              </div>
              <pre style={{ maxHeight: "150px", overflow: "auto", marginTop: "8px", fontSize: "12px", wordBreak: "break-all", whiteSpace: "pre-wrap" }}>{base64}</pre>
            </div>
            <div className="result-box" style={{ marginTop: "12px" }}>
              <h3>HTML Usage</h3>
              <pre style={{ fontSize: "12px" }}>{`<img src="${base64.substring(0, 60)}..." />`}</pre>
            </div>
            <div className="result-box" style={{ marginTop: "12px" }}>
              <h3>CSS Usage</h3>
              <pre style={{ fontSize: "12px" }}>{`background-image: url("${base64.substring(0, 50)}...");`}</pre>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ImageToBase64;
