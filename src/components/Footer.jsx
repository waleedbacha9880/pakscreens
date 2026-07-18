import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const COLUMNS = [
  { heading: "Marketplace", links: [["Buy Phones", "/"], ["Post an Ad", "/post-ad"], ["Repair Shop Parts", "/repair-shop"]] },
  { heading: "Store", links: [["Screen Protectors", "/store"], ["Cases & Covers", "/store"], ["Original Chargers", "/store"]] },
  { heading: "Company", links: [["About Us", "/help"], ["Careers", "/help"], ["Blog", "/help"]] },
  { heading: "Support", links: [["Help Center", "/help"], ["Safety Tips", "/help"], ["Contact Us", "/help"]] },
];

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--hairline)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
        {COLUMNS.map((col) => (
          <div key={col.heading}>
            <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider" style={{ color: "var(--gold)" }}>
              {col.heading}
            </h4>
            <ul className="space-y-2.5" style={{ color: "var(--text-muted)" }}>
              {col.links.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="hover:opacity-80 transition flex items-center gap-1 group">
                    {label}
                    <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className="border-t px-4 sm:px-6 py-5 text-xs text-center uppercase tracking-wider"
        style={{ borderColor: "var(--hairline)", color: "var(--text-faint)" }}
      >
        © 2026 PakScreens.com — Pakistan's Premium Marketplace for Phones, Screens & Parts.
      </div>
    </footer>
  );
}
