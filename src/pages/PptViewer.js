import React from 'react';
import { Link } from 'react-router-dom';

function PptViewer() {
  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>PPT Viewer</h2>
        <p>View PowerPoint presentations online. Upload PPT/PPTX, navigate slides.</p>
      </div>
      <div className="tool-card-container">
        <p>PPT slide viewer (placeholder).</p>
        <input type="file" accept=".ppt,.pptx" />
        <div className="result-box" style={{ marginTop: '24px' }}>
          <h3>Demo Slide</h3>
          <div style={{ padding: '40px', background: '#f8fafc', borderRadius: '8px', textAlign: 'center' }}>
            <h1 style={{ color: '#2563eb' }}>Welcome to MegaTools</h1>
            <p>Office Suite Online</p>
          </div>
        </div>
        <button className="btn-primary">Load PPT</button>
      </div>
    </div>
  );
}

export default PptViewer;

