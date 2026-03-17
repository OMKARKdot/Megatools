import React from 'react';
import { Link } from 'react-router-dom';

function ExcelEditor() {
  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Excel Editor</h2>
        <p>Edit Excel spreadsheets in browser. Import XLSX, edit cells, export.</p>
      </div>
      <div className="tool-card-container">
        <p>Excel-like table editor (placeholder - use SheetJS for full).</p>
        <div className="result-box">
          <h3>Demo Table</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr><th>Product</th><th>Sales</th><th>Price</th></tr>
            </thead>
            <tbody>
              <tr><td>Laptop</td><td>50</td><td>$999</td></tr>
              <tr><td>Phone</td><td>120</td><td>$599</td></tr>
            </tbody>
          </table>
        </div>
        <input type="file" accept=".xlsx" />
        <button className="btn-primary" style={{ marginTop: '16px' }}>Load Excel</button>
        <button className="btn-primary" style={{ marginLeft: '12px' }}>Export XLSX</button>
      </div>
    </div>
  );
}

export default ExcelEditor;

