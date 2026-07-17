import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Smartphone, BatteryCharging, Camera, Plug, Package, Headphones, ScanLine,
  Wrench, ChevronLeft, ChevronRight, ImagePlus, X, MapPin, Phone, Check,
  ShieldCheck, Clock, Loader2, AlertCircle
} from "lucide-react";
import { uploadPhoto, insertListing } from "../lib/supabase.js";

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

const BRANDS = ["Apple", "Samsung", "Xiaomi", "Oppo", "Vivo", "Infinix", "Realme", "Tecno", "Other"];
const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar"];
const CONDITIONS = ["New", "Used", "For Parts"];
const STEPS = ["Category", "Details", "Photos", "Price & Contact"];

function fmtPrice(n) {
  if (!n) return "0";
  return Number(n).toLocaleString("en-PK");
}

function GoldButton({ children, onClick, disabled, className = "" }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-2 ${disabled ? "opacity-40 cursor-not-allowed" : "hover:opacity-90"} ${className}`}
      style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})`, color: C.bg }}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider border transition hover:border-white/20 flex items-center gap-1.5 ${className}`} style={{ borderColor: C.hairline, color: C.textMuted }}>
      {children}
    </button>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-6 h-px" style={{ background: C.goldLine }} />
      <span className="text-[11px] font-medium uppercase tracking-[0.2em]" style={{ color: C.gold }}>{children}</span>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-wider" style={{ color: C.textFaint }}>{label}</span>
      {children}
    </label>
  );
}

const inputStyle = { background: C.surfaceHi, border: `1px solid ${C.hairline}`, color: C.textPrimary };

function PreviewCard({ form }) {
  const CatIcon = CATEGORIES.find((c) => c.id === form.category)?.icon || Package;
  const conditionColor = { New: C.emerald, Used: C.ice, "For Parts": C.gold }[form.condition] || C.textMuted;

  return (
    <div className="rounded-2xl overflow-hidden border sticky top-24" style={{ background: C.surface, borderColor: C.hairline }}>
      <div className="relative h-44 flex items-center justify-center overflow-hidden" style={{ background: `radial-gradient(circle at 50% 35%, rgba(201,169,97,0.18), transparent 65%), linear-gradient(180deg, ${C.surfaceHi} 0%, ${C.surface} 100%)` }}>
        {form.photos.length > 0 ? (
          <img src={form.photos[0]} alt="preview" className="w-full h-full object-cover" />
        ) : (
          <CatIcon size={40} strokeWidth={1.25} style={{ color: C.goldSoft }} />
        )}
        {form.condition && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider border" style={{ color: conditionColor, borderColor: `${conditionColor}55`, background: "rgba(10,12,16,0.55)" }}>
            {form.condition}
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-medium leading-snug" style={{ color: C.textPrimary }}>{form.title || "Your listing title"}</h3>
          <ShieldCheck size={14} style={{ color: C.textFaint }} />
        </div>
        <div className="flex items-center gap-3 text-xs" style={{ color: C.textFaint }}>
          <span className="flex items-center gap-1"><MapPin size={11} /> {form.city || "City"}</span>
          <span className="flex items-center gap-1"><Clock size={11} /> Just now</span>
        </div>
        <div className="flex items-end justify-between pt-3 mt-1 border-t" style={{ borderColor: C.hairline }}>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest mb-0.5" style={{ color: C.textFaint }}>PKR</span>
            <span className="text-base font-semibold" style={{ fontFamily: FONTS.mono, color: C.gold }}>{fmtPrice(form.price)}</span>
          </div>
        </div>
      </div>
      <div className="px-4 pb-4">
        <p className="text-[11px] uppercase tracking-wider" style={{ color: C.textFaint }}>Live Preview</p>
      </div>
    </div>
  );
}

export default function PostAd() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState(null);
  const fileInput = useRef(null);

  const [form, setForm] = useState({
    category: "", brand: "", title: "", condition: "", description: "",
    photoFiles: [], photos: [], price: "", city: "", phone: "",
  });

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleFiles = (files) => {
    const incoming = Array.from(files).slice(0, 6 - form.photoFiles.length);
    const newFiles = [...form.photoFiles, ...incoming].slice(0, 6);
    const newPreviews = newFiles.map((f) => URL.createObjectURL(f));
    setForm((f) => ({ ...f, photoFiles: newFiles, photos: newPreviews }));
  };

  const removePhoto = (idx) => {
    setForm((f) => ({
      ...f,
      photoFiles: f.photoFiles.filter((_, i) => i !== idx),
      photos: f.photos.filter((_, i) => i !== idx),
    }));
  };

  const canContinue = [
    !!form.category,
    !!form.brand && !!form.title && !!form.condition,
    true,
    !!form.price && !!form.city && !!form.phone,
  ][step];

  const handlePublish = async () => {
    setPublishing(true);
    setError(null);
    try {
      const photoUrls = [];
      for (const file of form.photoFiles) {
        const url = await uploadPhoto(file);
        photoUrls.push(url);
      }
      await insertListing({
        category: form.category, brand: form.brand, title: form.title,
        condition: form.condition, description: form.description,
        price: Number(form.price), city: form.city, phone: form.phone,
        photos: photoUrls,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setPublishing(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ background: C.bg, fontFamily: FONTS.body, minHeight: "100vh", color: C.textPrimary }} className="flex items-center justify-center px-4">
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@600&display=swap');`}</style>
        <div className="max-w-md w-full text-center flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})` }}>
            <Check size={28} style={{ color: C.bg }} />
          </div>
          <h1 className="text-2xl font-semibold" style={{ fontFamily: FONTS.display }}>Listing Published</h1>
          <p className="text-sm leading-relaxed" style={{ color: C.textMuted }}>
            Your listing for <span style={{ color: C.gold }}>{form.title}</span> is now saved and live on PakScreens.
            Buyers in {form.city} can message you directly.
          </p>
          <div className="w-full max-w-xs">
            <PreviewCard form={form} />
          </div>
          <div className="flex gap-3">
            <GhostButton onClick={() => {
              setSubmitted(false);
              setStep(0);
              setForm({ category: "", brand: "", title: "", condition: "", description: "", photoFiles: [], photos: [], price: "", city: "", phone: "" });
            }}>
              Post Another Listing
            </GhostButton>
            <Link to="/">
              <GoldButton>View on PakScreens</GoldButton>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: C.bg, fontFamily: FONTS.body, minHeight: "100vh", color: C.textPrimary }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap');
        ::selection { background: rgba(201,169,97,0.35); }
      `}</style>

      <header className="sticky top-0 z-30 border-b" style={{ background: "rgba(10,12,16,0.75)", backdropFilter: "blur(14px)", borderColor: C.hairline }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})` }}>
              <ScanLine size={17} style={{ color: C.bg }} />
            </div>
            <span className="text-base font-semibold tracking-wide" style={{ fontFamily: FONTS.display, color: C.textPrimary }}>
              PAK<span style={{ color: C.gold }}>SCREENS</span>
            </span>
          </Link>
          <span className="ml-2 text-sm" style={{ color: C.textFaint }}>/ Post an Ad</span>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
        <div>
          <div className="flex items-center gap-2 mb-10 flex-wrap">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border" style={{ background: i <= step ? C.gold : "transparent", color: i <= step ? C.bg : C.textFaint, borderColor: i <= step ? C.gold : C.hairline }}>
                  {i < step ? <Check size={13} /> : i + 1}
                </div>
                <span className="text-xs uppercase tracking-wider hidden sm:inline" style={{ color: i <= step ? C.textPrimary : C.textFaint }}>{s}</span>
                {i < STEPS.length - 1 && <span className="w-6 sm:w-10 h-px mx-1" style={{ background: C.hairline }} />}
              </div>
            ))}
          </div>

          {step === 0 && (
            <div>
              <SectionLabel>What are you listing?</SectionLabel>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = form.category === cat.id;
                  return (
                    <button key={cat.id} onClick={() => update("category", cat.id)} className="flex flex-col items-center gap-2.5 p-5 rounded-2xl border transition duration-200 hover:-translate-y-0.5"
                      style={{ background: active ? "rgba(201,169,97,0.08)" : C.surface, borderColor: active ? C.gold : C.hairline }}>
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: active ? `linear-gradient(135deg, ${C.goldSoft}, ${C.goldDeep})` : C.surfaceHi, boxShadow: active ? "0 0 24px rgba(201,169,97,0.35)" : "none" }}>
                        <Icon size={20} style={{ color: active ? C.bg : C.goldSoft }} strokeWidth={1.5} />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-wide" style={{ color: active ? C.textPrimary : C.textMuted }}>{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col gap-6">
              <SectionLabel>Tell buyers about it</SectionLabel>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Brand">
                  <select value={form.brand} onChange={(e) => update("brand", e.target.value)} className="rounded-lg px-3 py-2.5 text-sm outline-none" style={inputStyle}>
                    <option value="" style={{ color: C.bg }}>Select brand</option>
                    {BRANDS.map((b) => <option key={b} value={b} style={{ color: C.bg }}>{b}</option>)}
                  </select>
                </Field>
                <Field label="Listing Title">
                  <input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. iPhone 13 Pro 256GB" className="rounded-lg px-3 py-2.5 text-sm outline-none" style={inputStyle} />
                </Field>
              </div>

              <Field label="Condition">
                <div className="flex gap-2 flex-wrap">
                  {CONDITIONS.map((c) => (
                    <button key={c} onClick={() => update("condition", c)} className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider border transition"
                      style={{ background: form.condition === c ? C.gold : "transparent", color: form.condition === c ? C.bg : C.textMuted, borderColor: form.condition === c ? C.gold : C.hairline }}>
                      {c}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Description">
                <textarea value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Condition details, accessories included, reason for selling…" rows={5} className="rounded-lg px-3 py-2.5 text-sm outline-none resize-none" style={inputStyle} />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div>
              <SectionLabel>Add photos</SectionLabel>
              <p className="text-sm mb-5" style={{ color: C.textMuted }}>Clear, well-lit photos sell faster. Add up to 6.</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {form.photos.map((p, i) => (
                  <div key={i} className="relative aspect-square rounded-xl overflow-hidden border" style={{ borderColor: C.hairline }}>
                    <img src={p} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => removePhoto(i)} className="absolute top-1.5 right-1.5 p-1 rounded-full" style={{ background: "rgba(10,12,16,0.7)" }}>
                      <X size={12} style={{ color: "#fff" }} />
                    </button>
                  </div>
                ))}
                {form.photos.length < 6 && (
                  <button onClick={() => fileInput.current.click()} className="aspect-square rounded-xl border border-dashed flex flex-col items-center justify-center gap-1.5 transition hover:border-white/25" style={{ borderColor: C.goldLine, color: C.textMuted }}>
                    <ImagePlus size={20} style={{ color: C.gold }} />
                    <span className="text-[10px] uppercase tracking-wider">Add Photo</span>
                  </button>
                )}
              </div>
              <input ref={fileInput} type="file" accept="image/*" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-6">
              <SectionLabel>Price & contact</SectionLabel>
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Price (PKR)">
                  <input value={form.price} onChange={(e) => update("price", e.target.value.replace(/[^0-9]/g, ""))} placeholder="e.g. 45000" className="rounded-lg px-3 py-2.5 text-sm outline-none" style={{ ...inputStyle, fontFamily: FONTS.mono }} />
                </Field>
                <Field label="City">
                  <select value={form.city} onChange={(e) => update("city", e.target.value)} className="rounded-lg px-3 py-2.5 text-sm outline-none" style={inputStyle}>
                    <option value="" style={{ color: C.bg }}>Select city</option>
                    {CITIES.map((c) => <option key={c} value={c} style={{ color: C.bg }}>{c}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="WhatsApp / Phone Number">
                <div className="flex items-center gap-2 rounded-lg px-3 py-2.5" style={inputStyle}>
                  <Phone size={14} style={{ color: C.textFaint }} />
                  <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="923XXXXXXXXX" className="flex-1 bg-transparent outline-none text-sm" style={{ color: C.textPrimary }} />
                </div>
              </Field>
              {error && (
                <div className="flex items-center gap-2 text-xs rounded-lg px-3 py-2.5" style={{ background: "rgba(224,69,91,0.1)", color: "#E0455B" }}>
                  <AlertCircle size={14} /> {error}
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between mt-10">
            <GhostButton onClick={() => setStep((s) => Math.max(0, s - 1))} className={step === 0 ? "invisible" : ""}>
              <ChevronLeft size={14} /> Back
            </GhostButton>
            {step < STEPS.length - 1 ? (
              <GoldButton disabled={!canContinue} onClick={() => setStep((s) => s + 1)}>
                Continue <ChevronRight size={14} />
              </GoldButton>
            ) : (
              <GoldButton disabled={!canContinue || publishing} onClick={handlePublish}>
                {publishing ? <Loader2 size={14} className="animate-spin" /> : null}
                {publishing ? "Publishing…" : "Publish Listing"}
              </GoldButton>
            )}
          </div>
        </div>

        <div className="hidden lg:block">
          <PreviewCard form={form} />
        </div>
      </div>
    </div>
  );
}
