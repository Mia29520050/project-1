import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  MoreHorizontal,
  Sparkles,
} from "lucide-react";
import styles from "./LoomPlayer.module.scss";

interface LoomPlayerProps {
  title?: string;
  author?: string;
  durationLabel?: string;
  aspectRatio?: string;
}

const SPEEDS = [1, 1.2, 1.5, 2];

export const LoomPlayer: React.FC<LoomPlayerProps> = ({
  title = "Unstuck your team with Loom",
  author = "Loom Team",
  durationLabel = "1 min",
  aspectRatio = "16 / 9",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [duration] = useState(60);
  const [currentTime, setCurrentTime] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const rate = SPEEDS[speedIndex];
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.25 * rate;
        if (next >= duration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [isPlaying, speedIndex, duration]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "k" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        if (containerRef.current?.matches(":hover")) {
          e.preventDefault();
          togglePlay();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const cycleSpeed = () => {
    setSpeedIndex((prev) => (prev + 1) % SPEEDS.length);
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setCurrentTime((val / 100) * duration);
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const activeSlide =
    currentTime < 20
      ? {
          tag: "0:00 · RECORD SCREEN & CAM",
          heading: "Skip the 30-minute status meeting",
          sub: "Record your screen, voice, and camera in one click and share an instant link.",
        }
      : currentTime < 40
      ? {
          tag: "0:20 · LOOM AI",
          heading: "Auto titles, summaries & chapters",
          sub: "Loom AI removes filler words and writes the recap for your team automatically.",
        }
      : {
          tag: "0:40 · ASYNC COLLABORATION",
          heading: "Timestamped comments & reactions",
          sub: "Teammates reply right on the video timeline across any time zone.",
        };

  return (
    <div
      ref={containerRef}
      className={styles.player}
      style={{ aspectRatio }}
    >
      {/* Interactive Loom Walkthrough Canvas (zero external media failures) */}
      <div
        onClick={togglePlay}
        style={{
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 20% 20%, #24488A 0%, #111622 55%, #0D0F14 100%)",
          padding: "76px 36px 96px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#FFFFFF",
          cursor: "pointer",
          position: "relative",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: "20px",
            padding: "28px 32px",
            maxWidth: "680px",
            width: "100%",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "#85B8FF",
              marginBottom: "10px",
            }}
          >
            {activeSlide.tag}
          </div>
          <div
            style={{
              fontSize: "clamp(1.25rem, 2.5vw, 2rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              marginBottom: "10px",
            }}
          >
            {activeSlide.heading}
          </div>
          <div
            style={{
              fontSize: "clamp(0.875rem, 1.3vw, 1.05rem)",
              color: "rgba(255,255,255,0.78)",
              maxWidth: "540px",
              marginInline: "auto",
            }}
          >
            {activeSlide.sub}
          </div>
        </div>

        {/* Circular Presenter Bubble */}
        <div
          style={{
            position: "absolute",
            bottom: "88px",
            left: "28px",
            width: "74px",
            height: "74px",
            borderRadius: "9999px",
            overflow: "hidden",
            border: "3px solid #FFFFFF",
            boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
          }}
        >
          <svg viewBox="0 0 74 74" width="100%" height="100%" aria-hidden="true">
            <rect width="74" height="74" fill="#1868DB" />
            <circle cx="37" cy="28" r="12" fill="#F6D5B8" />
            <path d="M15 70c2-15 12-22 22-22s20 7 22 22" fill="#FFFFFF" />
          </svg>
        </div>
      </div>

      <div className={styles.player__top}>
        <div className={styles["player__title-chip"]}>
          <span className={styles.player__avatar}>L</span>
          <span>{title}</span>
          <span className={styles.player__author}>· {author}</span>
        </div>

        <div className={styles["player__duration-chip"]}>
          <Sparkles size={13} />
          <span>{durationLabel}</span>
        </div>
      </div>

      {!isPlaying && (
        <button
          type="button"
          aria-label="Play video (K)"
          onClick={togglePlay}
          className={styles["player__play-overlay"]}
        >
          <Play size={30} fill="#FFFFFF" style={{ marginLeft: "4px" }} />
        </button>
      )}

      <div className={styles.player__controls}>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={progress}
          onChange={handleSeek}
          aria-label="Seek video"
          className={styles.player__seek}
        />
        <div className={styles.player__bar}>
          <div className={styles.player__group}>
            <button
              type="button"
              aria-label={isPlaying ? "Pause" : "Play"}
              onClick={togglePlay}
              className={styles["player__icon-btn"]}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button
              type="button"
              aria-label={isMuted ? "Unmute" : "Mute"}
              onClick={toggleMute}
              className={styles["player__icon-btn"]}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <span className={styles.player__time}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className={styles.player__group}>
            <button
              type="button"
              onClick={cycleSpeed}
              aria-label="Playback speed"
              className={styles.player__speed}
            >
              {SPEEDS[speedIndex]}×
            </button>

            <button
              type="button"
              aria-label="More options"
              onClick={() => setShowMenu((prev) => !prev)}
              className={styles["player__icon-btn"]}
            >
              <MoreHorizontal size={18} />
            </button>

            {showMenu && (
              <div className={styles.player__menu}>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    setCopiedLink(true);
                    setTimeout(() => setCopiedLink(false), 1800);
                  }}
                  className={styles["player__menu-item"]}
                >
                  {copiedLink ? "Copied link!" : "Copy video link"}
                </button>
              </div>
            )}

            <button
              type="button"
              aria-label="Fullscreen"
              onClick={handleFullscreen}
              className={styles["player__icon-btn"]}
            >
              <Maximize2 size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
