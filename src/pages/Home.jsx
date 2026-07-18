import React, { useState, useMemo, useEffect } from "react";
import {
  Search, MapPin, Smartphone, BatteryCharging, Camera, Plug, Package,
  Headphones, ScanLine, Wrench, Heart, ShieldCheck, Clock, MessageCircle,
  Loader2, AlertCircle
} from "lucide-react";
import { fetchListings } from "../lib/supabase.js";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const FONTS = {
  display: "'Fraunces', serif",
  body: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
};

export const CATEGORIES = [
  { id: "phones", name: "Phones", icon: Smartphone },
  { id: "screens", name: "Screens", icon: ScanLine },
  { id: "batteries", name: "Batteries", icon: BatteryCharging },
  { id: "ports", name: "Charging Ports", icon: Plug },
  { id: "cameras", name: "Cameras", icon: Camera },
  { id: "panels", name: "Back Panels", icon: Package },
  { id: "accessories", name: "Accessories", icon: Headphones },
  { id: "tools", name: "Repair Tools", icon: Wrench },
];

const CONDITIONS = ["All", "New", "Used", "For Parts"];
const CONDITION_COLOR = { New: "#2FA37B", Used: "#4C7EF3", "For Parts": "#B8912F" };

function fmtPrice(n) {
  return Number(n || 0).toLocaleString("en-PK");
}

function timeAgo(dateStr) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function ConditionTag({ condition }) {
  const col = CONDITION_COLOR[condition] || "var(--text-muted)";
  return (
    <span
      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border"
      style={{ color: col, borderColor: `${col}55`, background: "var(--overlay-bg)", backdropFilter: "blur(6px)" }}
    >
      {condition}
    </span>
  );
}

function ListingCard({ item, liked, onToggleLike }) {
  const CatIcon = CATEGORIES.find((c) => c.id === item.category)?.icon || Package;
  const photo = Array.isArray(item.photos) && item.photos.length > 0 ? item.photos[0] : null;

  return (
    <div
      className="group rounded-2xl overflow-hidden border transition duration-300 hover:-translate-y-1 flex flex-col"
      style={{ background: "var(--surface)", borderColor: item.verified ? "var(--gold-line)" : "var(--hairline)" }}
    >
      <div
        className="relative h-40 flex items-center justify-center overflow-hidden"
        style={{ background: "radial-gradient(circle at 50% 35%, var(--gold-glow), transparent 65%), linear-gradient(180deg, var(--surface-hi) 0%, var(--surface) 100%)" }}
      >
        <ConditionTag condition={item.condition} />
        <button
          onClick={() => onToggleLike(item.id)}
          className="absolute top-3 right-3 p-1.5 rounded-full transition"
          style={{ background: "var(--overlay-bg)", backdropFilter: "blur(6px)" }}
        >
          <Heart size={15} style={{ color: liked ? "#E0455B" : "var(--text-muted)", fill: liked ? "#E0455B" : "none" }} />
        </button>
        {photo ? (
          <img src={photo} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <CatIcon size={40} strokeWidth={1.25} className="transition duration-300 group-hover:scale-110" style={{ color: "var(--gold-soft)" }} />
        )}
      </div>

      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>{item.title}</h3>
          {item.verified && (
            <span className="shrink-0 mt-0.5" title="Verified Seller">
              <ShieldCheck size={14} style={{ color: "var(--gold)" }} />
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[item.brand, CATEGORIES.find((c) => c.id === item.category)?.name].filter(Boolean).map((s, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wide" style={{ color: "var(--text-muted)", borderColor: "var(--hairline)" }}>
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-faint)" }}>
          <span className="flex items-center gap-1"><MapPin size={11} /> {item.city}</span>
          <span className="flex items-center gap-1"><Clock size={11} /> {timeAgo(item.created_at)}</span>
        </div>

        <div className="flex items-end justify-between pt-3 mt-1 border-t" style={{ borderColor: "var(--hairline)" }}>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: "var(--text-faint)" }}>PKR</span>
            <span className="text-base font-semibold" style={{ fontFamily: FONTS.mono, color: "var(--gold)" }}>{fmtPrice(item.price)}</span>
          </div>
          <a
            href={`https://wa.me/${(item.phone || "").replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg transition"
            style={{ background: "var(--surface-hi)", color: "var(--text-primary)", border: "1px solid var(--hairline)" }}
          >
            <MessageCircle size={13} /> Message
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState(null);
  const [city, setCity] = useState("All Cities");
  const [condition, setCondition] = useState("All");
  const [sort, setSort] = useState("newest");
  const [liked, setLiked] = useState(new Set());

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetchListings()
      .then((data) => { if (!cancelled) setListings(data); })
      .catch((err) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const toggleLike = (id) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = useMemo(() => {
    let list = listings.filter((it) => {
      if (activeCat && it.category !== activeCat) return false;
      if (city !== "All Cities" && it.city !== city) return false;
      if (condition !== "All" && it.condition !== condition) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        if (!(it.title.toLowerCase().includes(q) || (it.brand || "").toLowerCase().includes(q))) return false;
      }
      return true;
    });
    if (sort === "priceLow") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceHigh") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCat, city, condition, query, sort, listings]);

  return (
    <div style={{ background: "var(--bg)", fontFamily: FONTS.body, minHeight: "100vh", color: "var(--text-primary)" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap');
      `}</style>

      <Header city={city} setCity={setCity} />

      <section className="relative overflow-hidden">
        <div
          className="absolute left-1/2 top-0 w-[700px] h-[420px] pointer-events-none"
          style={{ transform: "translateX(-50%)", background: "radial-gradient(ellipse at center, var(--gold-glow), transparent 70%)", filter: "blur(10px)" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-16 flex flex-col items-center text-center gap-7">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
            <span className="text-[11px] font-medium uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>Pakistan's Premium Device Marketplace</span>
            <span className="w-8 h-px" style={{ background: "var(--gold-line)" }} />
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold max-w-3xl leading-[1.08]" style={{ fontFamily: FONTS.display }}>
            Buy & sell phones, screens
            <br />
            <span style={{ fontStyle: "italic", color: "var(--gold)" }}>and parts</span> — city to city.
          </h1>

          <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Verified sellers. Real prices. Genuine parts. A curated marketplace built for people who care what they're buying.
          </p>

          <div className="w-full max-w-xl rounded-full p-1.5 flex items-center gap-2 border" style={{ background: "var(--surface)", borderColor: "var(--gold-line)" }}>
            <Search size={17} style={{ color: "var(--text-muted)", marginLeft: 12 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search “iPhone 13 screen”, “Samsung battery”…"
              className="flex-1 bg-transparent outline-none text-sm py-2.5"
              style={{ color: "var(--text-primary)" }}
            />
            <button className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition hover:opacity-90" style={{ background: "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))", color: "var(--bg)" }}>
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
        <div className="rounded-2xl p-5 sm:p-6 border" style={{ background: "var(--surface)", borderColor: "var(--hairline)" }}>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCat === cat.id;
              return (
                <button key={cat.id} onClick={() => setActiveCat(active ? null : cat.id)} className="flex flex-col items-center gap-2 transition duration-200 hover:-translate-y-0.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border transition"
                    style={{
                      background: active ? "linear-gradient(135deg, var(--gold-soft), var(--gold-deep))" : "transparent",
                      borderColor: active ? "transparent" : "var(--gold-line)",
                      boxShadow: active ? "var(--gold-shadow)" : "none",
                    }}>
                    <Icon size={20} style={{ color: active ? "var(--bg)" : "var(--gold)" }} strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-medium text-center leading-tight uppercase tracking-wide" style={{ color: active ? "var(--text-primary)" : "var(--text-muted)" }}>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1.5 flex-wrap">
            {CONDITIONS.map((c) => (
              <button key={c} onClick={() => setCondition(c)} className="px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border transition"
                style={{ background: condition === c ? "var(--gold)" : "transparent", color: condition === c ? "var(--bg)" : "var(--text-muted)", borderColor: condition === c ? "var(--gold)" : "var(--hairline)" }}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto text-sm">
            <span className="text-[11px] uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-sm outline-none px-3 py-1.5 rounded-full border" style={{ borderColor: "var(--hairline)", color: "var(--text-primary)", background: "transparent" }}>
              <option style={{ color: "#14161C" }} value="newest">Newest</option>
              <option style={{ color: "#14161C" }} value="priceLow">Price: Low to High</option>
              <option style={{ color: "#14161C" }} value="priceHigh">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold" style={{ fontFamily: FONTS.display }}>
            {activeCat ? CATEGORIES.find((c) => c.id === activeCat).name : "Recently Listed"}
          </h2>
          {!loading && !error && <span className="text-xs uppercase tracking-wider" style={{ color: "var(--text-faint)" }}>{filtered.length} results</span>}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3" style={{ color: "var(--text-muted)" }}>
            <Loader2 size={22} className="animate-spin" style={{ color: "var(--gold)" }} />
            <span className="text-xs uppercase tracking-wider">Loading listings…</span>
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-20 rounded-2xl border flex flex-col items-center gap-3" style={{ borderColor: "rgba(224,69,91,0.3)", color: "var(--text-muted)" }}>
            <AlertCircle size={26} style={{ color: "var(--danger)" }} />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 rounded-2xl border" style={{ borderColor: "var(--hairline)", color: "var(--text-muted)" }}>
            <Package size={30} className="mx-auto mb-3" style={{ color: "var(--text-faint)" }} />
            {listings.length === 0 ? "No listings yet — be the first to post one!" : "No listings match your filters yet. Try a different city or category."}
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <ListingCard key={item.id} item={item} liked={liked.has(item.id)} onToggleLike={toggleLike} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
