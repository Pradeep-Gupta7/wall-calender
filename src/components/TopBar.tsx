"use client";

import React from "react";

interface TopBarProps {
  isDark: boolean;
  onToggle: () => void;
}

export function TopBar({ isDark, onToggle }: TopBarProps) {
  return (
    <header className="top-nav">
      {/* Brand */}
      <a href="/" className="brand" aria-label="Calendar home">
        <div className="brand-icon" aria-hidden="true">
          {/* Calendar SVG icon */}
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="16" rx="3" ry="3" fill="white" opacity="0.2"/>
            <rect x="3" y="4" width="18" height="5" rx="3" ry="3" fill="white" opacity="0.9"/>
            <rect x="3" y="7" width="18" height="2" fill="white" opacity="0.9"/>
            <rect x="7" y="2" width="2" height="4" rx="1" fill="white"/>
            <rect x="15" y="2" width="2" height="4" rx="1" fill="white"/>
            <rect x="6"  y="13" width="3" height="2.5" rx="0.8" fill="white" opacity="0.85"/>
            <rect x="10.5" y="13" width="3" height="2.5" rx="0.8" fill="white" opacity="0.85"/>
            <rect x="15" y="13" width="3" height="2.5" rx="0.8" fill="white" opacity="0.85"/>
          </svg>
        </div>
        <span className="brand-name">Calendar</span>
      </a>

      {/* Right actions */}
      <div className="nav-right">
        <button
          id="theme-toggle-btn"
          className={`theme-btn${isDark ? " is-dark" : ""}`}
          onClick={onToggle}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
        >
          <div className="theme-knob">{isDark ? "🌙" : "☀️"}</div>
        </button>
      </div>
    </header>
  );
}
