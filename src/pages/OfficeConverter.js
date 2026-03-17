import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function OfficeConverter() {
  const [, setFile] = useState(null);
  const [converted, setConverted] = useState(null);

  const handleFile = (e) => {
    setFile(e.target.files[0]);
    setConverted(null);
  };

  const convert = () => {
    setConverted('converted.docx');
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Office Converter</h2>
        <p>Convert between Word, Excel, PowerPoint, PDF formats.</p>
      </div>
      <div className="tool-card-container">
        <select className="text-input" style={{ marginBottom: '16px' }}>
          <option>Word to PDF</option>
          <option>Excel to PDF</option>
          <option>PPT to PDF</option>
        </select>
        <input type="file" accept=".docx,.xlsx,.pptx" onChange={handleFile} />
        <button className="btn-primary" onClick={convert} style={{ marginTop: '20px' }}>
          Convert
        </button>
        {converted && (
          <div className="result-box">
            <h3>Download</h3>
            <button onClick={() => {}} className="btn-primary">📄 {converted}</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default OfficeConverter;

