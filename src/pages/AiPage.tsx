import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, Check, X } from "lucide-react";

const AI_TABS = [
  {
    id: "titles",
    label: "Auto titles, Summaries, Chapters",
    headline: "Instant structure for every video you record",
    description:
      "Loom AI automatically generates a clear title, bullet-point summary, and clickable chapters the moment you stop recording.",
    previewTitle: "Q4 Product Launch Walkthrough",
    bullets: [
      "00:00 — Key launch milestones & timeline",
      "01:12 — Updated onboarding funnel metrics",
      "02:34 — Action items for Engineering & Design",
    ],
  },
  {
    id: "silence",
    label: "Filler word and Silence removal",
    headline: "Sound crisp and confident without re-recording",
    description:
      "Remove ums, ahs, and awkward silences in a single click so your viewers stay engaged from start to finish.",
    previewTitle: "AI Audio Cleanup Active",
    bullets: [
      "18 filler words detected and removed",
      "14.5 seconds of dead air trimmed automatically",
      "Transcript synced seamlessly to edited timeline",
    ],
  },
  {
    id: "workflows",
    label: "Auto create issues, docs, and messages",
    headline: "Turn a quick Loom into a Jira ticket or Confluence doc",
    description:
      "Generate bug reports, PR descriptions, or Slack follow-ups straight from your video transcript.",
    previewTitle: "Generated Jira Issue · PROJ-482",
    bullets: [
      "Summary: Checkout coupon validation fails on expired codes",
      "Steps to reproduce extracted from screen + voice",
      "Assignee & priority suggested automatically",
    ],
  },
];

export const AiPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const current = AI_TABS[activeTab];

  return (
    <main>
      {/* Pale Blue Hero */}
      <section
        style={{
          backgroundColor: "var(--thd-color-blue-10)",
          padding: "84px 24px",
          textAlign: "center",
        }}
      >
        <div className="loom-container" style={{ maxWidth: "820px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: "#FFFFFF",
              color: "#1868DB",
              padding: "6px 14px",
              borderRadius: "9999px",
              fontSize: "13px",
              fontWeight: 700,
              marginBottom: "20px",
            }}
          >
            <Sparkles size={14} />
            <span>Loom AI</span>
          </span>
          <h1 className="heading-hero">Hit record and Loom AI will do the rest</h1>
          <p
            style={{
              marginTop: "18px",
              marginBottom: "32px",
              fontSize: "18px",
              color: "var(--ds-text-subtle)",
            }}
          >
            Save hours every week with AI-powered titles, summaries, chapters,
            filler word removal, and instant issue creation.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/signup" className="btn-pill btn-primary">
              Try Loom AI for free
            </Link>
            <Link to="/pricing" className="btn-pill btn-outline">
              See Business + AI pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive 3-Tab Showcase */}
      <section style={{ paddingBlock: "88px" }}>
        <div className="loom-container">
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "42px",
            }}
          >
            {AI_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                style={{
                  padding: "12px 20px",
                  borderRadius: "9999px",
                  fontSize: "14.5px",
                  fontWeight: 600,
                  backgroundColor: activeTab === idx ? "#1868DB" : "#F0F1F2",
                  color: activeTab === idx ? "#FFFFFF" : "var(--ds-text)",
                  transition: "background-color 150ms ease",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "#F8F8F8",
              borderRadius: "32px",
              padding: "44px 36px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "36px",
              alignItems: "center",
              border: "1px solid var(--ds-border)",
            }}
          >
            <div>
              <h2 className="heading-lg">{current.headline}</h2>
              <p style={{ marginTop: "14px", fontSize: "17px", color: "var(--lns-color-grey6)", lineHeight: 1.6 }}>
                {current.description}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "20px",
                padding: "26px",
                boxShadow: "var(--lns-shadow-large)",
              }}
            >
              <div style={{ fontWeight: 700, fontSize: "15px", color: "#1868DB", marginBottom: "14px" }}>
                {current.previewTitle}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {current.bullets.map((b) => (
                  <li key={b} style={{ fontSize: "14px", padding: "10px 12px", backgroundColor: "#F0F5FF", borderRadius: "10px" }}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* With vs Without Loom AI */}
      <section className="loom-container" style={{ paddingBottom: "96px", maxWidth: "900px" }}>
        <h2 className="heading-lg" style={{ textAlign: "center", marginBottom: "36px" }}>
          With vs. Without Loom AI
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          <div style={{ backgroundColor: "#F8F8F8", borderRadius: "24px", padding: "28px" }}>
            <h3 className="heading-md" style={{ marginBottom: "18px" }}>Without Loom AI</h3>
            {["Manual video titling & notes", "Re-recording over small stumbles", "Copy-pasting bug details into Jira"].map((t) => (
              <div key={t} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px", color: "var(--lns-color-grey6)" }}>
                <X size={17} color="#E5484D" />
                <span>{t}</span>
              </div>
            ))}
          </div>
          <div style={{ backgroundColor: "#E9F2FE", borderRadius: "24px", padding: "28px" }}>
            <h3 className="heading-md" style={{ marginBottom: "18px", color: "#1868DB" }}>With Loom AI</h3>
            {["Auto titles, chapters & summaries", "One-click filler word removal", "Instant Jira, Linear & doc drafts"].map((t) => (
              <div key={t} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px", fontWeight: 500 }}>
                <Check size={17} color="#1868DB" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
