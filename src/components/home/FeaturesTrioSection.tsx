import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Scissors, Share2, MessageSquareHeart } from "lucide-react";
import styles from "./FeaturesTrioSection.module.scss";

export const FeaturesTrioSection: React.FC = () => {
  const [selectedReaction, setSelectedReaction] = useState<string>("🙌");

  return (
    <section className={styles.features}>
      <div className="loom-container">
        <h2 className={`heading-xl ${styles.features__heading}`}>
          So much more than a screen recorder
        </h2>

        <div className={styles.features__stack}>
          {/* 1. Edit */}
          <div className={styles.features__row}>
            <div>
              <span className={styles["features__icon-box"]}>
                <Scissors size={20} />
              </span>
              <h3 className="heading-lg">Edit your videos like a pro</h3>
              <p className={styles.features__copy}>
                Trim awkward pauses, stitch clips together, and remove filler
                words automatically with AI—no video editing experience
                required.
              </p>
              <Link to="/ai" className={styles.features__link}>
                <span>Record now</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles["features__editor-box"]}>
              <div className={styles["features__editor-card"]}>
                <div className={styles["features__editor-top"]}>
                  <span>AI Timeline Editor</span>
                  <span className={styles["features__editor-highlight"]}>
                    14 filler words removed
                  </span>
                </div>
                <div className={styles.features__timeline} />
                <div className={styles.features__chips}>
                  <span className={styles.features__chip}>✂ Trim</span>
                  <span className={styles.features__chip}>✨ Remove silences</span>
                  <span className={styles.features__chip}>+ Stitch clip</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Share */}
          <div
            className={`${styles.features__row} ${styles["features__row--reverse-mobile"]}`}
          >
            <div className={styles.features__media} style={{ backgroundColor: "#E9F2FE", padding: "24px" }}>
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "18px",
                  padding: "20px",
                  boxShadow: "0 12px 28px rgba(17,18,20,0.08)",
                }}
              >
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#1868DB", marginBottom: "10px" }}>
                  #product-launches · Slack
                </div>
                <div style={{ fontSize: "14px", fontWeight: 600, marginBottom: "14px" }}>
                  Ayana shared a Loom: “Q4 Onboarding Funnel Walkthrough”
                </div>
                <div
                  style={{
                    height: "150px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, #1868DB 0%, #5243AA 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontWeight: 700,
                    fontSize: "15px",
                  }}
                >
                  ▶ 2:14 · Embedded Player Preview
                </div>
              </div>
              <div className={styles["features__embed-pill"]}>
                <span>Embedded in Slack · Jira · Notion</span>
              </div>
            </div>

            <div>
              <span className={styles["features__icon-box"]}>
                <Share2 size={20} />
              </span>
              <h3 className="heading-lg">
                Share or embed video anywhere you work
              </h3>
              <p className={styles.features__copy}>
                From Google Workspace to Slack, Loom videos seamlessly integrate
                with hundreds of tools you use every day.
              </p>
              <Link to="/screen-recorder" className={styles.features__link}>
                <span>Start sharing</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* 3. Engage */}
          <div className={styles.features__row}>
            <div>
              <span className={styles["features__icon-box"]}>
                <MessageSquareHeart size={20} />
              </span>
              <h3 className="heading-lg">Engage and connect with video</h3>
              <p className={styles.features__copy}>
                Collaborate with timestamped comments, emoji reactions, and
                accurate transcripts and captions in 50+ languages.
              </p>
              <Link to="/customers" className={styles.features__link}>
                <span>Connect over video</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.features__media} style={{ backgroundColor: "#1D1F24", padding: "24px", minHeight: "300px" }}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "12.5px",
                  lineHeight: 1.65,
                  color: "#E2E8F0",
                  paddingBottom: "72px",
                }}
              >
                <div style={{ color: "#66A3FF", marginBottom: "8px" }}>// src/api/checkout.ts</div>
                <div>export async function applyCoupon(code: string) &#123;</div>
                <div style={{ paddingLeft: "16px", color: "#9AE6B4" }}>
                  const res = await fetch(&quot;/api/coupons/&quot; + code);
                </div>
                <div style={{ paddingLeft: "16px", color: "#FBD38D" }}>
                  if (!res.ok) return &#123; valid: false &#125;;
                </div>
                <div>&#125;</div>
              </div>
              <div className={styles["features__engage-overlay"]}>
                <svg viewBox="0 0 56 56" width="56" height="56" className={styles.features__presenter} aria-label="Jai presenter">
                  <rect width="56" height="56" fill="#5243AA" />
                  <circle cx="28" cy="22" r="9" fill="#F6D5B8" />
                  <path d="M12 54c2-12 8-17 16-17s14 5 16 17" fill="#FFFFFF" />
                </svg>
                <div className={styles.features__reactions}>
                  {["😂", "😍", "😮", "🙌", "👍"].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedReaction(emoji)}
                      className={`${styles["features__reaction-btn"]} ${
                        selectedReaction === emoji
                          ? styles["features__reaction-btn--active"]
                          : ""
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
