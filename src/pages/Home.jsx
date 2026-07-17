import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search, MapPin, Smartphone, BatteryCharging, Camera, Plug, Package,
  Headphones, ScanLine, Wrench, Heart, ShieldCheck, Clock, MessageCircle,
  X, Menu, ArrowUpRight, Loader2, AlertCircle
} from "lucide-react";
import { fetchListings } from "../lib/supabase.js";

const C = {
  bg: "#0A0C10",
  surface: "#13161D",
  surfaceHi: "#1B1F29",
  hairline: "rgba(255,255,255,0.08)",
  goldLine: "rgba(201,169,97,0.35)",
  gold: "#C9A961",
  goldSoft: "#E8CE9A",
  goldDeep: "#9C7A3D",
  emerald: "#2FA37B",
  ice: "#6FA8FF",
  textPrimary: "#F5F4F1",
  textMuted: "#9296A3",
  textFaint: "#5B5F6B",
};

const FONTS = {
  display: "'Fraunces', serif",
  body: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
};

const CATEGORIES = [
  { id: "phones", name: "Phones", icon: Smartphone },
  { id: "screens", name: "Screens", icon: ScanLine },
  { id: "batteries", name: "Batteries", icon: BatteryCharging },
  { id: "ports", name: "Charging Ports", icon: Plug },
  { id: "cameras", name: "Cameras", icon: Camera },
  { id: "panels", name: "Back Panels", icon: Package },
  { id: "accessories", name: "Accessories", icon: Headphones },
  { id: "tools", name: "Repair Tools", icon: Wrench },
];

const CITIES = ["All Cities", "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar"];
const CONDITIONS = ["All", "New", "Used", "For Parts"];
const CONDITION_COLOR = { New: "#2FA37B", Used: "#6FA8FF", "For Parts": "#C9A961" };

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
  const col = CONDITION_COLOR[condition] || C.textMuted;
  return (
    <span
      className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border"
      style={{ color: col, borderColor: `${col}55`, background: "rgba(10,12,16,0.55)", backdropFilter: "blur(6px)" }}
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
      style={{ background: C.surface, borderColor: item.verified ? C.goldLine : C.hairline }}
    >
      <div
        className="relative h-40 flex items-center justify-center overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 35%, rgba(201,169,97,0.18), transparent 65%), linear-gradient(180deg, ${C.surfaceHi} 0%, ${C.surface} 100%)` }}
      >
        <ConditionTag condition={item.condition} />
        <button
          onClick={() => onToggleLike(item.id)}
          className="absolute top-3 right-3 p-1.5 rounded-full transition"
          style={{ background: "rgba(10,12,16,0.55)", backdropFilter: "blur(6px)" }}
        >
          <Heart size={15} style={{ color: liked ? "#E0455B" : C.textMuted, fill: liked ? "#E0455B" : "none" }} />
        </button>
        {photo ? (
          <img src={photo} alt={item.title} className="w-full h-full object-cover" />
        ) : (
          <CatIcon size={40} strokeWidth={1.25} className="transition duration-300 group-hover:scale-110" style={{ color: C.goldSoft }} />
        )}
      </div>

      <div className="p-4 flex flex-col gap-2.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium leading-snug" style={{ color: C.textPrimary }}>{item.title}</h3>
          {item.verified && (
            <span className="shrink-0 mt-0.5" title="Verified Seller">
              <ShieldCheck size={14} style={{ color: C.gold }} />
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[item.brand, CATEGORIES.find((c) => c.id === item.category)?.name].filter(Boolean).map((s, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-full border uppercase tracking-wide" style={{ color: C.textMuted, borderColor: C.hairline }}>
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs" style={{ color: C.textFaint }}>
          <span className="flex items-center gap-1"><MapPin size={11} /> {item.city}</span>
          <span className="flex items-center gap-1"><Clock size={11} /> {timeAgo(item.created_at)}</span>
        </div>

        <div className="flex items-end justify-between pt-3 mt-1 border-t" style={{ borderColor: C.hairline }}>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: C.textFaint }}>PKR</span>
            <span className="text-base font-semibold" style={{ fontFamily: FONTS.mono, color: C.gold }}>{fmtPrice(item.price)}</span>
          </div>
          <a
            href={`https://wa.me/${(item.phone || "").replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-xs font-medium px-3 py-2 rounded-lg transition"
            style={{ background: C.surfaceHi, color: C.textPrimary, border: `1px solid ${C.hairline}` }}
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
  const [mobileNav, setMobileNav] = useState(false);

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
    <div style={{ background: C.bg, fontFamily: FONTS.body, minHeight: "100vh", color: C.textPrimary }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap');
        ::selection { background: rgba(201,169,97,0.35); }
      `}</style>

      <header className="sticky top-0 z-30 border-b" style={{ background: "rgba(10,12,16,0.75)", backdropFilter: "blur(14px)", borderColor: C.hairline }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})` }}>
              <ScanLine size={17} style={{ color: C.bg }} />
            </div>
            <span className="text-base font-semibold tracking-wide" style={{ fontFamily: FONTS.display, color: C.textPrimary }}>
              PAK<span style={{ color: C.gold }}>SCREENS</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium uppercase tracking-wider" style={{ color: C.textMuted }}>
            <a href="#" className="hover:text-white transition">Buy</a>
            <Link to="/post-ad" className="hover:text-white transition">Sell</Link>
            <a href="#" className="hover:text-white transition">Repair Shops</a>
            <a href="#" className="hover:text-white transition">Help</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm" style={{ color: C.textMuted }}>
              <MapPin size={13} />
              <select value={city} onChange={(e) => setCity(e.target.value)} className="bg-transparent text-sm outline-none" style={{ color: C.textMuted }}>
                {CITIES.map((c) => <option key={c} value={c} style={{ color: C.bg }}>{c}</option>)}
              </select>
            </div>
            <Link to="/post-ad" className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition hover:opacity-90" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})`, color: C.bg }}>
              + Post an Ad
            </Link>
          </div>

          <button className="md:hidden" onClick={() => setMobileNav(!mobileNav)}>
            {mobileNav ? <X /> : <Menu />}
          </button>
        </div>

        {mobileNav && (
          <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-sm" style={{ color: C.textMuted }}>
            <a href="#">Buy</a>
            <Link to="/post-ad">Sell</Link>
            <a href="#">Repair Shops</a>
            <a href="#">Help</a>
            <Link to="/post-ad" className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider w-full text-center" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})`, color: C.bg }}>
              + Post an Ad
            </Link>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 w-[700px] h-[420px] pointer-events-none" style={{ transform: "translateX(-50%)", background: "radial-gradient(ellipse at center, rgba(201,169,97,0.16), transparent 70%)", filter: "blur(10px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-16 flex flex-col items-center text-center gap-7">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px" style={{ background: C.goldLine }} />
            <span className="text-[11px] font-medium uppercase tracking-[0.25em]" style={{ color: C.gold }}>Pakistan's Premium Device Marketplace</span>
            <span className="w-8 h-px" style={{ background: C.goldLine }} />
          </div>

          <h1 className="text-4xl sm:text-6xl font-semibold max-w-3xl leading-[1.08]" style={{ fontFamily: FONTS.display, color: C.textPrimary }}>
            Buy & sell phones, screens
            <br />
            <span style={{ fontStyle: "italic", color: C.gold }}>and parts</span> — city to city.
          </h1>

          <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed" style={{ color: C.textMuted }}>
            Verified sellers. Real prices. Genuine parts. A curated marketplace built for people who care what they're buying.
          </p>

          <div className="w-full max-w-xl rounded-full p-1.5 flex items-center gap-2 border" style={{ background: "rgba(255,255,255,0.04)", borderColor: C.goldLine, backdropFilter: "blur(10px)" }}>
            <Search size={17} style={{ color: C.textMuted, marginLeft: 12 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search “iPhone 13 screen”, “Samsung battery”…"
              className="flex-1 bg-transparent outline-none text-sm py-2.5"
              style={{ color: C.textPrimary }}
            />
            <button className="px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition hover:opacity-90" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})`, color: C.bg }}>
              Search
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-4">
        <div className="rounded-2xl p-5 sm:p-6 border" style={{ background: C.surface, borderColor: C.hairline }}>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCat === cat.id;
              return (
                <button key={cat.id} onClick={() => setActiveCat(active ? null : cat.id)} className="flex flex-col items-center gap-2 transition duration-200 hover:-translate-y-0.5">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border transition"
                    style={{ background: active ? `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})` : "transparent", borderColor: active ? "transparent" : C.goldLine, boxShadow: active ? "0 0 24px rgba(201,169,97,0.35)" : "none" }}>
                    <Icon size={20} style={{ color: active ? C.bg : C.goldSoft }} strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-medium text-center leading-tight uppercase tracking-wide" style={{ color: active ? C.textPrimary : C.textMuted }}>{cat.name}</span>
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
                style={{ background: condition === c ? C.gold : "transparent", color: condition === c ? C.bg : C.textMuted, borderColor: condition === c ? C.gold : C.hairline }}>
                {c}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto text-sm">
            <span className="text-[11px] uppercase tracking-wider" style={{ color: C.textFaint }}>Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-sm outline-none px-3 py-1.5 rounded-full border" style={{ borderColor: C.hairline, color: C.textPrimary, background: "transparent" }}>
              <option style={{ color: C.bg }} value="newest">Newest</option>
              <option style={{ color: C.bg }} value="priceLow">Price: Low to High</option>
              <option style={{ color: C.bg }} value="priceHigh">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold" style={{ fontFamily: FONTS.display, color: C.textPrimary }}>
            {activeCat ? CATEGORIES.find((c) => c.id === activeCat).name : "Recently Listed"}
          </h2>
          {!loading && !error && <span className="text-xs uppercase tracking-wider" style={{ color: C.textFaint }}>{filtered.length} results</span>}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3" style={{ color: C.textMuted }}>
            <Loader2 size={22} className="animate-spin" style={{ color: C.gold }} />
            <span className="text-xs uppercase tracking-wider">Loading listings…</span>
          </div>
        )}

        {!loading && error && (
          <div className="text-center py-20 rounded-2xl border flex flex-col items-center gap-3" style={{ borderColor: "rgba(224,69,91,0.3)", color: C.textMuted }}>
            <AlertCircle size={26} style={{ color: "#E0455B" }} />
            <p className="text-sm">{error}</p>
            <p className="text-xs" style={{ color: C.textFaint }}>Check that your Supabase table and policies are set up correctly.</p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 rounded-2xl border" style={{ borderColor: C.hairline, color: C.textMuted }}>
            <Package size={30} className="mx-auto mb-3" style={{ color: C.textFaint }} />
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

      <footer className="border-t" style={{ borderColor: C.hairline }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          {[
            ["Categories", ["Phones", "Screens & Digitizers", "Batteries", "Accessories"]],
            ["Company", ["About", "Careers", "Blog"]],
            ["Support", ["Help Center", "Safety Tips", "Contact Us"]],
            ["Sell on PakScreens", ["Post an Ad", "Seller Verification", "Pricing Guide"]],
          ].map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold mb-4 text-xs uppercase tracking-wider" style={{ color: C.gold }}>{heading}</h4>
              <ul className="space-y-2.5" style={{ color: C.textMuted }}>
                {links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-white transition flex items-center gap-1 group">
                      {l}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t px-4 sm:px-6 py-5 text-xs text-center uppercase tracking-wider" style={{ borderColor: C.hairline, color: C.textFaint }}>
          © 2026 PakScreens.com — Pakistan's Premium Marketplace for Phones, Screens & Parts.
        </div>
      </footer>
    </div>
  );
}
