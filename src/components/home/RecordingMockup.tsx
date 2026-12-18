import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, Square, Trash2 } from "lucide-react";
import styles from "./RecordingMockup.module.scss";

const SCHEDULE_BLOCKS = [
  { time: "8 AM", title: "Focus Work", color: "#F6E7A8" },
  { time: "9 AM", title: "Results Report", color: "#D4E8FE" },
  { time: "10 AM", title: "1:1 with Dereje", color: "#D8F3DC" },
  { time: "11 AM", title: "Q4 Campaign Review", color: "#E5DDFB" },
  { time: "12 PM", title: "Project Review", color: "#FCE2DB" },
  { time: "1 PM", title: "1:1 with Sonya", color: "#D4E8FE" },
  { time: "2 PM", title: "Quarterly Budget Meeting", color: "#F6E7A8" },
];

export const RecordingMockup: React.FC = () => {
  const [seconds, setSeconds] = useState(48);
  const [isPaused, setIsPaused] = useState(false);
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
            <div className={styles.recording__dot} />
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
            <div className={styles.mockup__top}>
              <div className={styles.mockup__dots}>
                <span
                  className={`${styles["mockup__win-dot"]} ${styles["mockup__win-dot--red"]}`}
                />
                <span
                  className={`${styles["mockup__win-dot"]} ${styles["mockup__win-dot--yellow"]}`}
                />
                <span
                  className={`${styles["mockup__win-dot"]} ${styles["mockup__win-dot--green"]}`}
                />
              </div>
              <span className={styles.mockup__date}>Today · Calendar</span>
            </div>

            <div className={styles.mockup__calendar}>
              {SCHEDULE_BLOCKS.map((item) => (
                <div key={item.time} className={styles.mockup__row}>
                  <span className={styles.mockup__time}>{item.time}</span>
                  <div
                    className={styles.mockup__event}
                    style={{ backgroundColor: item.color }}
                  >
                    {item.title}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.mockup__overlay}>
              <div className={styles.mockup__bubble}>
                <svg viewBox="0 0 92 92" width="100%" height="100%" aria-label="Presenter webcam bubble">
                  <defs>
                    <linearGradient id="ayanaGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1868DB" />
                      <stop offset="100%" stopColor="#6E5DC6" />
                    </linearGradient>
                  </defs>
                  <rect width="92" height="92" fill="url(#ayanaGrad)" />
                  <circle cx="46" cy="36" r="15" fill="#F6D5B8" />
                  <path d="M20 88c2-18 14-27 26-27s24 9 26 27" fill="#FFFFFF" opacity="0.95" />
                  <path d="M31 32c0-10 7-17 15-17s15 7 15 17c-4-4-10-6-15-6s-11 2-15 6z" fill="#292A2E" />
                </svg>
              </div>

              <div className={styles.mockup__toolbar}>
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
                  <Square size={10} fill="#FFFFFF" />
                </button>

                <span className={styles.mockup__timer}>
                  {formatDuration(seconds)}
                </span>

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
                    {isPaused ? <Play size={13} /> : <Pause size={13} />}
                  </button>

                  {showResumeTooltip && (
                    <div className={styles.mockup__tooltip}>Resume</div>
                  )}
                </div>

                <button
                  type="button"
                  aria-label="Cancel recording"
                  onClick={() => {
                    setIsPaused(true);
                    setShowResumeTooltip(true);
                    setSeconds(48);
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
