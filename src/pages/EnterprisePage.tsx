import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Lock, Globe, CheckCircle2 } from "lucide-react";

const ROI_STATS = [
  { metric: "50%", label: "fewer unnecessary meetings across distributed teams" },
  { metric: "18%", label: "increase in internal documentation engagement" },
  { metric: "19%", label: "higher sales reply rates with video outreach" },
];

const COMPLIANCE_BADGES = [
  "SOC 2 Type 2 Certified",
  "GDPR Compliant",
  "CCPA Ready",
  "Hosted on AWS (AES-256)",
];

export const EnterprisePage: React.FC = () => {
  return (
    <main>
      {/* Dark Hero */}
      <section
        style={{
          backgroundColor: "#1D1F24",
          color: "#FFFFFF",
          padding: "84px 24px 0",
          textAlign: "center",
        }}
      >
        <div className="loom-container">
          <span
            style={{
              display: "inline-block",
              backgroundColor: "rgba(24, 104, 219, 0.25)",
              color: "#85B8FF",
              padding: "6px 14px",
              borderRadius: "9999px",
              fontSize: "12.5px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Loom for Enterprise
          </span>
          <h1 className="heading-hero" style={{ color: "#FFFFFF", maxWidth: "780px", marginInline: "auto" }}>
            Companies work smarter with Loom
          </h1>
          <p
            style={{
              maxWidth: "620px",
              margin: "18px auto 32px",
              fontSize: "18px",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            Centralize video knowledge, enforce enterprise security, and cut
            meeting overload across your entire organization.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link to="/signup" className="btn-pill btn-primary">
              Contact Sales
            </Link>
            <Link to="/pricing" className="btn-pill btn-soft">
              View Enterprise pricing
            </Link>
          </div>

          <div
            style={{
              marginTop: "52px",
              maxWidth: "960px",
              marginInline: "auto",
              borderTopLeftRadius: "24px",
              borderTopRightRadius: "24px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "#FFFFFF",
              color: "#111214",
              padding: "28px",
              textAlign: "left",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "16px", marginBottom: "16px" }}>
              Q1 Results Overview · Enterprise Workspace
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
              {["Executive Town Hall", "Product Roadmap Q2", "Customer Onboarding Playbook"].map((t) => (
                <div key={t} style={{ backgroundColor: "#F8F8F8", borderRadius: "14px", padding: "16px", border: "1px solid rgba(11,18,14,0.08)" }}>
                  <div style={{ height: "90px", borderRadius: "10px", background: "linear-gradient(135deg, #1868DB 0%, #1C2B42 100%)", marginBottom: "10px" }} />
                  <div style={{ fontWeight: 700, fontSize: "14px" }}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ROI Metrics */}
      <section style={{ paddingBlock: "88px" }}>
        <div className="loom-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}
          >
            {ROI_STATS.map((item) => (
              <div
                key={item.metric}
                style={{
                  backgroundColor: "var(--thd-color-blue-10)",
                  borderRadius: "24px",
                  padding: "36px 28px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: "52px",
                    fontWeight: 700,
                    color: "#1868DB",
                    lineHeight: 1.1,
                  }}
                >
                  {item.metric}
                </div>
                <p
                  style={{
                    marginTop: "12px",
                    marginBottom: 0,
                    fontSize: "16px",
                    color: "var(--ds-text)",
                    fontWeight: 500,
                  }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section
        id="security"
        style={{
          paddingBlock: "80px",
          backgroundColor: "#F8F8F8",
        }}
      >
        <div className="loom-container">
          <div style={{ textAlign: "center", maxWidth: "700px", marginInline: "auto" }}>
            <h2 className="heading-xl">Enterprise-grade security &amp; governance</h2>
            <p style={{ marginTop: "14px", fontSize: "17px", color: "var(--lns-color-grey6)" }}>
              Backed by Atlassian’s security architecture, SSO/SCIM provisioning,
              and granular workspace controls.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "18px",
              marginTop: "42px",
            }}
          >
            {COMPLIANCE_BADGES.map((badge) => (
              <div
                key={badge}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "18px",
                  padding: "24px",
                  border: "1px solid var(--ds-border)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  fontWeight: 600,
                }}
              >
                <CheckCircle2 size={20} color="#1868DB" />
                <span>{badge}</span>
              </div>
            ))}
          </div>

          <div
            id="sdk"
            style={{
              marginTop: "36px",
              backgroundColor: "#111214",
              color: "#FFFFFF",
              borderRadius: "28px",
              padding: "42px 36px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
            }}
          >
            <div style={{ maxWidth: "600px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", color: "#85B8FF", fontWeight: 700, fontSize: "13px" }}>
                <ShieldCheck size={18} />
                <Lock size={16} />
                <Globe size={16} />
                <span>LOOM SDK &amp; CUSTOM GOVERNANCE</span>
              </div>
              <h3 className="heading-lg" style={{ color: "#FFFFFF" }}>
                Embed Loom recording directly into your platform
              </h3>
            </div>
            <Link to="/signup" className="btn-pill btn-primary">
              Request Enterprise Demo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
