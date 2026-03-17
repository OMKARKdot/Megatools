import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import QRCode from 'qrcode'; // Note: add 'npm i qrcode react-qr-code' for prod

function QrCodeGenerator() {
  const [text, setText] = useState('');
  const [qrUrl, setQrUrl] = useState('');
  const [error, setError] = useState('');
  const [size, setSize] = useState(256);

  const generateQR = async () => {
    if (!text) {
      setError('Enter text/URL to generate QR');
      return;
    }
    setError('');
    try {
      const url = await QRCode.toDataURL(text, { width: size });
      setQrUrl(url);
    } catch (err) {
      setError('Generation failed');
    }
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = 'qrcode.png';
    a.click();
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>QR Code Generator</h2>
        <p>Generate QR codes from text, URLs, or contact info. Download as PNG.</p>
      </div>
      <div className="tool-card-container">
        <div className="field-label">Text/URL</div>
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="https://example.com or Hello World"
          className="text-input"
          rows="3"
        />
        <div className="field-label" style={{ marginTop: '20px' }}>Size (px)</div>
        <input 
          type="range" 
          min="128" max="512" 
          value={size} 
          onChange={(e) => setSize(Number(e.target.value))} 
          className="text-input" 
          style={{ width: '100%' }}
        />
        <span>{size}px</span>
        <button className="btn-primary" onClick={generateQR} style={{ marginTop: '20px' }}>
          Generate QR Code
        </button>
        {error && <div className="auth-error" style={{ marginTop: '16px' }}>{error}</div>}
        {qrUrl && (
          <div className="result-box" style={{ marginTop: '24px', textAlign: 'center' }}>
            <img src={qrUrl} alt="QR Code" style={{ maxWidth: '300px' }} />
            <button className="btn-primary" onClick={download} style={{ marginTop: '16px' }}>
              Download PNG
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QrCodeGenerator;

