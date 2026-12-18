import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import styles from "./EnterpriseShowcaseSection.module.scss";

export const EnterpriseShowcaseSection: React.FC = () => {
  return (
    <section className={styles.enterprise}>
      <div className={styles.enterprise__plate}>
        <div className="loom-container">
          <h2 className={`heading-xl ${styles.enterprise__title}`}>
            Loom for Enterprise
          </h2>
          <p className={styles.enterprise__subtitle}>
            Loom for Enterprise helps teams securely manage and organize async
            video communication at scale
          </p>
          <Link to="/enterprise" className="btn-pill btn-primary">
            <span>Learn more</span>
            <ExternalLink size={16} />
          </Link>

          <div
            className={styles.enterprise__mockup}
            style={{ backgroundColor: "#FFFFFF", color: "#111214", padding: "24px", textAlign: "left" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <strong style={{ fontSize: "16px" }}>Q1 Results Overview · Enterprise Library</strong>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#1868DB", backgroundColor: "#E9F2FE", padding: "4px 10px", borderRadius: "9999px" }}>
                SSO &amp; SCIM Protected
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
              {[
                { title: "Q1 Revenue Recap", views: "1,420 views", dur: "4:12" },
                { title: "Engineering All-Hands", views: "892 views", dur: "12:05" },
                { title: "Security & SOC 2 Audit", views: "418 views", dur: "3:40" },
              ].map((v) => (
                <div key={v.title} style={{ backgroundColor: "#F8F8F8", borderRadius: "14px", padding: "14px", border: "1px solid rgba(11,18,14,0.08)" }}>
                  <div style={{ height: "84px", borderRadius: "10px", background: "linear-gradient(135deg, #1868DB 0%, #1C2B42 100%)", marginBottom: "10px", display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: "8px", color: "#FFFFFF", fontSize: "11px", fontWeight: 700 }}>
                    {v.dur}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "13.5px" }}>{v.title}</div>
                  <div style={{ fontSize: "12px", color: "#6B6E76", marginTop: "3px" }}>{v.views}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
