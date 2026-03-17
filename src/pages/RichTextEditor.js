import React, { useState, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";

function RichTextEditor() {
  const editorRef = useRef();
  const [fileName, setFileName] = useState("document");
  const [wordCount, setWordCount] = useState(0);

  const updateWordCount = useCallback(() => {
    const text = editorRef.current?.innerText || "";
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    setWordCount(words);
  }, []);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const exportTxt = () => {
    const text = editorRef.current?.innerText || "";
    const blob = new Blob([text], { type: "text/plain" });
    downloadBlob(blob, `${fileName}.txt`);
  };

  const exportHtml = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${fileName}</title>
<style>body{font-family:Arial,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;line-height:1.7;color:#1e293b;}</style>
</head>
<body>${editorRef.current?.innerHTML || ""}</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    downloadBlob(blob, `${fileName}.html`);
  };

  const exportPdf = () => {
    const text = editorRef.current?.innerText || "";
    const doc = new jsPDF();
    const lines = doc.splitTextToSize(text, 170);
    let y = 20;

    doc.setFontSize(12);
    for (let i = 0; i < lines.length; i++) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }
      doc.text(lines[i], 20, y);
      y += 7;
    }
    doc.save(`${fileName}.pdf`);
  };

  const downloadBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    if (file.type === "text/html" || file.name.endsWith(".html")) {
      reader.onload = (ev) => {
        editorRef.current.innerHTML = ev.target.result;
        updateWordCount();
      };
      reader.readAsText(file);
    } else {
      reader.onload = (ev) => {
        editorRef.current.innerText = ev.target.result;
        updateWordCount();
      };
      reader.readAsText(file);
    }
    setFileName(file.name.replace(/\.[^.]+$/, ""));
  };

  return (
    <div className="tool-page" style={{ maxWidth: "900px" }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>Rich Text Editor</h2>
        <p>Write and format documents with a full toolbar. Export as TXT, HTML, or PDF.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <label className="field-label" style={{ marginBottom: 0, whiteSpace: "nowrap" }}>File name:</label>
          <input
            type="text"
            className="text-input"
            value={fileName}
            onChange={(e) => setFileName(e.target.value)}
            style={{ flex: 1 }}
          />
          <label className="btn-copy" style={{ cursor: "pointer", marginBottom: 0 }}>
            📂 Open
            <input type="file" accept=".txt,.html,.htm,.md" onChange={loadFile} style={{ display: "none" }} />
          </label>
        </div>

        <div className="editor-toolbar">
          <button onClick={() => execCommand("bold")} title="Bold"><b>B</b></button>
          <button onClick={() => execCommand("italic")} title="Italic"><i>I</i></button>
          <button onClick={() => execCommand("underline")} title="Underline"><u>U</u></button>
          <button onClick={() => execCommand("strikeThrough")} title="Strikethrough"><s>S</s></button>
          <span className="toolbar-divider" />
          <button onClick={() => execCommand("formatBlock", "h1")} title="Heading 1">H1</button>
          <button onClick={() => execCommand("formatBlock", "h2")} title="Heading 2">H2</button>
          <button onClick={() => execCommand("formatBlock", "h3")} title="Heading 3">H3</button>
          <button onClick={() => execCommand("formatBlock", "p")} title="Paragraph">¶</button>
          <span className="toolbar-divider" />
          <button onClick={() => execCommand("insertUnorderedList")} title="Bullet List">• List</button>
          <button onClick={() => execCommand("insertOrderedList")} title="Numbered List">1. List</button>
          <span className="toolbar-divider" />
          <button onClick={() => execCommand("justifyLeft")} title="Align Left">⫷</button>
          <button onClick={() => execCommand("justifyCenter")} title="Align Center">⫿</button>
          <button onClick={() => execCommand("justifyRight")} title="Align Right">⫸</button>
          <span className="toolbar-divider" />
          <button onClick={() => execCommand("removeFormat")} title="Clear Formatting">✕</button>
        </div>

        <div
          ref={editorRef}
          className="rich-editor-content"
          contentEditable
          onInput={updateWordCount}
          suppressContentEditableWarning
        >
          <h2>Welcome to the Rich Text Editor</h2>
          <p>Start typing your document here. Use the toolbar above to format your text with <b>bold</b>, <i>italic</i>, <u>underline</u>, and more.</p>
          <p>When you're done, export your work as TXT, HTML, or PDF using the buttons below.</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
          <span style={{ fontSize: "13px", color: "#64748b" }}>{wordCount} words</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn-copy" onClick={exportTxt}>💾 TXT</button>
            <button className="btn-copy" onClick={exportHtml}>💾 HTML</button>
            <button className="btn-primary" onClick={exportPdf} style={{ padding: "8px 16px", fontSize: "13px" }}>📥 PDF</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RichTextEditor;
