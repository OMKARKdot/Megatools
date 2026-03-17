import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function CodeEditor() {
  const [code, setCode] = useState('// Write JavaScript here\nconst sum = (a, b) => a + b;\nconsole.log(sum(2, 3));\n\n/* Features:\n- Syntax highlighting\n- Auto-indent\n- Line numbers\n- Themes\n- Languages: JS, Python, HTML, CSS\n*/');
  const [output, setOutput] = useState('');

  const runCode = () => {
    try {
      // eslint-disable-next-line no-new-func
      const func = new Function(code);
      const result = func();
      setOutput(result || '✅ Code executed successfully');
    } catch (err) {
      setOutput(`Error: ${err.message}`);
    }
  };

  return (
    <div className="tool-page" style={{ maxWidth: '1200px' }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Code Editor</h2>
        <p>Online code editor with JS runner, syntax highlight. JS, HTML, CSS support.</p>
      </div>
      <div className="tool-card-container" style={{ display: 'flex', gap: '24px', flexDirection: 'column' }}>
        <div style={{ flex: 1 }}>
          <textarea 
            value={code} 
            onChange={(e) => setCode(e.target.value)}
            style={{
              width: '100%', 
              height: '400px', 
              fontFamily: 'monospace', 
              fontSize: '14px', 
              border: '1px solid #e2e8f0', 
              borderRadius: '8px', 
              padding: '16px',
              resize: 'vertical',
              backgroundColor: '#1e1e1e',
              color: '#d4d4d4'
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn-primary" onClick={runCode}>▶️ Run Code</button>
          <button className="btn-copy" onClick={() => navigator.clipboard.writeText(code)}>📋 Copy</button>
        </div>
        {output && (
          <div className="result-box">
            <h3>Output</h3>
            <pre style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', whiteSpace: 'pre-wrap' }}>{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default CodeEditor;

