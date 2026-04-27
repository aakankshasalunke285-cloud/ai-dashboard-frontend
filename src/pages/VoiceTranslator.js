import React, { useState, useRef } from "react";
import API from "../services/api";

const LANGS = ["Hindi","French","Spanish","German","Japanese","Arabic","Portuguese","Russian","Chinese","Italian"];

function VoiceTranslator() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Your browser does not support voice recognition."); return; }
    const r = new SR();
    r.lang = "en-US"; r.continuous = true; r.interimResults = true;
    r.onstart  = () => setListening(true);
    r.onresult = e => {
      let t = "";
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript + " ";
      setText(t);
    };
    r.onerror  = e => { alert("Mic error: " + e.error); setListening(false); };
    r.onend    = () => setListening(false);
    r.start();
    recognitionRef.current = r;
  };

  const stopListening = () => recognitionRef.current?.stop();

  const translate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await API.post("/translate", { text, language });
      setResult(res.data.result);
    } catch { setResult("Translation failed."); }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2 className="page-title">🎙️ Voice Translator</h2>
      <p className="page-subtitle">Speak, stop, and translate — all in one place</p>

      <div className="card">
        <span className="field-label">Translate To</span>
        <select value={language} onChange={e => setLanguage(e.target.value)}>
          {LANGS.map(l => <option key={l}>{l}</option>)}
        </select>

        <span className="field-label">Spoken Text</span>
        <textarea
          rows="5"
          value={text}
          readOnly
          placeholder="Your speech will appear here as you speak..."
          style={{ opacity: text ? 1 : 0.5 }}
        />

        {listening && (
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "4px 0 12px", color: "var(--accent2)", fontSize: "0.85rem", fontWeight: 600 }}>
            <div className="mic-waves">
              {[0,1,2,3,4].map(i => <span key={i} />)}
            </div>
            Listening...
          </div>
        )}

        <div className="btn-row">
          <button
            className={listening ? "btn-listening" : "btn-primary"}
            onClick={startListening}
            disabled={listening}
          >
            🎤 {listening ? "Listening..." : "Start"}
          </button>
          <button className="btn-secondary" onClick={stopListening} disabled={!listening}>
            ⏹ Stop
          </button>
          <button className="btn-primary" onClick={translate} disabled={loading || !text.trim()}>
            {loading ? <><span className="spinner" />Translating...</> : "🌍 Translate"}
          </button>
          <button className="btn-danger" onClick={() => { setText(""); setResult(""); }}>
            🗑 Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="result-box">
          <div className="result-header">
            <div className="result-dot" />
            <span className="result-label">Translation — {language}</span>
          </div>
          <div className="result-body">{result}</div>
        </div>
      )}
    </div>
  );
}

export default VoiceTranslator;