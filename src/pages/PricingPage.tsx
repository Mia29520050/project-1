import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ChevronDown, Minus, Sparkles } from "lucide-react";

const COMPARISON_CATEGORIES = [
  {
    category: "Recording & Capture",
    rows: [
      ["Screen & camera recording", "Up to 5 mins", "Unlimited", "Unlimited", "Unlimited"],
      ["Video limit", "25 videos/person", "Unlimited", "Unlimited", "Unlimited"],
      ["Recording quality", "720p HD", "Up to 4K", "Up to 4K", "Up to 4K"],
      ["Custom recording dimensions", true, true, true, true],
      ["Drawing & mouse emphasis", false, true, true, true],
    ],
  },
  {
    category: "Editing & Customization",
    rows: [
      ["Trimming & stitching", true, true, true, true],
      ["Custom thumbnails & branding", false, true, true, true],
      ["Call-to-action buttons", false, true, true, true],
      ["Password-protected videos", false, true, true, true],
    ],
  },
  {
    category: "Loom AI",
    rows: [
      ["Auto titles, summaries & chapters", false, false, true, true],
      ["Filler word & silence removal", false, false, true, true],
      ["Auto Jira / Linear / Slack workflows", false, false, true, true],
    ],
  },
  {
    category: "Security & Admin",
    rows: [
      ["Workspace member insights", false, true, true, true],
      ["SSO (SAML 2.0) & SCIM provisioning", false, false, false, true],
      ["Custom data retention policies", false, false, false, true],
      ["Dedicated Customer Success Manager", false, false, false, true],
    ],
  },
];

const FAQS = [
  {
    q: "How does the 14-day free trial work?",
    a: "Start a 14-day free trial of Business or Business + AI with no credit card required. At the end of your trial, you can upgrade or continue on Starter for free.",
  },
  {
    q: "What is the difference between Business and Business + AI?",
    a: "Business + AI includes all Business features plus Loom AI: automatic titles, summaries, chapters, filler word and silence removal, and automated doc/issue creation.",
  },
  {
    q: "Can I change my team size or billing cycle later?",
    a: "Yes. You can add or remove Creator seats anytime, and switch between Monthly and Annual billing from your workspace billing settings.",
  },
  {
    q: "What happens if I go over the 25-video limit on Starter?",
    a: "Your existing videos remain safe. To record new videos beyond 25, you can archive older videos or upgrade to Business.",
  },
  {
    q: "Is Loom free for teachers and students?",
    a: "Yes! Verified educators and students at accredited institutions receive Loom Business features for free through Loom for Education.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, and annual Enterprise plans also support invoicing and ACH/wire transfer.",
  },
];

export const PricingPage: React.FC = () => {
  const [billing, setBilling] = useState<"annual" | "monthly">("annual");
  const [teamSize, setTeamSize] = useState<number>(100);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const safeSize = Math.max(1, Math.min(5000, teamSize || 1));
  const bizMonthlyRate = billing === "annual" ? 15 : 18;
  const aiMonthlyRate = billing === "annual" ? 20 : 24;

  const bizTotal =
    billing === "annual" ? safeSize * 15 * 12 : safeSize * 18;
  const aiTotal =
    billing === "annual" ? safeSize * 20 * 12 : safeSize * 24;

  const tierLow = Math.floor((safeSize - 1) / 10) * 10 + 1;
  const tierHigh = tierLow + 9;

  return (
    <main style={{ paddingBottom: "96px" }}>
      {/* Header */}
      <section
        style={{
          paddingTop: "64px",
          paddingBottom: "40px",
          textAlign: "center",
        }}
      >
        <div className="loom-container">
          <h1 className="heading-hero">Choose the plan that fits your team</h1>
          <p
            style={{
              marginTop: "16px",
              fontSize: "18px",
              color: "var(--lns-color-grey6)",
            }}
          >
            Start recording for free, or unlock unlimited video and AI workflows.
          </p>

          {/* Controls: Team Size + Billing Toggle */}
          <div
            style={{
              marginTop: "36px",
              display: "inline-flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "24px",
              backgroundColor: "#F8F8F8",
              padding: "14px 24px",
              borderRadius: "20px",
              border: "1px solid var(--ds-border)",
            }}
          >
            <label
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontSize: "14.5px",
                fontWeight: 600,
              }}
            >
              <span>Team size:</span>
              <input
                type="number"
                min={1}
                max={5000}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                aria-label="Team size"
                style={{
                  width: "82px",
                  padding: "7px 10px",
                  borderRadius: "10px",
                  border: "1.5px solid var(--ds-border-input)",
                  fontSize: "14.5px",
                  fontWeight: 700,
                  textAlign: "center",
                }}
              />
              <span
                style={{
                  fontSize: "12.5px",
                  color: "var(--lns-color-grey6)",
                  fontWeight: 500,
                }}
              >
                User tier: {tierLow} - {tierHigh}
              </span>
            </label>

            <div
              role="radiogroup"
              aria-label="Billing frequency"
              style={{
                display: "inline-flex",
                backgroundColor: "#FFFFFF",
                borderRadius: "9999px",
                padding: "4px",
                border: "1px solid var(--ds-border)",
              }}
            >
              <button
                type="button"
                role="radio"
                aria-checked={billing === "monthly"}
                onClick={() => setBilling("monthly")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  backgroundColor:
                    billing === "monthly" ? "#1868DB" : "transparent",
                  color: billing === "monthly" ? "#FFFFFF" : "var(--ds-text)",
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={billing === "annual"}
                onClick={() => setBilling("annual")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "9999px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  backgroundColor:
                    billing === "annual" ? "#1868DB" : "transparent",
                  color: billing === "annual" ? "#FFFFFF" : "var(--ds-text)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>Annually</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    backgroundColor:
                      billing === "annual"
                        ? "rgba(255,255,255,0.22)"
                        : "#E9F2FE",
                    color: billing === "annual" ? "#FFFFFF" : "#1868DB",
                    padding: "2px 7px",
                    borderRadius: "9999px",
                  }}
                >
                  SAVE UP TO 17%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pricing Cards */}
      <section className="loom-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          {/* Starter */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              border: "1px solid var(--ds-border)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h2 className="heading-md">Starter</h2>
              <p style={{ fontSize: "14px", color: "var(--lns-color-grey6)", marginTop: "6px" }}>
                Quick video messages for individuals
              </p>
              <div style={{ margin: "24px 0 8px", fontSize: "38px", fontWeight: 700 }}>
                $0
              </div>
              <div style={{ fontSize: "13px", color: "var(--lns-color-grey6)", marginBottom: "22px" }}>
                Free forever · Up to 25 videos
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                {["Up to 5 min/video", "720p HD recording", "Basic trimming", "Viewer insights"].map((f) => (
                  <li key={f} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <Check size={16} color="#1868DB" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/signup" className="btn-pill btn-outline" style={{ marginTop: "28px", width: "100%" }}>
              Sign up, it’s free
            </Link>
          </div>

          {/* Business */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              border: "1px solid var(--ds-border)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h2 className="heading-md">Business</h2>
              <p style={{ fontSize: "14px", color: "var(--lns-color-grey6)", marginTop: "6px" }}>
                Unlimited video for growing teams
              </p>
              <div style={{ margin: "24px 0 4px", fontSize: "38px", fontWeight: 700 }}>
                ${bizMonthlyRate}
                <span style={{ fontSize: "15px", fontWeight: 500, color: "var(--lns-color-grey6)" }}>
                  /user/mo
                </span>
              </div>
              <div style={{ fontSize: "13px", color: "#1868DB", fontWeight: 600, marginBottom: "22px" }}>
                Est. ${bizTotal.toLocaleString()}/{billing === "annual" ? "yr" : "mo"} for {safeSize} users
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                {["Unlimited videos & length", "Up to 4K recording", "Custom branding & CTAs", "Password protection"].map((f) => (
                  <li key={f} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <Check size={16} color="#1868DB" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/signup" className="btn-pill btn-soft" style={{ marginTop: "28px", width: "100%" }}>
              Start free 14-day trial
            </Link>
          </div>

          {/* Business + AI (Highlighted) */}
          <div
            style={{
              padding: "2.5px",
              borderRadius: "26px",
              background: "var(--lns-gradient-ai-primary)",
              boxShadow: "0 18px 42px rgba(24, 104, 219, 0.16)",
              display: "flex",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "24px",
                padding: "28px 24px",
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 className="heading-md">Business + AI</h2>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      backgroundColor: "#1868DB",
                      color: "#FFFFFF",
                      padding: "4px 10px",
                      borderRadius: "9999px",
                    }}
                  >
                    MOST POPULAR
                  </span>
                </div>
                <p style={{ fontSize: "14px", color: "var(--lns-color-grey6)", marginTop: "6px" }}>
                  Unlock Loom AI & automated workflows
                </p>
                <div style={{ margin: "24px 0 4px", fontSize: "38px", fontWeight: 700 }}>
                  ${aiMonthlyRate}
                  <span style={{ fontSize: "15px", fontWeight: 500, color: "var(--lns-color-grey6)" }}>
                    /user/mo
                  </span>
                </div>
                <div style={{ fontSize: "13px", color: "#1868DB", fontWeight: 600, marginBottom: "22px" }}>
                  Est. ${aiTotal.toLocaleString()}/{billing === "annual" ? "yr" : "mo"} for {safeSize} users
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                  {[
                    "Everything in Business",
                    "Auto titles, summaries & chapters",
                    "Filler word & silence removal",
                    "Auto create Jira, Linear & docs",
                  ].map((f) => (
                    <li key={f} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <Sparkles size={16} color="#1868DB" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/signup" className="btn-pill btn-primary" style={{ marginTop: "28px", width: "100%" }}>
                Start free 14-day trial
              </Link>
            </div>
          </div>

          {/* Enterprise */}
          <div
            style={{
              backgroundColor: "#111214",
              color: "#FFFFFF",
              borderRadius: "24px",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h2 className="heading-md" style={{ color: "#FFFFFF" }}>Enterprise</h2>
              <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)", marginTop: "6px" }}>
                Advanced security & scale controls
              </p>
              <div style={{ margin: "24px 0 8px", fontSize: "34px", fontWeight: 700 }}>
                Let’s Talk
              </div>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", marginBottom: "22px" }}>
                Custom annual billing & SLA
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px", fontSize: "14px" }}>
                {["SSO (SAML 2.0) & SCIM", "Custom data retention", "Salesforce & Audit logs", "Dedicated CSM"].map((f) => (
                  <li key={f} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <Check size={16} color="#66A3FF" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/enterprise" className="btn-pill btn-soft" style={{ marginTop: "28px", width: "100%" }}>
              Contact Sales
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="loom-container" style={{ marginTop: "88px" }}>
        <h2 className="heading-lg" style={{ textAlign: "center", marginBottom: "36px" }}>
          Compare all plan features
        </h2>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "700px" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid var(--ds-border)", textAlign: "left" }}>
                <th style={{ padding: "14px 12px" }}>Feature</th>
                <th style={{ padding: "14px 12px" }}>Starter</th>
                <th style={{ padding: "14px 12px" }}>Business</th>
                <th style={{ padding: "14px 12px", color: "#1868DB" }}>Business + AI</th>
                <th style={{ padding: "14px 12px" }}>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_CATEGORIES.map((cat) => (
                <React.Fragment key={cat.category}>
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        padding: "22px 12px 10px",
                        fontWeight: 700,
                        fontSize: "14px",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: "var(--lns-color-grey6)",
                      }}
                    >
                      {cat.category}
                    </td>
                  </tr>
                  {cat.rows.map((row) => (
                    <tr
                      key={String(row[0])}
                      style={{ borderBottom: "1px solid rgba(11,18,14,0.07)" }}
                    >
                      <td style={{ padding: "14px 12px", fontWeight: 500 }}>{row[0]}</td>
                      {row.slice(1).map((val, idx) => (
                        <td key={idx} style={{ padding: "14px 12px", fontSize: "14px" }}>
                          {val === true ? (
                            <Check size={17} color="#1868DB" />
                          ) : val === false ? (
                            <Minus size={16} color="#B8BAC0" />
                          ) : (
                            val
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="loom-container" style={{ marginTop: "88px", maxWidth: "820px" }}>
        <h2 className="heading-lg" style={{ textAlign: "center", marginBottom: "36px" }}>
          Frequently asked questions
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                style={{
                  border: "1px solid var(--ds-border)",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  style={{
                    width: "100%",
                    padding: "18px 22px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    textAlign: "left",
                    fontSize: "16px",
                    fontWeight: 600,
                  }}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 160ms ease",
                    }}
                  />
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: "0 22px 18px",
                      fontSize: "15px",
                      lineHeight: 1.6,
                      color: "var(--lns-color-grey6)",
                    }}
                  >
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
