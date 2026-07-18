import React, { useState, useMemo } from "react";
import { ShieldCheck, Package } from "lucide-react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const FONTS = { display: "'Fraunces', serif", body: "'Inter', sans-serif", mono: "'JetBrains Mono', monospace" };

const BRANDS = ["All Brands", "Apple", "Samsung", "Xiaomi", "Oppo", "Vivo", "Generic"];
const TYPES = ["All", "Screen Protectors", "Cases & Covers", "Chargers", "Pouches"];

const PRODUCTS = [
  { id: 1, brand: "Apple", type: "Screen Protectors", name: "iPhone 15 Pro Tempered Glass", price: 1200 },
  { id: 2, brand: "Apple", type: "Chargers", name: "20W USB-C Original Charger", price: 5800 },
  { id: 3, brand: "Apple", type: "Cases & Covers", name: "iPhone 14 Silicone Case", price: 3200 },
  { id: 4, brand: "Samsung", type: "Screen Protectors", name: "Galaxy S24 Ultra Glass Guard", price: 950 },
  { id: 5, brand: "Samsung", type: "Chargers", name: "25W Super Fast Charger", price: 3400 },
  { id: 6, brand: "Samsung", type: "Cases & Covers", name: "Galaxy A54 Clear Case", price: 1100 },
  { id: 7, brand: "Xiaomi", type: "Chargers", name: "33W Fast Charger Type-C", price: 2600 },
  { id: 8, brand: "Xiaomi", type: "Screen Protectors", name: "Redmi Note 13 Glass Guard", price: 700 },
  { id: 9, brand: "Generic", type: "Pouches", name: "Universal Phone Pouch (M)", price: 650 },
  { id: 10, brand: "Generic", type: "Pouches", name: "Leather Sling Phone Pouch", price: 1400 },
  { id: 11, brand: "Oppo", type: "Cases & Covers", name: "Reno 11 Matte Case", price: 900 },
  { id: 12, brand: "Vivo", type: "Screen Protectors", name: "V29 Privacy Glass Guard", price: 850 },
];

function fmt(n) { return Number(n).toLocaleString("en-PK"); }

export default function Store() {
  const [brand, setBrand] = useState("All Brands");
  const [type, setType] = useState("All");

  const filtered = useMemo(() => PRODUCTS.filter((p) => {
    if (brand !== "All Brands" && p.brand !== brand) return false;
    if (type !== "All" && p.type !== type) return false;
    return true;
  }), [brand, type]);

  return (
    <div style={{ background: "var(--bg)", fontFamily: FONTS.body, minHeight: "100vh", color: "var(--text-primary)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap');`}</style>

      <Header />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
          <span className="text-[11px] font-medium uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>PakScreens Official Store</span>
          <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
        </div>
        <h1 className="text-3xl sm:text-5xl font-semibold mb-3" style={{ fontFamily: FONTS.display }}>
          Original accessories,<br /><span style={{ fontStyle: "italic", color: "var(--gold)" }}>sold directly by us.</span>
        </h1>
        <p className="max-w-lg mx-auto text-sm" style={{ color: "var(--text-muted)" }}>
          Genuine screen protectors, cases, pouches and original chargers — no third-party sellers, no guesswork.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4 flex flex-wrap gap-2 justify-center">
        {BRANDS.map((b) => (
          <button key={b} onClick={() => setBrand(b)} className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition"
            style={{ background: brand === b ? "var(--gold)" : "transparent", color: brand === b ? "var(--bg)" : "var(--text-muted)", borderColor: brand === b ? "var(--gold)" : "var(--hairline)" }}>
            {b}
          </button>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4 flex flex-wrap gap-2 justify-center">
        {TYPES.map((t) => (
          <button key={t} onClick={() => setType(t)} className="px-3.5 py-1 rounded-full text-[11px] font-medium uppercase tracking-wider border transition"
            style={{ background: type === t ? "var(--surface-hi)" : "transparent", color: "var(--text-muted)", borderColor: "var(--hairline)" }}>
            {t}
          </button>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 pt-6">
        {filtered.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border" style={{ borderColor: "var(--hairline)", color: "var(--text-muted)" }}>
            <Package size={30} className="mx-auto mb-3" style={{ color: "var(--text-faint)" }} />
            No products match these filters yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {filtered.map((p) => (
              <div key={p.id} className="rounded-2xl overflow-hidden border transition hover:-translate-y-1" style={{ background: "var(--surface)", borderColor: "var(--hairline)" }}>
                <div className="h-32 flex items-center justify-center" style={{ background: "radial-gradient(circle at 50% 35%, var(--gold-glow), transparent 65%), var(--surface-hi)" }}>
                  <Package size={32} strokeWidth={1.25} style={{ color: "var(--gold-soft)" }} />
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: "var(--gold)" }}>
                    <ShieldCheck size={11} /> Original — {p.brand}
                  </div>
                  <h3 className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>{p.name}</h3>
                  <span className="text-base font-semibold" style={{ fontFamily: FONTS.mono, color: "var(--gold)" }}>Rs {fmt(p.price)}</span>
                  <button className="mt-1 w-full py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition hover:opacity-90"
                    style={{ background: "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))", color: "var(--bg)" }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
