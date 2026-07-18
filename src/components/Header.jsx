import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MapPin, Sun, Moon } from "lucide-react";
import Logo from "./Logo.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

export const CITIES = ["All Cities", "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar"];

const NAV = [
  { to: "/", label: "Marketplace" },
  { to: "/store", label: "Store" },
  { to: "/repair-shop", label: "Repair Shop" },
  { to: "/help", label: "Help" },
];

export default function Header({ city, setCity, hidePostButton = false }) {
  const [mobileNav, setMobileNav] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <header
      className="sticky top-0 z-30 border-b"
      style={{ background: "var(--header-bg)", backdropFilter: "blur(14px)", borderColor: "var(--hairline)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium uppercase tracking-wider">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:opacity-80 transition"
              style={{ color: location.pathname === n.to ? "var(--text-primary)" : "var(--text-muted)" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {city !== undefined && (
            <div className="flex items-center gap-1 text-sm" style={{ color: "var(--text-muted)" }}>
              <MapPin size={13} />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-transparent text-sm outline-none"
                style={{ color: "var(--text-muted)" }}
              >
                {CITIES.map((c) => (
                  <option key={c} value={c} style={{ color: "#14161C" }}>{c}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-full border transition hover:opacity-80"
            style={{ borderColor: "var(--hairline)", color: "var(--text-muted)" }}
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          {!hidePostButton && (
            <Link
              to="/post-ad"
              className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition hover:opacity-90"
              style={{ background: "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))", color: "var(--bg)" }}
            >
              + Post an Ad
            </Link>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMobileNav(!mobileNav)} style={{ color: "var(--text-primary)" }}>
          {mobileNav ? <X /> : <Menu />}
        </button>
      </div>

      {mobileNav && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setMobileNav(false)}>{n.label}</Link>
          ))}
          <button onClick={toggleTheme} className="flex items-center gap-2 text-left py-1">
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            Switch to {theme === "dark" ? "Light" : "Dark"} Mode
          </button>
          {!hidePostButton && (
            <Link
              to="/post-ad"
              onClick={() => setMobileNav(false)}
              className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider w-full text-center"
              style={{ background: "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))", color: "var(--bg)" }}
            >
              + Post an Ad
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
