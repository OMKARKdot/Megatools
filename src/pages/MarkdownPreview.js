import React, { useState } from "react";
import { Link } from "react-router-dom";

function parseMarkdown(md) {
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Headers
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

  // Bold & Italic
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

  // Inline code
  html = html.replace(/`(.+?)`/g, '<code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:13px">$1</code>');

  // Unordered lists
  // eslint-disable-next-line no-useless-escape
  html = html.replace(/^- (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>");

  // Links
  html = html.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#2563eb">$1</a>');

  // Horizontal rule
  html = html.replace(/^---$/gm, "<hr style='border:none;border-top:1px solid #e2e8f0;margin:16px 0'>");

  // Paragraphs (blank lines)
  html = html.replace(/\n\n/g, "</p><p>");
  html = "<p>" + html + "</p>";
  html = html.replace(/<p>\s*<(h[1-3]|ul|hr)/g, "<$1");
  html = html.replace(/<\/(h[1-3]|ul|hr[^>]*)>\s*<\/p>/g, "</$1>");

  return html;
}

const SAMPLE = `# Welcome to Markdown Preview

This is a **bold** and *italic* text demo.

## Features

- Real-time preview
- Supports **bold**, *italic*, and ***both***
- Inline \`code\` formatting
- [Links](https://example.com) work too

---

### Try it yourself!

Edit this text to see the live preview update.`;

function MarkdownPreview() {
  const [markdown, setMarkdown] = useState(SAMPLE);

  return (
    <div className="tool-page" style={{ maxWidth: "1000px" }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Markdown Previewer</h2>
        <p>Write Markdown on the left, see the rendered preview on the right.</p>
      </div>

      <div className="markdown-split">
        <div className="markdown-editor">
          <div className="markdown-panel-header">Editor</div>
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write your markdown here..."
            style={{ minHeight: "400px", border: "none", borderRadius: "0 0 12px 12px" }}
          />
        </div>
        <div className="markdown-preview">
          <div className="markdown-panel-header">Preview</div>
          <div
            className="markdown-body"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(markdown) }}
          />
        </div>
      </div>
    </div>
  );
}

export default MarkdownPreview;
