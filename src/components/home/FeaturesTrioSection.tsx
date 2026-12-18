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

            <div className={styles.features__media}>
              <img
                src="/assets/home/edit-visual.jpg"
                alt="Edit your videos like a pro in Loom"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>

          {/* 2. Share (ChatUnfurlAnimation: #eed7fc + #48245d) */}
          <div
            className={`${styles.features__row} ${styles["features__row--reverse-mobile"]}`}
          >
            <div
              className={styles.features__media}
              style={{
                backgroundColor: "#eed7fc",
                padding: "8.5%",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {/* White right-aligned message bubble */}
              <div
                style={{
                  alignSelf: "flex-end",
                  backgroundColor: "#ffffff",
                  color: "#bf63f3",
                  padding: "12px 18px",
                  borderRadius: "18px 18px 4px 18px",
                  fontSize: "14px",
                  fontWeight: 600,
                  boxShadow: "0 6px 18px rgba(72, 36, 93, 0.08)",
                }}
              >
                Can you walk me through the Q4 roadmap?
              </div>

              {/* Dark violet reply bubble with unfurled Loom video */}
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#48245d",
                  color: "#ffffff",
                  padding: "16px",
                  borderRadius: "18px 18px 18px 4px",
                  width: "100%",
                  maxWidth: "360px",
                  boxShadow: "0 12px 28px rgba(72, 36, 93, 0.22)",
                }}
              >
                <div style={{ fontSize: "13.5px", marginBottom: "10px" }}>
                  Sure thing! Here’s a quick Loom:{" "}
                  <span style={{ color: "#c97cf4", textDecoration: "underline" }}>
                    loom.com/share/q4-roadmap
                  </span>
                </div>
                <img
                  src="/assets/home/screen.webp"
                  alt="Unfurled Loom screen recording"
                  style={{
                    width: "100%",
                    borderRadius: "12px",
                    marginBottom: "10px",
                  }}
                />
                <img
                  src="/assets/home/integrations.svg"
                  alt="Loom integrations"
                  style={{ width: "100%", height: "26px", objectFit: "contain" }}
                />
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

            <div className={styles.features__media}>
              <img
                src="/assets/home/vscode.webp"
                alt="Code walkthrough with Loom"
                className={styles.features__photo}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(179, 223, 114, 0.25) 0%, rgba(16, 18, 20, 0.35) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div className={styles["features__engage-overlay"]}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <video
                    src="/assets/videos/hero-bubb.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className={styles.features__presenter}
                  />
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.95)",
                      color: "#101214",
                      padding: "6px 12px",
                      borderRadius: "9999px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
                    }}
                  >
                    <img
                      src="/assets/avatars/jai-sm.jpg"
                      alt="Jai"
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "9999px",
                        objectFit: "cover",
                      }}
                    />
                    <span>Love this refactor!</span>
                  </div>
                </div>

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
