import React from "react";
import { LifeBuoy, ShieldCheck, MessageCircle } from "lucide-react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";

const FONTS = { display: "'Fraunces', serif", body: "'Inter', sans-serif" };

const TOPICS = [
  { icon: LifeBuoy, title: "Help Center", desc: "Guides on buying, selling, and using PakScreens safely." },
  { icon: ShieldCheck, title: "Safety Tips", desc: "How to spot genuine parts and avoid scams when meeting sellers." },
  { icon: MessageCircle, title: "Contact Us", desc: "Reach our support team for anything else you need." },
];

export default function Help() {
  return (
    <div style={{ background: "var(--bg)", fontFamily: FONTS.body, minHeight: "100vh", color: "var(--text-primary)" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap');`}</style>
      <Header />

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center">
        <span className="text-[11px] font-medium uppercase tracking-[0.25em]" style={{ color: "var(--gold)" }}>Support</span>
        <h1 className="text-3xl sm:text-4xl font-semibold mt-3 mb-4" style={{ fontFamily: FONTS.display }}>
          How can we help?
        </h1>
        <p className="text-sm mb-10" style={{ color: "var(--text-muted)" }}>
          This section is still being built out — full guides, safety tips, and a contact form are coming soon.
        </p>

        <div className="grid sm:grid-cols-3 gap-5 text-left">
          {TOPICS.map((t) => (
            <div key={t.title} className="rounded-2xl p-5 border" style={{ background: "var(--surface)", borderColor: "var(--hairline)" }}>
              <t.icon size={20} style={{ color: "var(--gold)" }} className="mb-3" />
              <h3 className="text-sm font-semibold mb-1.5" style={{ color: "var(--text-primary)" }}>{t.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
