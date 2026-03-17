import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

function ImageScanner() {
  const [file, setFile] = useState(null);
  const [scanned, setScanned] = useState(null);
  const canvasRef = useRef(null);

  const handleFile = (e) => {
    const imgFile = e.target.files[0];
    if (imgFile) {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        setFile(URL.createObjectURL(imgFile));
        setScanned(null);
      };
      img.src = URL.createObjectURL(imgFile);
    }
  };

  const enhance = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    // Simple enhance: contrast + grayscale-ish for 'scan'
    for (let i = 0; i < imageData.data.length; i += 4) {
      const avg = (imageData.data[i] + imageData.data[i+1] + imageData.data[i+2]) / 3;
      imageData.data[i] = avg * 1.3; // contrast
      imageData.data[i+1] = avg * 1.3;
      imageData.data[i+2] = avg * 1.3;
    }
    ctx.putImageData(imageData, 0, 0);
    setScanned(canvas.toDataURL('image/png'));
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Image Scanner</h2>
        <p>Enhance images to look like scanned documents with contrast adjustment.</p>
      </div>
      <div className="tool-card-container">
        <input type="file" accept="image/*" onChange={handleFile} />
        {file && (
          <div>
            <canvas ref={canvasRef} style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />
            <button className="btn-primary" onClick={enhance} style={{ marginTop: '16px' }}>
              🔍 Scan/Enhance
            </button>
            {scanned && (
              <div className="result-box" style={{ marginTop: '24px' }}>
                <h3>Scanned Image</h3>
                <a href={scanned} download="scanned.png" className="btn-primary">
                  💾 Download
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageScanner;

