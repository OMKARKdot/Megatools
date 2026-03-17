import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function RegexTester() {
  const [pattern, setPattern] = useState('');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('Sample text for testing\nLine 2\nemail@example.com');
  const [matches, setMatches] = useState([]);

  const testRegex = () => {
    try {
      const regex = new RegExp(pattern, flags);
      const found = [...text.matchAll(regex)].map((match, i) => ({
        index: match.index,
        groups: match.groups,
        match: match[0],
        id: i
      }));
      setMatches(found);
    } catch (err) {
      setMatches([{ error: err.message }]);
    }
  };

  return (
    <div className="tool-page">
      <div className="tool-page-header">
        <Link to="/" className="back-link">
          ← Back to Tools
        </Link>
        <h2>Regex Tester</h2>
        <p>Test regular expressions with live matching and groups highlighting.</p>
      </div>
      <div className="tool-card-container">
        <div className="field-label">Regex Pattern</div>
        <input 
          value={pattern} 
          onChange={(e) => setPattern(e.target.value)} 
          placeholder="/email@domain\\.com/i"
          className="text-input"
        />
        <div className="field-label">Flags</div>
        <input 
          value={flags} 
          onChange={(e) => setFlags(e.target.value)} 
          placeholder="gi"
          className="text-input" 
          style={{ width: '100px' }}
        />
        <div className="field-label" style={{ marginTop: '20px' }}>Test Text</div>
        <textarea 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          className="text-input" 
          rows="8"
        />
        <button className="btn-primary" onClick={testRegex} style={{ marginTop: '16px' }}>
          Test Regex
        </button>
        {matches.length > 0 && (
          <div className="result-box" style={{ marginTop: '24px' }}>
            <h3>Matches ({matches.length})</h3>
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: '14px' }}>
              {matches.map((m, i) => (
                <div key={i}>
                  {m.error ? `Error: ${m.error}` : `Match ${i+1}: ${m.match} (index ${m.index}) ${m.groups ? JSON.stringify(m.groups) : ''}`}
                </div>
              ))}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegexTester;

