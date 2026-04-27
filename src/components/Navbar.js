import React from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/",         label: "Home",      end: true },
  { to: "/prompt",   label: "Prompt" },
  { to: "/code",     label: "Code" },
  { to: "/translate",label: "Translate" },
  { to: "/voice",    label: "Voice" },
  { to: "/test",     label: "API Test" },
];

function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="nav-brand" style={{ textDecoration: "none" }}>
        <div className="nav-brand-icon">⚡</div>
        <span className="nav-brand-text">AI Tools</span>
      </Link>
      <div className="nav-links">
        {links.map(l => (
          <NavLink key={l.to} to={l.to} end={l.end}>
            {({ isActive }) => (
              <span className={isActive ? "active" : ""}>{l.label}</span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;