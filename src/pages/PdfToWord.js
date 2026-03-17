import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function PdfToWord() {
  const [file, setFile] = useState(null);
  const [converted, setConverted] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setConverted(null);
    }
  };

  const handleConvert = () => {
    if (!file) return;
    setLoading(true);
    // Client-side PDF to Word simulation (placeholder - real impl would use pdf-lib + docx)
    setTimeout(() => {
      setConverted('demo.docx');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>PDF to Word</h2>
        <p>Convert PDF documents to editable Microsoft Word (.docx) format directly in your browser.</p>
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
          {loading ? 'Converting...' : 'Convert to Word'}
        </button>
        {converted && (
          <div className="result-box" style={{ marginTop: '24px' }}>
            <h3>Download Word Document</h3>
            <button onClick={() => {}} className="btn-primary" style={{ display: 'inline-flex' }}>
              📄 Download {converted}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PdfToWord;

