import React, { useState } from "react";
import axios from "axios";

const METHODS = ["GET","POST","PUT","DELETE"];
const METHOD_COLOR = { GET: "tag-teal", POST: "tag-purple", PUT: "tag-pink", DELETE: "tag-pink" };

function ApiTester() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("");
  const [body, setBody] = useState("");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!url.trim()) return;
    setLoading(true); setResult(""); setStatus(null);
    try {
      let response;
      if (method === "GET")    response = await axios.get(url);
      if (method === "POST")   response = await axios.post(url, JSON.parse(body || "{}"));
      if (method === "PUT")    response = await axios.put(url, JSON.parse(body || "{}"));
      if (method === "DELETE") response = await axios.delete(url);
      setStatus({ code: response.status, ok: true });
      setResult(JSON.stringify(response.data, null, 2));
    } catch (err) {
      setStatus({ code: err.response?.status || "ERR", ok: false });
      setResult(err.message || "Request failed.");
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <h2 className="page-title">🔌 API Tester</h2>
      <p className="page-subtitle">Test any REST endpoint right in your browser</p>

      <div className="card">
        <span className="field-label">HTTP Method</span>
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {METHODS.map(m => (
            <button
              key={m}
              className={method === m ? "btn-primary" : "btn-secondary"}
              style={{ padding: "9px 18px", fontSize: "0.85rem" }}
              onClick={() => setMethod(m)}
            >
              {m}
            </button>
          ))}
        </div>

        <span className="field-label">Endpoint URL</span>
        <input
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://api.example.com/data"
        />

        {(method === "POST" || method === "PUT") && (
          <>
            <span className="field-label">Request Body (JSON)</span>
            <textarea
              rows="5"
              placeholder={'{\n  "key": "value"\n}'}
              value={body}
              onChange={e => setBody(e.target.value)}
            />
          </>
        )}

        <div className="btn-row">
          <button className="btn-primary" onClick={submit} disabled={loading || !url.trim()}>
            {loading ? <><span className="spinner" />Sending...</> : `▶ Send ${method}`}
          </button>
          <button className="btn-secondary" onClick={() => { setUrl(""); setBody(""); setResult(""); setStatus(null); }}>
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="result-box">
          <div className="result-header">
            <div className="result-dot" style={{ background: status?.ok ? "var(--accent3)" : "var(--accent2)" }} />
            <span className="result-label">Response</span>
            {status && (
              <span className={`tag ${status.ok ? "tag-teal" : "tag-pink"}`} style={{ marginLeft: "auto" }}>
                {status.code}
              </span>
            )}
          </div>
          <div className="result-body">{result}</div>
        </div>
      )}
    </div>
  );
}

export default ApiTester;