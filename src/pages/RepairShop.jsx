import React, { useState, useMemo } from "react";
import { Wrench, Package, ShieldCheck } from "lucide-react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import { CATEGORIES } from "./Home.jsx";

const FONTS = { display: "'Fraunces', serif", body: "'Inter', sans-serif", mono: "'JetBrains Mono', monospace" };

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Oppo", "Vivo", "Infinix", "Realme", "Tecno"];
const PART_TYPES = CATEGORIES.filter((c) => c.id !== "phones");

const PARTS = [
  { id: 1, brand: "Apple", type: "screens", name: "iPhone 13 OLED Screen", price: 14500 },
  { id: 2, brand: "Apple", type: "batteries", name: "iPhone 12 Battery", price: 3200 },
  { id: 3, brand: "Apple", type: "ports", name: "iPhone 11 Charging Flex", price: 1800 },
  { id: 4, brand: "Samsung", type: "screens", name: "Galaxy S21 AMOLED Screen", price: 15800 },
  { id: 5, brand: "Samsung", type: "batteries", name: "Galaxy Note 20 Battery", price: 2800 },
  { id: 6, brand: "Samsung", type: "cameras", name: "Galaxy S22 Camera Module", price: 5200 },
  { id: 7, brand: "Xiaomi", type: "screens", name: "Redmi Note 11 LCD", price: 5800 },
  { id: 8, brand: "Xiaomi", type: "ports", name: "Redmi Note 12 Charging Port", price: 950 },
  { id: 9, brand: "Oppo", type: "panels", name: "Reno 6 Back Glass", price: 3100 },
  { id: 10, brand: "Vivo", type: "cameras", name: "V25 Rear Camera 64MP", price: 4200 },
  { id: 11, brand: "Infinix", type: "batteries", name: "Note 30 Battery", price: 2400 },
  { id: 12, brand: "Realme", type: "screens", name: "Realme 11 IPS Screen", price: 6200 },
  { id: 13, brand: "Tecno", type: "ports", name: "Camon 20 Charging Flex", price: 900 },
];

function fmt(n) { return Number(n).toLocaleString("en-PK"); }

export default function RepairShop() {
  const [brand, setBrand] = useState("Apple");
  const [type, setType] = useState(null);

  const filtered = useMemo(() => PARTS.filter((p) => {
    if (p.brand !== brand) return false;
    if (type && p.type !== type) return false;
    return true;
  }), [brand, type]);

  return (
    <div style={{ background: "var(--bg)", fontFamily: FONTS.body, minHeight: "100vh", color: "var(--text-primary)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap');`}</style>

      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>Repair Shop</span>
          <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-3" style={{ fontFamily: FONTS.display }}>
          Genuine parts,<br /><span style={{ fontStyle: "italic", color: "var(--gold)" }}>organized by brand.</span>
        </h1>
        <p className="max-w-lg mx-auto text-sm" style={{ color: "var(--text-muted)" }}>
          Screens, batteries, ports and more — sourced and sorted by device brand so repair shops find the right part fast.
        </p>
      </section>

      {/* Brand tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
        <div className="flex gap-2 overflow-x-auto pb-2 justify-center flex-wrap">
          {BRANDS.map((b) => (
            <button key={b} onClick={() => { setBrand(b); setType(null); }} className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition whitespace-nowrap"
              style={{ background: brand === b ? "var(--gold)" : "var(--surface)", color: brand === b ? "var(--bg)" : "var(--text-muted)", borderColor: brand === b ? "var(--gold)" : "var(--hairline)" }}>
              {b}
            </button>
          ))}
        </div>
      </section>

      {/* Part type filters within brand */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
        <div className="rounded-2xl p-4 sm:p-5 border" style={{ background: "var(--surface)", borderColor: "var(--hairline)" }}>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
            {PART_TYPES.map((cat) => {
              const Icon = cat.icon;
              const active = type === cat.id;
              return (
                <button key={cat.id} onClick={() => setType(active ? null : cat.id)} className="flex flex-col items-center gap-1.5 transition hover:-translate-y-0.5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border transition"
                    style={{ background: active ? "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))" : "transparent", borderColor: active ? "transparent" : "var(--gold-line)", boxShadow: active ? "var(--gold-shadow)" : "none" }}>
                    <Icon size={18} style={{ color: active ? "var(--bg)" : "var(--gold)" }} strokeWidth={1.5} />
                  </div>
                  <span className="text-[9px] font-medium uppercase tracking-wide text-center" style={{ color: active ? "var(--text-primary)" : "var(--text-muted)" }}>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 pt-4">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold flex items-center gap-2" style={{ fontFamily: FONTS.display }}>
            <Wrench size={18} style={{ color: "var(--gold)" }} /> {brand} Parts
          </h2>
          <span className="text-xs uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>{filtered.length} parts</span>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border" style={{ borderColor: "var(--hairline)", color: "var(--text-muted)" }}>
            <Package size={30} className="mx-auto mb-3" style={{ color: "var(--text-faint)" }} />
            No {brand} parts in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((p) => {
              const Icon = CATEGORIES.find((c) => c.id === p.type)?.icon || Package;
              return (
                <div key={p.id} className="rounded-2xl overflow-hidden border transition hover:-translate-y-1" style={{ background: "var(--surface)", borderColor: "var(--hairline)" }}>
                  <div className="h-32 flex items-center justify-center" style={{ background: "radial-gradient(circle at 50% 35%, var(--gold-glow), transparent 65%), var(--surface-hi)" }}>
                    <Icon size={30} strokeWidth={1.25} style={{ color: "var(--gold-soft)" }} />
                  </div>
                  <div className="p-4 flex flex-col gap-2">
                    <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: "var(--gold)" }}>
                      <ShieldCheck size={11} /> {p.brand} Genuine
                    </div>
                    <h3 className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>{p.name}</h3>
                    <span className="text-base font-semibold" style={{ fontFamily: FONTS.mono, color: "var(--gold)" }}>Rs {fmt(p.price)}</span>
                    <button className="mt-1 w-full py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))", color: "var(--bg)" }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
