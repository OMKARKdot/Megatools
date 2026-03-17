import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function HtmlCssEditor() {
  const [html, setHtml] = useState('<h1>Hello World</h1>\n<p>Live HTML/CSS previewer</p>');
  const [css, setCss] = useState('body { font-family: Arial; }\nh1 { color: #2563eb; }');

  const iframeContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>${html}</body>
    </html>
  `;

  return (
    <div className="tool-page" style={{ maxWidth: '1400px' }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>HTML/CSS Editor</h2>
        <p>Live preview HTML/CSS editor with iframe render. Perfect for prototyping.</p>
      </div>
      <div style={{ display: 'flex', gap: '24px', height: '600px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>HTML</div>
          <textarea 
            value={html} 
            onChange={(e) => setHtml(e.target.value)}
            style={{ height: '250px', fontFamily: 'monospace', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          />
          <div>CSS</div>
          <textarea 
            value={css} 
            onChange={(e) => setCss(e.target.value)}
            style={{ height: '250px', fontFamily: 'monospace', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}
          />
        </div>
        <div style={{ flex: 1, border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
          <iframe 
            srcDoc={iframeContent}
            title="Live Preview"
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      </div>
    </div>
  );
}

export default HtmlCssEditor;

