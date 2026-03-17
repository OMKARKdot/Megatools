import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";

function parseCsv(text) {
  return text
    .trim()
    .split("\n")
    .map((row) => row.split(",").map((cell) => cell.trim()));
}

function toCsv(data) {
  return data.map((row) => row.join(",")).join("\n");
}

function CsvEditor() {
  const [data, setData] = useState([
    ["Name", "Email", "Role"],
    ["John Doe", "john@example.com", "Developer"],
    ["Jane Smith", "jane@example.com", "Designer"],
    ["Bob Wilson", "bob@example.com", "Manager"],
  ]);
  const [fileName, setFileName] = useState("data");
  const fileRef = useRef();

  const updateCell = (row, col, value) => {
    const newData = data.map((r) => [...r]);
    newData[row][col] = value;
    setData(newData);
  };

  const addRow = () => {
    const cols = data[0]?.length || 3;
    setData([...data, Array(cols).fill("")]);
  };

  const addColumn = () => {
    setData(data.map((row, i) => [...row, i === 0 ? `Column ${row.length + 1}` : ""]));
  };

  const deleteRow = (index) => {
    if (data.length <= 1) return;
    setData(data.filter((_, i) => i !== index));
  };

  const deleteColumn = (colIndex) => {
    if (data[0].length <= 1) return;
    setData(data.map((row) => row.filter((_, i) => i !== colIndex)));
  };

  const importCsv = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const parsed = parseCsv(ev.target.result);
      if (parsed.length > 0) setData(parsed);
      setFileName(file.name.replace(/\.[^.]+$/, ""));
    };
    reader.readAsText(file);
  };

  const exportCsv = () => {
    const csv = toCsv(data);
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJson = () => {
    if (data.length < 2) return;
    const headers = data[0];
    const rows = data.slice(1).map((row) => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = row[i] || ""; });
      return obj;
    });
    const blob = new Blob([JSON.stringify(rows, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="tool-page" style={{ maxWidth: "1000px" }}>
      <div className="tool-page-header">
        <Link to="/" className="back-link">← Back to Tools</Link>
        <h2>CSV Editor</h2>
        <p>Edit spreadsheet data in a visual table. Import/export CSV and JSON.</p>
      </div>

      <div className="tool-card-container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "8px" }}>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn-copy" onClick={addRow}>+ Row</button>
            <button className="btn-copy" onClick={addColumn}>+ Column</button>
            <label className="btn-copy" style={{ cursor: "pointer" }}>
              📂 Import CSV
              <input type="file" accept=".csv,.txt" ref={fileRef} onChange={importCsv} style={{ display: "none" }} />
            </label>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button className="btn-copy" onClick={exportCsv}>💾 CSV</button>
            <button className="btn-copy" onClick={exportJson}>💾 JSON</button>
          </div>
        </div>

        <div className="csv-table-wrapper">
          <table className="csv-table">
            <tbody>
              {data.map((row, ri) => (
                <tr key={ri}>
                  <td className="csv-row-num">
                    {ri === 0 ? "#" : ri}
                  </td>
                  {row.map((cell, ci) => (
                    <td key={ci} className={ri === 0 ? "csv-header-cell" : "csv-cell"}>
                      <input
                        type="text"
                        value={cell}
                        onChange={(e) => updateCell(ri, ci, e.target.value)}
                        className={ri === 0 ? "csv-input header" : "csv-input"}
                      />
                    </td>
                  ))}
                  <td className="csv-action">
                    {ri > 0 && (
                      <button className="btn-remove" onClick={() => deleteRow(ri)} title="Delete row">✕</button>
                    )}
                    {ri === 0 && row.length > 1 && (
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>row</span>
                    )}
                  </td>
                </tr>
              ))}
              {data[0] && (
                <tr>
                  <td className="csv-row-num" />
                  {data[0].map((_, ci) => (
                    <td key={ci} className="csv-action" style={{ textAlign: "center" }}>
                      {data[0].length > 1 && (
                        <button className="btn-remove" onClick={() => deleteColumn(ci)} title="Delete column">✕</button>
                      )}
                    </td>
                  ))}
                  <td />
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: "12px", fontSize: "13px", color: "#64748b" }}>
          {data.length} rows × {data[0]?.length || 0} columns
        </div>
      </div>
    </div>
  );
}

export default CsvEditor;
