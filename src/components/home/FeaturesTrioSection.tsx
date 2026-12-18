import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import styles from "./FeaturesTrioSection.module.scss";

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
                src={`${import.meta.env.BASE_URL}assets/home/edit-visual.jpg`}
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
                <img
                  src={`${import.meta.env.BASE_URL}assets/home/integrations.svg`}
                  alt="Loom integrations with Google Workspace, Slack, Salesforce, Figma, and Jira"
                  style={{
                    width: "84%",
                    height: "auto",
                    marginInline: "auto",
                    display: "block",
                  }}
                />
              ) : (
                <>
                  <div
                    style={{
                      position: "relative",
                      alignSelf: "flex-end",
                      backgroundColor: "#ffffff",
                      color: "#bf63f3",
                      padding: "16px 20px",
                      borderRadius: "16px",
                      fontSize: "14.5px",
                      fontWeight: 500,
                      maxWidth: "320px",
                      boxShadow: "0 8px 24px rgba(72, 36, 93, 0.1)",
                    }}
                  >
                    Can you show me how to require two-factor authentication for
                    my team?
                    <span
                      style={{
                        position: "absolute",
                        right: "-8px",
                        top: "24px",
                        width: 0,
                        height: 0,
                        borderTop: "8px solid transparent",
                        borderBottom: "8px solid transparent",
                        borderLeft: "9px solid #ffffff",
                      }}
                    />
                  </div>

                  {sharePhase === 2 && (
                    <div
                      style={{
                        position: "relative",
                        alignSelf: "flex-start",
                        backgroundColor: "#48245d",
                        color: "#ffffff",
                        padding: "18px",
                        borderRadius: "16px",
                        width: "100%",
                        maxWidth: "340px",
                        boxShadow: "0 14px 32px rgba(72, 36, 93, 0.24)",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: "-8px",
                          top: "28px",
                          width: 0,
                          height: 0,
                          borderTop: "8px solid transparent",
                          borderBottom: "8px solid transparent",
                          borderRight: "9px solid #48245d",
                        }}
                      />
                      <div style={{ fontSize: "13.5px", lineHeight: 1.45, marginBottom: "12px" }}>
                        Of course! Here’s a short walkthrough of the steps
                        you’ll need to take:{" "}
                        <span style={{ color: "#c97cf4" }}>
                          loom.com/share/28u2o923
                        </span>
                      </div>
                      <div style={{ position: "relative", borderRadius: "12px", overflow: "hidden" }}>
                        <img
                          src={`${import.meta.env.BASE_URL}assets/home/screen.webp`}
                          alt="Unfurled Loom screen recording"
                          style={{
                            width: "100%",
                            display: "block",
                          }}
                        />
                        <video
                          src={`${import.meta.env.BASE_URL}assets/videos/ayana-sm.mp4`}
                          autoPlay
                          muted
                          loop
                          playsInline
                          style={{
                            position: "absolute",
                            left: "10px",
                            bottom: "10px",
                            width: "68px",
                            height: "68px",
                            borderRadius: "9999px",
                            objectFit: "cover",
                            boxShadow: "0 6px 16px rgba(0,0,0,0.3)",
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)",
                            width: "52px",
                            height: "52px",
                            borderRadius: "9999px",
                            backgroundColor: "rgba(30, 31, 33, 0.65)",
                            color: "#FFFFFF",
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Play size={22} fill="#FFFFFF" style={{ marginLeft: "3px" }} />
                        </span>
                      </div>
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
                src={`${import.meta.env.BASE_URL}assets/home/vscode.webp`}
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
                  src={`${import.meta.env.BASE_URL}assets/videos/hero-bubb.mp4`}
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
                    src={`${import.meta.env.BASE_URL}assets/avatars/jai-sm.jpg`}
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
                    src={`${import.meta.env.BASE_URL}assets/avatars/jai-sm.jpg`}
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
