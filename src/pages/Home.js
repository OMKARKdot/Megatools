import React, { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SearchBar from "../components/SearchBar";



const tabs = [
  { id: 'all', label: 'All Tools', icon: '✨' },
  { id: 'pdf', label: 'PDF Tools', icon: '📄' },
  { id: 'image', label: 'Image Tools', icon: '🖼️' },
  { id: 'docs', label: 'Documents', icon: '📑' },
  { id: 'dev', label: 'Dev Tools', icon: '🛠️' },
  { id: 'utils', label: 'Utilities', icon: '✨' },
];

const sectionIds = ['pdf', 'image', 'docs', 'dev', 'utils'];

const toolSections = [
  {
    heading: "📄 PDF Tools",
    tools: [
      { path: "/pdf-maker", icon: "📝", color: "blue", title: "PDF Maker", desc: "Create professional PDF documents from your text content instantly." },
      { path: "/pdf-editor", icon: "✏️", color: "purple", title: "PDF Editor", desc: "Upload a PDF and add text annotations to any page." },
      { path: "/pdf-compressor", icon: "🗜️", color: "green", title: "PDF Compressor", desc: "Reduce PDF file size by re-optimizing the internal structure." },
      { path: "/pdf-merger", icon: "🔗", color: "orange", title: "PDF Merger", desc: "Combine multiple PDF files into one document." },
      { path: "/pdf-splitter", icon: "✂️", color: "cyan", title: "PDF Splitter", desc: "Extract specific pages or split into individual files." },
      { path: "/pdf-watermark", icon: "💧", color: "pink", title: "PDF Watermark", desc: "Add a custom text watermark to every page of your PDF." },
      { path: "/pdf-rotator", icon: "🔄", color: "blue", title: "PDF Rotator", desc: "Rotate individual pages or all pages by 90°, 180°, or 270°." },
      { path: "/pdf-to-word", icon: "📄", color: "orange", title: "PDF to Word", desc: "Convert PDF documents to editable Word (.docx) format." },
      { path: "/pdf-to-image", icon: "🖼️", color: "green", title: "PDF to Image", desc: "Extract each PDF page as high-quality PNG/JPEG images." },
      { path: "/image-to-pdf", icon: "🖼️", color: "purple", title: "Image to PDF", desc: "Convert one or more images into a single PDF document." },
    ],
  },
  {
    heading: "🖼️ Image Tools",
    tools: [
      { path: "/image-resizer", icon: "📐", color: "blue", title: "Image Resizer", desc: "Resize images by exact dimensions, percentage, or quick presets." },
      { path: "/image-compressor", icon: "🗜️", color: "green", title: "Image Compressor", desc: "Reduce image file size with adjustable JPEG quality control." },
      { path: "/image-converter", icon: "🔄", color: "orange", title: "Image Converter", desc: "Convert images between PNG, JPEG, WebP, and BMP formats." },
      { path: "/image-cropper", icon: "✂️", color: "cyan", title: "Image Cropper", desc: "Crop images by specifying exact pixel coordinates and dimensions." },
      { path: "/image-filters", icon: "🎨", color: "purple", title: "Image Filters", desc: "Apply brightness, contrast, grayscale, sepia, blur, and more." },
      { path: "/image-watermark", icon: "💧", color: "pink", title: "Image Watermark", desc: "Add custom text watermarks with full control over placement." },
      { path: "/image-rotator", icon: "🔄", color: "green", title: "Image Rotator", desc: "Rotate images by 90° increments and flip horizontally or vertically." },
      { path: "/image-to-base64", icon: "🔣", color: "orange", title: "Image to Base64", desc: "Convert any image to a Base64 data URI for embedding in code." },
      { path: "/image-scanner", icon: "🔍", color: "purple", title: "Image Scanner", desc: "Enhance images to scanned document look with contrast filter." },
    ],
  },
  {
    heading: "📑 Document Editors",
    tools: [
      { path: "/rich-text-editor", icon: "📰", color: "cyan", title: "Rich Text Editor", desc: "Full WYSIWYG editor with formatting toolbar. Export to TXT, HTML, or PDF." },
      { path: "/csv-editor", icon: "📊", color: "pink", title: "CSV Editor", desc: "Edit spreadsheet data visually in a table. Export CSV or JSON." },
      { path: "/markdown-preview", icon: "✍️", color: "green", title: "Markdown Previewer", desc: "Write Markdown and see a live rendered preview side by side." },
      { path: "/document-scanner", icon: "📷", color: "cyan", title: "Document Scanner", desc: "Scan documents using camera with auto-crop enhancement." },
      { path: "/excel-editor", icon: "📊", color: "blue", title: "Excel Editor", desc: "Edit Excel spreadsheets online. Import/export XLSX files." },
      { path: "/ppt-viewer", icon: "📽️", color: "purple", title: "PPT Viewer", desc: "View PowerPoint presentations with slide navigation." },
      { path: "/office-converter", icon: "🔄", color: "orange", title: "Office Converter", desc: "Convert Word, Excel, PowerPoint to PDF and other formats." },
    ],
  },
  {
    heading: "🛠️ Developer Tools",
    tools: [
      { path: "/json-formatter", icon: "{ }", color: "green", title: "JSON Formatter", desc: "Beautify and validate your JSON data with proper indentation." },
      { path: "/base64", icon: "🔒", color: "orange", title: "Base64 Encoder / Decoder", desc: "Encode text to Base64 or decode Base64 strings instantly." },
      { path: "/uuid-generator", icon: "🆔", color: "cyan", title: "UUID Generator", desc: "Generate random UUID v4 identifiers for your applications." },
      { path: "/url-encoder", icon: "🔗", color: "blue", title: "URL Encoder / Decoder", desc: "Encode or decode URL components for web addresses." },
      { path: "/code-editor", icon: "💻", color: "purple", title: "Code Editor", desc: "Online JS code editor with runner and syntax highlighting." },
      { path: "/html-css-editor", icon: "🌐", color: "green", title: "HTML/CSS Editor", desc: "Live HTML/CSS editor with real-time iframe preview." },
    ],
  },
  {
    heading: "✨ Utilities",
    tools: [
      { path: "/word-counter", icon: "📝", color: "blue", title: "Word Counter", desc: "Count words, characters, and sentences with real-time analysis." },
      { path: "/password-generator", icon: "🔐", color: "purple", title: "Password Generator", desc: "Generate strong, secure passwords with a single click." },
      { path: "/lorem-generator", icon: "📄", color: "pink", title: "Lorem Ipsum Generator", desc: "Generate placeholder text paragraphs for your designs." },
      { path: "/color-converter", icon: "🎨", color: "purple", title: "Color Converter", desc: "Convert colors between HEX, RGB, and HSL formats." },
    ],
  },
];

const allTools = toolSections.flatMap((s) => s.tools);

const faqs = [
  { q: "Is MegaTools really free?", a: "Yes! All tools are 100% free with no hidden costs, no subscriptions, and no usage limits. We believe essential tools should be accessible to everyone." },
  { q: "Do you upload my files to any server?", a: "No. All processing happens entirely in your browser. Your files and data never leave your device — we have zero servers for file processing." },
  { q: "Do I need to create an account?", a: "No account or sign-up is needed. Just open any tool and start using it immediately. No email, no registration, no hassle." },
  { q: "What file formats are supported?", a: "Our PDF tools support all standard PDFs. Image tools support PNG, JPEG, WebP, BMP, and more. Document tools work with TXT, HTML, CSV, JSON, and Markdown." },
  { q: "Can I use MegaTools on my phone?", a: "Absolutely! MegaTools is fully responsive and works beautifully on smartphones, tablets, and desktop browsers." },
  { q: "How do I report a bug or request a feature?", a: "We'd love to hear from you! Use the contact link in the footer or reach out to us on social media. We actively review all feedback." },
];

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item ${open ? "open" : ""}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{faq.q}</span>
        <span className="faq-icon">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="faq-answer">{faq.a}</div>}
    </div>
  );
}

function useInView() {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, className, style }) {
  const [ref, visible] = useInView();
  return (
    <section
      ref={ref}
      className={`${className} fade-in-section ${visible ? "visible" : ""}`}
      style={style}
    >
      {children}
    </section>
  );
}

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || "");
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (search) {
      setActiveTab('all');
      setSearchParams({ q: search });
    } else {
      setSearchParams({});
    }
  }, [search, setSearchParams]);


  const hasSearch = search.trim();
  let filteredSections;
  
  if (hasSearch) {
    filteredSections = [{
      heading: `🔍 Search Results for "${search}"`,
      tools: allTools.filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.desc.toLowerCase().includes(search.toLowerCase())
      ),
    }];
  } else if (activeTab !== 'all') {
    const tabIndex = sectionIds.indexOf(activeTab);
    if (tabIndex !== -1) {
      filteredSections = [toolSections[tabIndex]];
    } else {
      filteredSections = toolSections;
    }
  } else {
    filteredSections = toolSections;
  }

  return (
    <>
      <section className="hero">
        <div className="hero-content hero-animate">
          <div className="hero-badge">✦ Free Online Tools</div>
          <h1>
            All-In-One <span className="highlight">Developer Tools</span> Platform
          </h1>
          <p>
            Powerful, fast, and free online utilities designed for developers
            and professionals. No sign-up required.
          </p>

          <SearchBar
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (e.target.value.trim()) setActiveTab('all');
            }}
            onSearch={() => {}} // Optional trigger
            placeholder="Search 27+ tools... (e.g. PDF, resize, compress)"
            homeMode={true}
            autoFocus={true}
          />


          <div className="hero-stats">
            <div className="stat">
              <div className="stat-value">27+</div>
              <div className="stat-label">Free Tools</div>
            </div>
            <div className="stat">
              <div className="stat-value">100%</div>
              <div className="stat-label">Client-Side</div>
            </div>
            <div className="stat">
              <div className="stat-value">🔒</div>
              <div className="stat-label">Privacy Guaranteed</div>
            </div>
          </div>
        </div>
      </section>

      {!hasSearch && (
        <div className="tabs-container">
          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {filteredSections.map((section) =>
        section.tools.length > 0 ? (
          <AnimatedSection className="tools-section" key={section.heading}>
            <div className="section-header">
              <h2>{section.heading}</h2>
            </div>
            <div className="grid">
              {section.tools.map((tool) => (
                <Link to={tool.path} className="tool-card" key={tool.path}>
                  <div className={`tool-icon ${tool.color}`}>{tool.icon}</div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                  <span className="card-arrow">Try it now →</span>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        ) : null
      )}

      {search.trim() && filteredSections[0].tools.length === 0 && (
        <div className="tools-section" style={{ textAlign: "center" }}>
          <div className="section-header">
            <h2>No tools found</h2>
            <p>Try a different search term like "pdf", "image", "json", or "password".</p>
          </div>
        </div>
      )}

      {!search.trim() && (
        <>
          <AnimatedSection className="how-it-works">
            <div className="section-header">
              <h2>How It Works</h2>
              <p>Three simple steps to get things done.</p>
            </div>
            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">1</div>
                <h3>Choose a Tool</h3>
                <p>Browse or search from 27+ tools across PDF, image, document, and developer categories.</p>
              </div>
              <div className="step-card">
                <div className="step-number">2</div>
                <h3>Upload or Enter Data</h3>
                <p>Upload your files or enter text. Everything processes instantly in your browser — nothing is uploaded.</p>
              </div>
              <div className="step-card">
                <div className="step-number">3</div>
                <h3>Download Results</h3>
                <p>Get your processed files instantly. Download converted, compressed, or edited results in one click.</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="faq-section">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about MegaTools.</p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <FaqItem key={i} faq={faq} />
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection className="cta-section">
            <div className="cta-content">
              <h2>Ready to Get Started?</h2>
              <p>Join thousands of developers and professionals who use MegaTools every day. No sign-up. No cost. Just tools that work.</p>
              <div className="cta-buttons">
                <button type="button" onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); }} className="btn-primary cta-btn">
                  🚀 Explore All Tools
                </button>
              </div>
            </div>
          </AnimatedSection>
        </>
      )}
    </>
  );
}

export default Home;
