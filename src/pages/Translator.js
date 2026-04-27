import React, { useState } from "react";
import API from "../services/api";

const LANGS = ["Hindi","French","Spanish","German","Japanese","Arabic","Portuguese","Russian","Chinese","Italian"];

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [custom, setCustom] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const targetLang = custom.trim() || language;

  const submit = async () => {
    if (!text.trim()) return;
    setLoading(true); setResult("");
    try {
      const res = await API.post("/translate", { text, language: targetLang });
      setResult(res.data.result);
    } catch { setResult("Translation failed. Please try again."); }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2 className="page-title">🌍 Translator</h2>
      <p className="page-subtitle">Translate instantly into any language on earth</p>

      <div className="card">
        <span className="field-label">Target Language</span>
        <select value={language} onChange={e => { setLanguage(e.target.value); setCustom(""); }}>
          {LANGS.map(l => <option key={l}>{l}</option>)}
        </select>

        <span className="field-label">Or type a custom language</span>
        <input
          placeholder="e.g. Swahili, Bengali, Thai..."
          value={custom}
          onChange={e => setCustom(e.target.value)}
        />

        <span className="field-label">Text to Translate</span>
        <textarea
          rows="6"
          placeholder="Enter the text you want to translate..."
          value={text}
          onChange={e => setText(e.target.value)}
        />

        <div className="btn-row">
          <button className="btn-primary" onClick={submit} disabled={loading || !text.trim()}>
            {loading ? <><span className="spinner" /> Translating...</> : `🌍 Translate to ${targetLang}`}
          </button>
          <button className="btn-secondary" onClick={() => { setText(""); setResult(""); }}>Clear</button>
        </div>
      </div>

      {result && (
        <div className="result-box">
          <div className="result-header">
            <div className="result-dot" />
            <span className="result-label">Translation — {targetLang}</span>
          </div>
          <div className="result-body">{result}</div>
        </div>
      )}
    </div>
  );
}

export default Translator;