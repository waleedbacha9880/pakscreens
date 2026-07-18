import React from "react";

export default function Logo({ size = 32, showWordmark = true }) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pakscreens-gold" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="var(--gold-soft)" />
            <stop offset="100%" stopColor="var(--gold-deep)" />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="url(#pakscreens-gold)" />
        <rect x="14" y="9" width="12" height="22" rx="3" stroke="#12100A" strokeWidth="2" fill="none" />
        <line x1="14.5" y1="15" x2="25.5" y2="15" stroke="#12100A" strokeWidth="2" strokeLinecap="round" />
        <circle cx="20" cy="26.3" r="1.5" fill="#12100A" />
      </svg>
      {showWordmark && (
        <span
          className="text-base font-semibold tracking-wide"
          style={{ fontFamily: "'Fraunces', serif", color: "var(--text-primary)" }}
        >
          PAK<span style={{ color: "var(--gold)" }}>SCREENS</span>
        </span>
      )}
    </div>
  );
}
