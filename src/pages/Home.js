import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const tools = [
  { to: "/prompt",    icon: "✨", name: "Prompt Tool",       desc: "Improve, SEO-optimize, or rewrite your prompts in seconds.",     c1: "#6c63ff", c2: "#9b8dfc" },
  { to: "/code",      icon: "💻", name: "Code Generator",    desc: "Describe what you want to build and get clean code instantly.",   c1: "#00d4aa", c2: "#00a884" },
  { to: "/translate", icon: "🌍", name: "Translator",        desc: "Translate any text into any language with one click.",            c1: "#ff6b9d", c2: "#ff8fab" },
  { to: "/voice",     icon: "🎙️", name: "Voice Translator",  desc: "Speak naturally and get live translations in real time.",         c1: "#f59e0b", c2: "#fbbf24" },
  { to: "/test",      icon: "🔌", name: "API Tester",        desc: "Test GET, POST, PUT and DELETE endpoints right here.",            c1: "#6c63ff", c2: "#ff6b9d" },
];

function SplashScreen({ onDone }) {
  const [phase, setPhase] = useState("enter"); // enter → hold → exit

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("hold"), 100);
    const t2 = setTimeout(() => setPhase("exit"), 2600);
    const t3 = setTimeout(() => onDone(), 3300);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onDone]);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center",
      flexDirection: "column", gap: 0,
      background: "#060610",
      transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22,1,0.36,1)",
      opacity: phase === "exit" ? 0 : 1,
      transform: phase === "exit" ? "scale(1.04)" : "scale(1)",
      pointerEvents: phase === "exit" ? "none" : "all",
    }}>
      {/* Radial glow blobs */}
      <div style={{
        position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none"
      }}>
        <div style={{
          position: "absolute", top: "20%", left: "15%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(108,99,255,0.22) 0%, transparent 70%)",
          animation: "splashBlob1 3s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", bottom: "15%", right: "10%",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,107,157,0.18) 0%, transparent 70%)",
          animation: "splashBlob2 3.5s ease-in-out infinite alternate",
        }} />
        <div style={{
          position: "absolute", top: "55%", left: "50%",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,212,170,0.12) 0%, transparent 70%)",
          animation: "splashBlob1 4s ease-in-out infinite alternate-reverse",
        }} />
      </div>

      {/* Orbiting ring */}
      <div style={{
        position: "relative", marginBottom: 36,
        transition: "opacity 0.6s ease 0.2s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 0.2s",
        opacity: phase === "enter" ? 0 : 1,
        transform: phase === "enter" ? "scale(0.5) rotate(-90deg)" : "scale(1) rotate(0deg)",
      }}>
        {/* Outer orbit ring */}
        <div style={{
          width: 120, height: 120, borderRadius: "50%",
          border: "1.5px solid rgba(108,99,255,0.3)",
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          animation: "orbitSpin 4s linear infinite",
        }}>
          <div style={{
            position: "absolute", top: -4, left: "50%", marginLeft: -4,
            width: 8, height: 8, borderRadius: "50%",
            background: "linear-gradient(135deg,#6c63ff,#ff6b9d)",
            boxShadow: "0 0 12px rgba(108,99,255,0.8)",
          }} />
        </div>
        {/* Inner orbit ring */}
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          border: "1px solid rgba(255,107,157,0.25)",
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
          animation: "orbitSpin 2.5s linear infinite reverse",
        }}>
          <div style={{
            position: "absolute", top: -3, left: "50%", marginLeft: -3,
            width: 6, height: 6, borderRadius: "50%",
            background: "#ff6b9d",
            boxShadow: "0 0 8px rgba(255,107,157,0.9)",
          }} />
        </div>
        {/* Center icon */}
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: "linear-gradient(135deg,#6c63ff 0%,#ff6b9d 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28,
          boxShadow: "0 0 40px rgba(108,99,255,0.6), 0 0 80px rgba(108,99,255,0.2)",
          animation: "iconPulse 2s ease-in-out infinite",
        }}>⚡</div>
      </div>

      {/* Title */}
      <div style={{
        transition: "opacity 0.7s ease 0.45s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.45s",
        opacity: phase === "enter" ? 0 : 1,
        transform: phase === "enter" ? "translateY(20px)" : "translateY(0)",
        textAlign: "center",
      }}>
        <h1 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(2.6rem, 7vw, 4.8rem)",
          fontWeight: 900,
          letterSpacing: "-3px",
          lineHeight: 1.05,
          background: "linear-gradient(135deg, #ffffff 20%, #a09dff 55%, #ff6b9d 90%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          margin: 0,
        }}>
          AI Dashboard
        </h1>
        <p style={{
          fontFamily: "'Outfit', sans-serif",
          color: "rgba(240,240,255,0.4)",
          fontSize: "0.9rem",
          letterSpacing: "4px",
          textTransform: "uppercase",
          fontWeight: 500,
          marginTop: 12,
          transition: "opacity 0.7s ease 0.65s",
          opacity: phase === "enter" ? 0 : 1,
        }}>
          Powered by AI
        </p>
      </div>

      {/* Loading bar */}
      <div style={{
        marginTop: 52,
        width: 200, height: 2,
        borderRadius: 99,
        background: "rgba(255,255,255,0.06)",
        overflow: "hidden",
        transition: "opacity 0.5s ease 0.8s",
        opacity: phase === "enter" ? 0 : 1,
      }}>
        <div style={{
          height: "100%", borderRadius: 99,
          background: "linear-gradient(90deg, #6c63ff, #ff6b9d)",
          animation: "loadBar 2s cubic-bezier(0.4,0,0.2,1) forwards 0.3s",
          width: 0,
        }} />
      </div>

      <style>{`
        @keyframes splashBlob1 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(30px,-20px) scale(1.1); }
        }
        @keyframes splashBlob2 {
          from { transform: translate(0,0) scale(1); }
          to   { transform: translate(-20px,30px) scale(1.08); }
        }
        @keyframes orbitSpin {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to   { transform: translate(-50%,-50%) rotate(360deg); }
        }
        @keyframes iconPulse {
          0%,100% { box-shadow: 0 0 40px rgba(108,99,255,0.6), 0 0 80px rgba(108,99,255,0.2); }
          50%      { box-shadow: 0 0 60px rgba(108,99,255,0.9), 0 0 120px rgba(108,99,255,0.35); }
        }
        @keyframes loadBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  );
}

function Home() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}

      <div className="home-wrap" style={{
        transition: "opacity 0.8s ease, transform 0.8s cubic-bezier(0.22,1,0.36,1)",
        opacity: showSplash ? 0 : 1,
        transform: showSplash ? "translateY(20px)" : "translateY(0)",
      }}>
        <div className="hero">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Powered by AI
          </div>

          <h1 className="hero-title">AI Dashboard</h1>

          <p className="hero-sub">
            Five powerful AI tools in one sleek workspace — built for speed,
            simplicity, and beautiful results.
          </p>

          <Link to="/prompt" className="hero-cta">
            Get Started &rarr;
          </Link>
        </div>

        <div className="stats-row">
          {[
            { n: "5+",   l: "AI Tools" },
            { n: "Fast", l: "Response Time" },
            { n: "100%", l: "Free to Use" },
          ].map(s => (
            <div className="stat" key={s.l}>
              <span className="stat-number">{s.n}</span>
              <span className="stat-label">{s.l}</span>
            </div>
          ))}
        </div>

        <div className="tools-grid">
          {tools.map(t => (
            <Link
              key={t.to}
              to={t.to}
              className="tool-card"
              style={{ "--card-c1": t.c1, "--card-c2": t.c2 }}
            >
              <div className="tool-arrow">↗</div>
              <div className="tool-card-content">
                <div className="tool-icon-wrap">{t.icon}</div>
                <div className="tool-name">{t.name}</div>
                <div className="tool-desc">{t.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;