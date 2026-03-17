import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function PdfToImage() {
  const [file, setFile] = useState(null);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setImages([]);
    }
  };

  const handleConvert = () => {
    if (!file) return;
    setLoading(true);
    // Placeholder - real would use pdfjs render pages to canvas
    setTimeout(() => {
      setImages(['page1.png', 'page2.png']); // Simulate 2 pages
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>PDF to Image</h2>
        <p>Convert each page of your PDF to high-quality PNG or JPEG images.</p>
      </div>
      <div className="tool-card-container">
        <div className="field-label">Upload PDF</div>
        <input type="file" accept=".pdf" onChange={handleFileChange} />
        {file && (
          <div style={{ marginTop: '16px', padding: '12px', background: '#f0f9ff', borderRadius: '8px' }}>
            Selected: {file.name}
          </div>
        )}
        <button className="btn-primary" onClick={handleConvert} disabled={!file || loading} style={{ marginTop: '20px' }}>
          {loading ? 'Converting...' : 'Convert to Images'}
        </button>
        {images.length > 0 && (
          <div className="result-box" style={{ marginTop: '24px' }}>
            <h3>Images Ready</h3>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {images.map((img, i) => (
                <button key={i} onClick={() => {}} className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  📸 Download {img}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PdfToImage;

