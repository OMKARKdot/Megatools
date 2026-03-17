import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";



const toolGroups = [
  {
    label: "📄 PDF Tools",
    items: [
      { path: "/pdf-maker", label: "PDF Maker" },
      { path: "/pdf-editor", label: "PDF Editor" },
      { path: "/pdf-compressor", label: "PDF Compressor" },
      { path: "/pdf-merger", label: "PDF Merger" },
      { path: "/pdf-splitter", label: "PDF Splitter" },
{ path: "/pdf-watermark", label: "PDF Watermark" },
      { path: "/pdf-rotator", label: "PDF Rotator" },
      { path: "/pdf-to-word", label: "PDF to Word" },
      { path: "/pdf-to-image", label: "PDF to Image" },
      { path: "/image-to-pdf", label: "Image to PDF" },
    ],
  },
  {
    label: "🖼️ Image Tools",
    items: [
      { path: "/image-resizer", label: "Image Resizer" },
      { path: "/image-compressor", label: "Image Compressor" },
      { path: "/image-converter", label: "Image Converter" },
      { path: "/image-cropper", label: "Image Cropper" },
      { path: "/image-filters", label: "Image Filters" },
      { path: "/image-watermark", label: "Image Watermark" },
{ path: "/image-rotator", label: "Image Rotator" },
      { path: "/image-to-base64", label: "Image to Base64" },
      { path: "/image-scanner", label: "Image Scanner" },
    ],
  },
  {
    label: "📝 Documents",
    items: [
{ path: "/rich-text-editor", label: "Rich Text Editor" },
      { path: "/csv-editor", label: "CSV Editor" },
      { path: "/markdown-preview", label: "Markdown Preview" },
      { path: "/document-scanner", label: "Document Scanner" },
      { path: "/excel-editor", label: "Excel Editor" },
      { path: "/ppt-viewer", label: "PPT Viewer" },
      { path: "/office-converter", label: "Office Converter" },
    ],
  },
  {
    label: "🛠️ Dev Tools",
    items: [
      { path: "/json-formatter", label: "JSON Formatter" },
      { path: "/base64", label: "Base64 Tool" },
      { path: "/uuid-generator", label: "UUID Generator" },
      { path: "/url-encoder", label: "URL Encoder" },
      { path: "/code-editor", label: "Code Editor" },
      { path: "/html-css-editor", label: "HTML/CSS Editor" },
    ],
  },
  {
    label: "✨ Utilities",
    items: [
      { path: "/word-counter", label: "Word Counter" },
      { path: "/password-generator", label: "Password Generator" },
      { path: "/lorem-generator", label: "Lorem Ipsum" },
      { path: "/color-converter", label: "Color Converter" },
    ],
  },
];

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <div className="logo-icon">M</div>
          <h2>Mega<span>Tools</span></h2>
        </Link>

        <div className="navbar-tab-group">
            <Link to="/" className={`navbar-tab ${location.pathname === "/" ? "active" : ""}`}>Home</Link>
            {user ? (
              <>
                <button
                  className="navbar-tab navbar-tab-profile"
                  onClick={() => setProfileOpen(!profileOpen)}
                >
                  <div className="navbar-tab-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  {user.name.split(" ")[0]} ▾
                </button>
                {profileOpen && (
                  <>
                    <div className="profile-overlay" onClick={() => setProfileOpen(false)} />
                    <div className="navbar-profile-dropdown">
                      <div className="profile-dropdown-header">
                        <div className="profile-dropdown-avatar">{user.name.charAt(0).toUpperCase()}</div>
                        <div>
                          <div className="profile-dropdown-name">{user.name}</div>
                          <div className="profile-dropdown-email">{user.email}</div>
                        </div>
                      </div>
                      <div className="profile-dropdown-divider" />
                      <button
                        className="profile-dropdown-item profile-logout"
                        onClick={() => { setProfileOpen(false); logout(); navigate("/"); }}
                      >
                        🚪 Sign out
                      </button>
                    </div>
                  </>
                )}
              </>
            ) : (
              <>
                <Link to="/login" className={`navbar-tab ${location.pathname === "/login" ? "active" : ""}`}>Log In</Link>
                <Link to="/signup" className={`navbar-tab ${location.pathname === "/signup" ? "active" : ""}`}>Sign Up</Link>
              </>
            )}
          </div>



        <button
          className={`hamburger ${mobileOpen ? "open" : ""}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <Link to="/" className="navbar-brand">
                <div className="logo-icon">M</div>
                <h2>Mega<span>Tools</span></h2>
              </Link>
              <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
            </div>
            <div className="mobile-menu-body">
              <Link to="/" className="mobile-menu-link">🏠 Home</Link>
              {!user ? (
                <div className="mobile-auth-links">
                  <Link to="/login" className="mobile-menu-link">🔑 Login</Link>
                </div>
              ) : (

                <div className="mobile-auth-links">
                  <span className="mobile-menu-link">👤 {user.name}</span>
                  <button className="mobile-menu-link mobile-logout-btn" onClick={() => { logout(); navigate("/"); }}>🚪 Log Out</button>
                </div>
              )}
              {toolGroups.map((group) => (
                <div key={group.label} className="mobile-menu-group">
                  <div className="mobile-menu-heading">{group.label}</div>
                  {group.items.map((t) => (
                    <Link
                      key={t.path}
                      to={t.path}
                      className={`mobile-menu-link ${location.pathname === t.path ? "active" : ""}`}
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
