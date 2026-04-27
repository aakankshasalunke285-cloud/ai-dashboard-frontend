import React, { useState } from "react";
import API from "../services/api";

function CodeGenerator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!text.trim()) return;
    setLoading(true); setResult("");
    try {
      const res = await API.post("/code", { text });
      setResult(res.data.result);
    } catch { setResult("Something went wrong. Please try again."); }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2 className="page-title">💻 Code Generator</h2>
      <p className="page-subtitle">Describe what you want — get production-ready code</p>

      <div className="card">
        <span className="field-label">What do you want to build?</span>
        <textarea
          rows="7"
          placeholder="e.g. A React login form with email and password validation..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <div className="btn-row">
          <button className="btn-primary" onClick={submit} disabled={loading || !text.trim()}>
            {loading ? <><span className="spinner" /> Generating...</> : "⚡ Generate Code"}
          </button>
          <button className="btn-secondary" onClick={() => { setText(""); setResult(""); }}>Clear</button>
        </div>
      </div>

      {result && (
        <div className="result-box">
          <div className="result-header">
            <div className="result-dot" />
            <span className="result-label">Generated Code</span>
          </div>
          <div className="result-body">{result}</div>
        </div>
      )}
    </div>
  );
}

export default CodeGenerator;