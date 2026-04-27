import React, { useState } from "react";
import API from "../services/api";

const types = [
  { value: "improve",      label: "✨ Improve Prompt" },
  { value: "seo",          label: "🔍 SEO Prompt" },
  { value: "creative",     label: "🎨 Creative Prompt" },
  { value: "professional", label: "💼 Professional Prompt" },
];

function PromptTool() {
  const [text, setText] = useState("");
  const [type, setType] = useState("improve");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!text.trim()) return;
    setLoading(true); setResult("");
    try {
      const res = await API.post("/prompt", { text, type });
      setResult(res.data.result);
    } catch { setResult("Something went wrong. Please try again."); }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2 className="page-title">✨ Prompt Tool</h2>
      <p className="page-subtitle">Transform your prompts into powerful, polished text</p>

      <div className="card">
        <span className="field-label">Your Text</span>
        <textarea
          rows="7"
          placeholder="Enter your text or rough prompt here..."
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <span className="field-label">Mode</span>
        <select value={type} onChange={e => setType(e.target.value)}>
          {types.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>

        <div className="btn-row">
          <button className="btn-primary" onClick={submit} disabled={loading || !text.trim()}>
            {loading ? <><span className="spinner" /> Processing...</> : "✦ Generate"}
          </button>
          <button className="btn-secondary" onClick={() => { setText(""); setResult(""); }}>
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="result-box">
          <div className="result-header">
            <div className="result-dot" />
            <span className="result-label">Result</span>
          </div>
          <div className="result-body">{result}</div>
        </div>
      )}
    </div>
  );
}

export default PromptTool;