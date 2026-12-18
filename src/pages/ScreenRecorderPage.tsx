import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown } from "lucide-react";

const RECORDER_FEATURES = [
  "Record screen, camera, or both",
  "Instant shareable link upon stop",
  "Trim & stitch video clips",
  "Interactive emoji reactions",
  "Time-stamped comments",
  "Drawing & annotation tools",
  "Custom recording dimensions",
  "Auto transcripts in 50+ languages",
  "Viewer engagement insights",
  "Download MP4 anytime",
];

const REACTIONS = [
  { emoji: "😂", label: "Laugh", count: 14 },
  { emoji: "😍", label: "Love", count: 29 },
  { emoji: "😮", label: "Wow", count: 11 },
  { emoji: "🙌", label: "Celebrate", count: 42 },
  { emoji: "👍", label: "Thumbs up", count: 67 },
  { emoji: "👎", label: "Thumbs down", count: 2 },
];

const FAQS = [
  {
    q: "Is Loom’s screen recorder really free?",
    a: "Yes! Loom Starter is free forever and lets you record up to 25 videos of up to 5 minutes each with instant sharing.",
  },
  {
    q: "Do I need to download software to use Loom?",
    a: "You can use our lightweight Chrome extension right in your browser, or install the Mac/Windows desktop app for full-system recording.",
  },
  {
    q: "Can I record my screen and webcam at the same time?",
    a: "Yes, choose Screen + Cam to place your circular webcam bubble over your screen recording.",
  },
];

export const ScreenRecorderPage: React.FC = () => {
  const [counts, setCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(REACTIONS.map((r) => [r.emoji, r.count]))
  );
  const [activeEmoji, setActiveEmoji] = useState<string>("🙌");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main style={{ paddingBottom: "96px" }}>
      {/* Hero */}
      <section style={{ padding: "76px 24px 64px", textAlign: "center" }}>
        <div className="loom-container" style={{ maxWidth: "820px" }}>
          <h1 className="heading-hero">Free Screen Recorder for Mac, Windows &amp; Chrome</h1>
          <p style={{ marginTop: "18px", fontSize: "18px", color: "var(--lns-color-grey6)" }}>
            Trusted by over 25 million people across 400,000 companies to capture,
            edit, and share screen recordings in seconds.
          </p>
          <div style={{ marginTop: "30px", display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/signup" className="btn-pill btn-primary">
              Get Loom for free
            </Link>
            <Link to="/download" className="btn-pill btn-outline">
              Download Desktop App
            </Link>
          </div>
        </div>
      </section>

      {/* 10-Item Feature Grid */}
      <section className="loom-container" style={{ marginBottom: "84px" }}>
        <div
          style={{
            backgroundColor: "#F8F8F8",
            borderRadius: "32px",
            padding: "44px 36px",
            border: "1px solid var(--ds-border)",
          }}
        >
          <h2 className="heading-lg" style={{ textAlign: "center", marginBottom: "32px" }}>
            Everything you need to record and share
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px 32px",
            }}
          >
            {RECORDER_FEATURES.map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: "12px", fontWeight: 500 }}>
                <span
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "9999px",
                    backgroundColor: "#E9F2FE",
                    color: "#1868DB",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Check size={15} />
                </span>
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Emoji Feedback Mockup */}
      <section className="loom-container" style={{ maxWidth: "820px", textAlign: "center", marginBottom: "84px" }}>
        <h2 className="heading-lg">Capture · Edit · Share with instant reactions</h2>
        <p style={{ marginTop: "12px", color: "var(--lns-color-grey6)", fontSize: "16.5px" }}>
          Click any reaction below to see how viewers respond at exact timestamps.
        </p>

        <div
          style={{
            marginTop: "28px",
            backgroundColor: "#E9F2FE",
            borderRadius: "28px",
            padding: "36px 24px",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {REACTIONS.map((r) => {
            const selected = activeEmoji === r.emoji;
            return (
              <button
                key={r.emoji}
                type="button"
                aria-label={r.label}
                onClick={() => {
                  setActiveEmoji(r.emoji);
                  setCounts((prev) => ({ ...prev, [r.emoji]: prev[r.emoji] + 1 }));
                }}
                style={{
                  backgroundColor: selected ? "#1868DB" : "#FFFFFF",
                  color: selected ? "#FFFFFF" : "var(--ds-text)",
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  fontSize: "17px",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  boxShadow: "var(--lns-shadow-small)",
                  transition: "transform 120ms ease",
                }}
              >
                <span>{r.emoji}</span>
                <span style={{ fontSize: "14px" }}>{counts[r.emoji]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section className="loom-container" style={{ maxWidth: "780px" }}>
        <h2 className="heading-lg" style={{ textAlign: "center", marginBottom: "28px" }}>
          Screen Recorder FAQs
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                style={{ border: "1px solid var(--ds-border)", borderRadius: "16px" }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  style={{
                    width: "100%",
                    padding: "18px 22px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 600,
                    textAlign: "left",
                  }}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} style={{ transform: isOpen ? "rotate(180deg)" : "none" }} />
                </button>
                {isOpen && (
                  <div style={{ padding: "0 22px 18px", color: "var(--lns-color-grey6)", fontSize: "15px" }}>
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
