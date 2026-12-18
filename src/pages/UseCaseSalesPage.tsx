import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const SALES_TABS = [
  {
    id: "Record",
    badge: "",
    title: "Record personalized prospect walkthroughs in seconds",
    body: "Capture your prospect’s website or deck with your camera bubble to stand out in crowded inboxes.",
  },
  {
    id: "Share",
    badge: "",
    title: "Send instant links or animated GIF previews",
    body: "Paste a Loom link directly into Gmail, Outlook, Outreach, or LinkedIn and it unfurls with a clickable preview.",
  },
  {
    id: "Integrate",
    badge: "NEW",
    title: "Sync video engagement directly to your CRM",
    body: "Automatically log Loom views and CTA clicks inside Salesforce and HubSpot.",
  },
  {
    id: "Track",
    badge: "NEW",
    title: "Know the moment a champion watches your pitch",
    body: "Get instant notifications when prospects view, replay, or react to your video.",
  },
  {
    id: "Personalize",
    badge: "NEW",
    title: "Scale custom outreach with dynamic variables",
    body: "Use Loom AI and custom thumbnails to greet every buyer by name.",
  },
  {
    id: "Customize",
    badge: "",
    title: "Add your own calendar or demo link as a CTA",
    body: "Turn every video player into a conversion surface with an embedded Calendly or Chili Piper button.",
  },
  {
    id: "Action",
    badge: "",
    title: "Turn buyer questions into clear next steps",
    body: "Generate AI summaries and action items right below your video so deals keep moving.",
  },
];

export const UseCaseSalesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [activeTab, setActiveTab] = useState(0);

  const label = slug
    ? slug.charAt(0).toUpperCase() + slug.slice(1)
    : "Sales";

  const current = SALES_TABS[activeTab];

  return (
    <main>
      {/* Dark Plum Hero */}
      <section
        style={{
          backgroundColor: "#2D1E3E",
          color: "#FFFFFF",
          padding: "88px 24px",
          textAlign: "center",
        }}
      >
        <div className="loom-container" style={{ maxWidth: "820px" }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "rgba(255,255,255,0.14)",
              padding: "6px 14px",
              borderRadius: "9999px",
              fontSize: "12.5px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "18px",
            }}
          >
            Loom for {label}
          </span>
          <h1 className="heading-hero" style={{ color: "#FFFFFF" }}>
            {slug && slug !== "sales"
              ? `Work faster and smarter in ${label} with Loom`
              : "Sell faster and smarter with Loom"}
          </h1>
          <p
            style={{
              marginTop: "18px",
              marginBottom: "32px",
              fontSize: "18px",
              color: "rgba(255,255,255,0.82)",
            }}
          >
            Cut through inbox noise, personalize outreach at scale, and close
            more deals with async video messaging.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/signup" className="btn-pill btn-primary">
              Get Loom for free
            </Link>
            <Link to="/pricing" className="btn-pill btn-soft">
              View Team Plans
            </Link>
          </div>
        </div>
      </section>

      {/* 7-Tab Pill Switcher */}
      <section style={{ paddingBlock: "88px" }}>
        <div className="loom-container">
          <h2 className="heading-xl" style={{ textAlign: "center", marginBottom: "32px" }}>
            Built for every step of your workflow
          </h2>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "10px",
              marginBottom: "40px",
            }}
          >
            {SALES_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(idx)}
                style={{
                  padding: "10px 18px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 600,
                  backgroundColor: activeTab === idx ? "#1868DB" : "#F0F1F2",
                  color: activeTab === idx ? "#FFFFFF" : "var(--ds-text)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span>{tab.id}</span>
                {tab.badge && (
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 800,
                      backgroundColor:
                        activeTab === idx ? "rgba(255,255,255,0.22)" : "#E9F2FE",
                      color: activeTab === idx ? "#FFFFFF" : "#1868DB",
                      padding: "2px 6px",
                      borderRadius: "9999px",
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "#F8F8F8",
              borderRadius: "32px",
              padding: "44px 36px",
              border: "1px solid var(--ds-border)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "36px",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#1868DB", marginBottom: "8px" }}>
                {current.id.toUpperCase()}
              </div>
              <h3 className="heading-lg">{current.title}</h3>
              <p style={{ marginTop: "14px", fontSize: "17px", color: "var(--lns-color-grey6)", lineHeight: 1.6 }}>
                {current.body}
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "22px",
                padding: "26px",
                boxShadow: "var(--lns-shadow-large)",
              }}
            >
              <div
                style={{
                  height: "230px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, #2D1E3E 0%, #1868DB 100%)",
                  color: "#FFFFFF",
                  padding: "24px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: "12px", fontWeight: 700, opacity: 0.8 }}>
                  LOOM WORKFLOW PREVIEW
                </span>
                <div style={{ fontSize: "20px", fontWeight: 700 }}>
                  {current.id}: {current.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="loom-container" style={{ paddingBottom: "96px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          <div style={{ backgroundColor: "#EFF7C8", borderRadius: "28px", padding: "36px" }}>
            <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "10px" }}>INTERCOM</div>
            <div style={{ fontSize: "44px", fontWeight: 700, color: "#111214" }}>+19%</div>
            <p style={{ fontSize: "16px", marginTop: "8px" }}>
              higher outbound reply rates when reps send personalized Loom videos.
            </p>
          </div>
          <div style={{ backgroundColor: "#ECE8FC", borderRadius: "28px", padding: "36px" }}>
            <div style={{ fontWeight: 800, fontSize: "14px", marginBottom: "10px" }}>QWILR</div>
            <div style={{ fontSize: "44px", fontWeight: 700, color: "#111214" }}>2× faster</div>
            <p style={{ fontSize: "16px", marginTop: "8px" }}>
              deal cycles by embedding async Loom proposal walkthroughs.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};
