import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Black<span>Pearl</span></h3>
            <p>BlackPearl Technologies - Empowering developers with cutting-edge online tools platform. 100% client-side processing for privacy and speed.</p>
            <div className="company-info">
              <strong>BlackPearl Technologies</strong><br />
              Innovating web tools since 2024<br />
              contact@blackpearl.tech | +91 80077933
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-links-col">
              <h4>About Us</h4>
              <Link to="/">Our Mission</Link>
              <Link to="/">Team</Link>
              <Link to="/">Careers</Link>
              <Link to="/">Press</Link>
            </div>
            <div className="footer-links-col">
              <h4>PDF Tools</h4>
              <Link to="/pdf-maker">PDF Maker</Link>
              <Link to="/pdf-editor">PDF Editor</Link>
              <Link to="/pdf-compressor">PDF Compressor</Link>
              <Link to="/pdf-merger">PDF Merger</Link>
              <Link to="/pdf-splitter">PDF Splitter</Link>
            </div>
            <div className="footer-links-col">
              <h4>Image Tools</h4>
              <Link to="/image-resizer">Image Resizer</Link>
              <Link to="/image-compressor">Image Compressor</Link>
              <Link to="/image-converter">Image Converter</Link>
              <Link to="/image-cropper">Image Cropper</Link>
              <Link to="/image-filters">Image Filters</Link>
            </div>
            <div className="footer-links-col">
              <h4>Company</h4>
              <Link to="/">Privacy Policy</Link>
              <Link to="/">Terms of Service</Link>
              <Link to="/">Support</Link>
              <Link to="/">Contact</Link>
            </div>
          </div>
        </div>


      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BlackPearl. All rights reserved.</p>
        <p>Built with ⚡ for the web</p>
      </div>
    </footer>
  );
}

export default Footer;
