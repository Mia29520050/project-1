import React from "react";
import { Link } from "react-router-dom";
import { Monitor, Globe, Smartphone, Download } from "lucide-react";

const PLATFORMS = [
  {
    icon: <Monitor size={26} />,
    title: "Loom Desktop App",
    subtitle: "Mac & Windows",
    desc: "Record up to 4K, draw on screen, and capture system audio effortlessly.",
    cta: "Download for Desktop",
  },
  {
    icon: <Globe size={26} />,
    title: "Loom Chrome Extension",
    subtitle: "Chrome & Edge",
    desc: "One-click browser tab or desktop recording directly from Chrome.",
    cta: "Add to Chrome",
  },
  {
    icon: <Smartphone size={26} />,
    title: "Loom Mobile App",
    subtitle: "iOS & Android",
    desc: "Record and share screen or camera updates from anywhere.",
    cta: "Get Mobile App",
  },
];

export const DownloadPage: React.FC = () => {
  return (
    <main style={{ paddingBlock: "80px" }}>
      <div className="loom-container" style={{ textAlign: "center", maxWidth: "820px", marginBottom: "56px" }}>
        <h1 className="heading-hero">Download Loom</h1>
        <p style={{ marginTop: "16px", fontSize: "18px", color: "var(--lns-color-grey6)" }}>
          Record from your browser, desktop, or phone—every video syncs
          instantly to your Loom library.
        </p>
      </div>

      <div
        className="loom-container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
        }}
      >
        {PLATFORMS.map((p) => (
          <div
            key={p.title}
            style={{
              backgroundColor: "#F8F8F8",
              borderRadius: "28px",
              padding: "36px 28px",
              border: "1px solid var(--ds-border)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div>
              <span
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  backgroundColor: "#E9F2FE",
                  color: "#1868DB",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                {p.icon}
              </span>
              <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#1868DB", marginBottom: "4px" }}>
                {p.subtitle}
              </div>
              <h2 className="heading-md">{p.title}</h2>
              <p style={{ marginTop: "10px", color: "var(--lns-color-grey6)", lineHeight: 1.55 }}>
                {p.desc}
              </p>
            </div>
            <Link to="/signup" className="btn-pill btn-primary" style={{ width: "100%" }}>
              <Download size={16} />
              <span>{p.cta}</span>
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
};
