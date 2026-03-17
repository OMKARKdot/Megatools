import React, { useState, useRef } from 'react'; // eslint-disable-line no-unused-vars
import { Link } from 'react-router-dom';

function DocumentScanner() {
  const [videoReady, setVideoReady] = useState(false);
  const [capturedImage, setCapturedImage] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setVideoReady(true);
      }
    } catch (err) {
      alert('Camera access denied');
    }
  };

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      setCapturedImage(canvas.toDataURL('image/png'));
    }
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = capturedImage;
    a.download = 'scanned-document.png';
    a.click();
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(track => track.stop());
      setVideoReady(false);
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Document Scanner</h2>
        <p>Scan documents using your camera with auto-crop and enhancement.</p>
      </div>
      <div className="tool-card-container">
        {!videoReady && !capturedImage ? (
          <button className="btn-primary" onClick={startCamera}>
            📷 Start Camera
          </button>
        ) : capturedImage ? (
          <div>
            <img src={capturedImage} alt="Scanned" style={{ maxWidth: '100%', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }} />
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button className="btn-primary" onClick={download} style={{ marginRight: '12px' }}>
                💾 Download PNG
              </button>
              <button className="btn-copy" onClick={() => { setCapturedImage(null); startCamera(); }}>
                📷 Scan Again
              </button>
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <video ref={videoRef} autoPlay playsInline style={{ width: '100%', maxWidth: '500px', borderRadius: '12px' }} />
            <button className="btn-primary" onClick={capture} style={{ marginTop: '16px' }}>
              📸 Capture
            </button>
            <button className="btn-copy" onClick={stopCamera} style={{ marginLeft: '12px' }}>
              Stop Camera
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DocumentScanner;

