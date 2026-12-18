import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import styles from "./FeaturesTrioSection.module.scss";

const INTEGRATION_APPS = [
  { name: "Meet", bg: "#FFFFFF", label: "🎥" },
  { name: "Drive", bg: "#FFFFFF", label: "△" },
  { name: "Calendar", bg: "#FFFFFF", label: "31" },
  { name: "Gmail", bg: "#FFFFFF", label: "M" },
  { name: "Docs", bg: "#FFFFFF", label: "▤" },
  { name: "Slack", bg: "#FFFFFF", label: "#" },
  { name: "Salesforce", bg: "#FFFFFF", label: "☁" },
  { name: "Figma", bg: "#FFFFFF", label: "❖" },
  { name: "Jira", bg: "#FFFFFF", label: "»" },
];

export const FeaturesTrioSection: React.FC = () => {
  const [timelinePct, setTimelinePct] = useState(35);
  const [sharePhase, setSharePhase] = useState<0 | 1 | 2>(2);

  useEffect(() => {
    const id = setInterval(() => {
      setTimelinePct((prev) => (prev >= 96 ? 8 : prev + 1.5));
    }, 120);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setSharePhase((prev) => ((prev + 1) % 3) as 0 | 1 | 2);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const showThumb = timelinePct >= 14 && timelinePct < 36;
  const showGreatPoint = timelinePct >= 36 && timelinePct < 66;
  const showLoveThis = timelinePct >= 66;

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
              <h3 className="heading-lg">Edit your videos like a pro</h3>
              <p className={styles.features__copy}>
                Loom’s intuitive editor lets you trim, stitch clips, add
                eye-catching backgrounds, and even enhance your message with
                text, arrows, and box overlays. The result? Engaging videos you
                can deliver fast.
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

          {/* 2. Share (cycles: 3x3 integrations grid -> question -> Loom reply) */}
          <div
            className={`${styles.features__row} ${styles["features__row--reverse-mobile"]}`}
          >
            <div
              className={styles.features__media}
              style={{
                backgroundColor: "#eed7fc",
                padding: "8.5%",
                aspectRatio: "1 / 1",
                display: "flex",
                flexDirection: "column",
                justifyContent: sharePhase === 0 ? "center" : "flex-start",
                gap: "16px",
              }}
            >
              {sharePhase === 0 ? (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "20px",
                    maxWidth: "300px",
                    marginInline: "auto",
                    width: "100%",
                  }}
                >
                  {INTEGRATION_APPS.map((app) => (
                    <div
                      key={app.name}
                      title={app.name}
                      style={{
                        aspectRatio: "1 / 1",
                        borderRadius: "9999px",
                        backgroundColor: app.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                        fontWeight: 800,
                        color: "#1868DB",
                        boxShadow: "0 8px 20px rgba(72, 36, 93, 0.12)",
                      }}
                    >
                      {app.label}
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div
                    style={{
                      alignSelf: "flex-end",
                      backgroundColor: "#ffffff",
                      color: "#bf63f3",
                      padding: "14px 18px",
                      borderRadius: "18px 18px 4px 18px",
                      fontSize: "14px",
                      fontWeight: 500,
                      maxWidth: "300px",
                      boxShadow: "0 6px 18px rgba(72, 36, 93, 0.08)",
                    }}
                  >
                    Can you show me how to require two-factor authentication for
                    my team?
                  </div>

                  {sharePhase === 2 && (
                    <div
                      style={{
                        alignSelf: "flex-start",
                        backgroundColor: "#48245d",
                        color: "#ffffff",
                        padding: "18px",
                        borderRadius: "18px 18px 18px 4px",
                        width: "100%",
                        maxWidth: "340px",
                        boxShadow: "0 12px 28px rgba(72, 36, 93, 0.22)",
                      }}
                    >
                      <div style={{ fontSize: "13.5px", lineHeight: 1.45, marginBottom: "12px" }}>
                        Of course! Here’s a short walkthrough of the steps
                        you’ll need to take:{" "}
                        <span style={{ color: "#c97cf4" }}>
                          loom.com/share/28u2o923
                        </span>
                      </div>
                      <img
                        src="/assets/home/screen.webp"
                        alt="Unfurled Loom screen recording"
                        style={{
                          width: "100%",
                          borderRadius: "12px",
                        }}
                      />
                    </div>
                  )}
                </>
              )}
            </div>

            <div>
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
              <h3 className="heading-lg">Engage and connect with video</h3>
              <p className={styles.features__copy}>
                Easily collaborate by adding emojis, comments, tasks and CTAs to
                your video message. Empower remote teams to communicate better
                across timezones using transcripts and captions in 50+
                languages.
              </p>
              <Link to="/customers" className={styles.features__link}>
                <span>Connect over video</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div
              className={styles.features__media}
              style={{ aspectRatio: "1 / 1", position: "relative" }}
            >
              <img
                src="/assets/home/vscode.webp"
                alt="Code walkthrough with Loom"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(179, 223, 114, 0.16) 0%, rgba(179, 223, 114, 0.28) 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  pointerEvents: "none",
                }}
              >
                <video
                  src="/assets/videos/hero-bubb.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{
                    width: "42%",
                    aspectRatio: "1 / 1",
                    borderRadius: "9999px",
                    objectFit: "cover",
                    boxShadow: "0 18px 40px rgba(16, 18, 20, 0.24)",
                  }}
                />
              </div>

              {showThumb && (
                <div
                  style={{
                    position: "absolute",
                    left: "16%",
                    bottom: "12%",
                    fontSize: "34px",
                    filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.18))",
                  }}
                >
                  👍
                </div>
              )}

              {showGreatPoint && (
                <div
                  style={{
                    position: "absolute",
                    left: "30%",
                    bottom: "13%",
                    backgroundColor: "#82b536",
                    color: "#101214",
                    padding: "8px 18px 8px 10px",
                    borderRadius: "9999px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: 600,
                    fontSize: "15px",
                    boxShadow: "0 10px 24px rgba(16,18,20,0.18)",
                  }}
                >
                  <img
                    src="/assets/avatars/jai-sm.jpg"
                    alt="Jai"
                    style={{ width: "36px", height: "36px", borderRadius: "9999px", objectFit: "cover" }}
                  />
                  <span>Great point!</span>
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-7px",
                      left: "46%",
                      width: 0,
                      height: 0,
                      borderLeft: "8px solid transparent",
                      borderRight: "8px solid transparent",
                      borderTop: "8px solid #82b536",
                    }}
                  />
                </div>
              )}

              {showLoveThis && (
                <div
                  style={{
                    position: "absolute",
                    right: "8%",
                    bottom: "13%",
                    backgroundColor: "#82b536",
                    color: "#101214",
                    padding: "8px 18px 8px 10px",
                    borderRadius: "9999px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    fontWeight: 600,
                    fontSize: "15px",
                    boxShadow: "0 10px 24px rgba(16,18,20,0.18)",
                  }}
                >
                  <img
                    src="/assets/avatars/jai-sm.jpg"
                    alt="Jai"
                    style={{ width: "36px", height: "36px", borderRadius: "9999px", objectFit: "cover" }}
                  />
                  <span>Yes! Really love this</span>
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-7px",
                      left: "48%",
                      width: 0,
                      height: 0,
                      borderLeft: "8px solid transparent",
                      borderRight: "8px solid transparent",
                      borderTop: "8px solid #82b536",
                    }}
                  />
                </div>
              )}

              <div
                style={{
                  position: "absolute",
                  left: "6%",
                  right: "6%",
                  bottom: "5%",
                  height: "14px",
                  borderRadius: "9999px",
                  backgroundColor: "rgba(255, 255, 255, 0.96)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${timelinePct}%`,
                    backgroundColor: "#82b536",
                    borderRadius: "9999px",
                    transition: "width 120ms linear",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
