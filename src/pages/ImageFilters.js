import React, { useState, useRef, useCallback } from "react"; // eslint-disable-line no-unused-vars
import { Link } from "react-router-dom";

const DEFAULT_FILTERS = {
  brightness: 100,
  contrast: 100,
  saturate: 100,
  grayscale: 0,
  sepia: 0,
  blur: 0,
  hueRotate: 0,
  invert: 0,
};

function ImageFilters() {
  const [image, setImage] = useState(null);
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });
  const [status, setStatus] = useState("");
  const fileRef = useRef();
  const canvasRef = useRef();
  const previewRef = useRef();

  const handleUpload = useCallback((e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) { setStatus("⚠ Please select a valid image."); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setImage({ url, name: file.name, element: img });
      setFilters({ ...DEFAULT_FILTERS });
      setStatus("");
    };
    img.src = url;
  }, []);

  const filterString = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px) hue-rotate(${filters.hueRotate}deg) invert(${filters.invert}%)`;

  const updateFilter = (key, val) => {
    setFilters({ ...filters, [key]: Number(val) });
  };

  const download = () => {
    if (!image) return;
    const canvas = canvasRef.current;
    canvas.width = image.element.width;
    canvas.height = image.element.height;
    const ctx = canvas.getContext("2d");
    ctx.filter = filterString;
    ctx.drawImage(image.element, 0, 0);
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `filtered_${image.name}`;
      a.click();
      URL.revokeObjectURL(url);
      setStatus("✅ Filtered image downloaded!");
    }, "image/png");
  };

  const sliders = [
    { key: "brightness", label: "Brightness", min: 0, max: 200, unit: "%" },
    { key: "contrast", label: "Contrast", min: 0, max: 200, unit: "%" },
    { key: "saturate", label: "Saturation", min: 0, max: 200, unit: "%" },
    { key: "grayscale", label: "Grayscale", min: 0, max: 100, unit: "%" },
    { key: "sepia", label: "Sepia", min: 0, max: 100, unit: "%" },
    { key: "blur", label: "Blur", min: 0, max: 20, unit: "px" },
    { key: "hueRotate", label: "Hue Rotate", min: 0, max: 360, unit: "°" },
    { key: "invert", label: "Invert", min: 0, max: 100, unit: "%" },
  ];

  const presets = [
    { label: "Original", values: { ...DEFAULT_FILTERS } },
    { label: "Grayscale", values: { ...DEFAULT_FILTERS, grayscale: 100 } },
    { label: "Vintage", values: { ...DEFAULT_FILTERS, sepia: 60, saturate: 80, contrast: 110 } },
    { label: "Vivid", values: { ...DEFAULT_FILTERS, saturate: 160, contrast: 120, brightness: 105 } },
    { label: "Dramatic", values: { ...DEFAULT_FILTERS, contrast: 150, brightness: 90, saturate: 60 } },
    { label: "Warm", values: { ...DEFAULT_FILTERS, sepia: 30, brightness: 105, hueRotate: 10 } },
    { label: "Cool", values: { ...DEFAULT_FILTERS, hueRotate: 200, brightness: 105, saturate: 80 } },
    { label: "Negative", values: { ...DEFAULT_FILTERS, invert: 100 } },
  ];

  return (
    <div className="tool-page" style={{ maxWidth: "900px" }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Image Filters</h2>
        <p>Apply filters like brightness, contrast, grayscale, sepia, blur and more.</p>
      </div>
      <div className="tool-card-container">
        <div className={`file-upload-zone${image ? " has-file" : ""}`}>
          <input type="file" accept="image/*" ref={fileRef} onChange={handleUpload} style={{ display: "none" }} />
          <div className="file-upload-icon">🎨</div>
          <p className="file-upload-text">{image ? image.name : "Upload an image to get started"}</p>
          <button className="file-upload-btn" onClick={() => fileRef.current.click()}>
            📂 {image ? "Change Image" : "Choose Image"}
          </button>
          {!image && <p className="file-upload-or">or drag & drop your image here</p>}
        </div>
        {image && (
          <>
            <div style={{ marginTop: "20px" }}>
              <label className="field-label">Presets</label>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "6px" }}>
                {presets.map((p) => (
                  <button className="btn-copy" key={p.label} onClick={() => setFilters(p.values)}>{p.label}</button>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "20px" }}>
              {sliders.map((s) => (
                <div key={s.key} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <label style={{ fontSize: "12px", fontWeight: 600, color: "#64748b", minWidth: "80px" }}>{s.label}</label>
                  <input type="range" min={s.min} max={s.max} value={filters[s.key]} onChange={(e) => updateFilter(s.key, e.target.value)} style={{ flex: 1, accentColor: "#2563eb" }} />
                  <span style={{ fontSize: "12px", color: "#94a3b8", minWidth: "40px" }}>{filters[s.key]}{s.unit}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
              <button className="btn-primary" onClick={download}>📥 Download Filtered Image</button>
              <button className="btn-copy" onClick={() => setFilters({ ...DEFAULT_FILTERS })}>Reset All</button>
            </div>

            <div style={{ marginTop: "16px", textAlign: "center" }}>
              <img ref={previewRef} src={image.url} alt="Filtered preview" style={{ maxWidth: "100%", maxHeight: "350px", borderRadius: "10px", border: "1px solid #e2e8f0", filter: filterString, transition: "filter 0.15s ease" }} />
            </div>
          </>
        )}
        {status && (
          <p style={{ marginTop: "16px", fontSize: "14px", fontWeight: 500, color: "#16a34a" }}>{status}</p>
        )}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
}

export default ImageFilters;
