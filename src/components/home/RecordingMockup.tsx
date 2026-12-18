import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, Square, Trash2 } from "lucide-react";
import styles from "./RecordingMockup.module.scss";

const SLOTS = [
  { time: "8AM", event: { title: "Results Report", tall: false, fade: "fade2" } },
  { time: "9AM", event: { title: "Focus Work", tall: true, fade: "" } },
  { time: "10AM", event: { title: "Q4 Campaign Results", tall: false, fade: "fade3" } },
  { time: "11AM", event: { title: "1:1 with Dereje", tall: false, fade: "" } },
  { time: "Noon", event: { title: "Project Review", tall: false, fade: "fade4" } },
  { time: "1PM", event: { title: "1:1 with Sonya", tall: false, fade: "" } },
  { time: "2PM", event: { title: "Quarterly Budget Meeting", tall: false, fade: "fade5" } },
];

export const RecordingMockup: React.FC = () => {
  const [seconds, setSeconds] = useState(35);
  const [isPaused, setIsPaused] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);
  const [showResumeTooltip, setShowResumeTooltip] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSeconds((prev) => (prev >= 179 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const formatDuration = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section className={styles.recording}>
      <div className="loom-container">
        <div className={styles.recording__header}>
          <h2 className="heading-xl">
            The easiest screen recorder you’ll ever use
          </h2>
          <p className={styles.recording__subtitle}>
            Record in a few clicks. Share anywhere. Collaborate better.
          </p>
        </div>

        <div className={styles.recording__grid}>
          <div>
            <div className={styles["recording__dot-wrap"]}>
              <div className={styles.recording__dot} />
            </div>
            <h3 className="heading-lg">Lightning fast screen recording</h3>
            <p className={styles.recording__copy}>
              Easily record your screen and camera. Record on any device using
              Loom’s{" "}
              <Link to="/download" className={styles["recording__inline-link"]}>
                Chrome extension
              </Link>
              ,{" "}
              <Link to="/download" className={styles["recording__inline-link"]}>
                desktop app
              </Link>{" "}
              or{" "}
              <Link to="/download" className={styles["recording__inline-link"]}>
                mobile app
              </Link>
              .
            </p>
            <Link to="/screen-recorder" className="btn-pill btn-primary">
              Download now
            </Link>
          </div>

          <div className={styles.mockup}>
            <div className={styles.mockup__calendar}>
              {SLOTS.map((slot) => (
                <div key={slot.time} className={styles.mockup__slot}>
                  <span className={styles.mockup__time}>{slot.time}</span>
                  <div className={styles.mockup__line}>
                    {slot.event && (
                      <div
                        className={`${styles.mockup__event} ${
                          slot.event.tall ? styles["mockup__event--tall"] : ""
                        } ${
                          slot.event.fade
                            ? styles[`mockup__event--${slot.event.fade}`]
                            : ""
                        }`}
                      >
                        {slot.event.title}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles["mockup__center-overlay"]}>
              <div className={styles.mockup__bubble}>
                <video
                  src={`${import.meta.env.BASE_URL}assets/videos/angelina.mp4`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Presenter webcam bubble"
                />
              </div>

              <div
                className={`${styles.mockup__toolbar} ${
                  isCancelled ? styles["mockup__toolbar--cancelled"] : ""
                }`}
              >
                <button
                  type="button"
                  aria-label="Stop and restart timer"
                  onClick={() => {
                    setIsPaused(false);
                    setShowResumeTooltip(false);
                    setSeconds(0);
                  }}
                  className={styles["mockup__stop-btn"]}
                >
                  <Square size={9} fill="#101214" />
                </button>

                <span className={styles.mockup__timer}>
                  {formatDuration(seconds)}
                </span>

                <span className={styles.mockup__divider} />

                <div className={styles["mockup__pause-wrap"]}>
                  <button
                    type="button"
                    aria-label={isPaused ? "Resume recording" : "Pause recording"}
                    onClick={() => {
                      const next = !isPaused;
                      setIsPaused(next);
                      setShowResumeTooltip(next);
                    }}
                    className={styles["mockup__pause-btn"]}
                  >
                    {isPaused ? <Play size={14} fill="#101214" /> : <Pause size={14} fill="#101214" />}
                  </button>

                  {showResumeTooltip && (
                    <div className={styles.mockup__tooltip}>Resume</div>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Cancel recording"
                  onClick={() => {
                    setIsCancelled(true);
                    setIsPaused(true);
                    setTimeout(() => {
                      setIsCancelled(false);
                      setIsPaused(false);
                      setShowResumeTooltip(false);
                      setSeconds(0);
                    }, 900);
                  }}
                  className={styles["mockup__cancel-btn"]}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
