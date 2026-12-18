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
  posterUrl?: string;
  videoUrl?: string;
  aspectRatio?: string;
  hideTopBar?: boolean;
}

const SPEEDS = [1, 1.2, 1.5, 2];

export const LoomPlayer: React.FC<LoomPlayerProps> = ({
  title = "Unstuck your team with Loom",
  author = "Loom Team",
  durationLabel = "1 min",
  posterUrl = `${import.meta.env.BASE_URL}assets/home/hero-poster.jpg`,
  videoUrl = `${import.meta.env.BASE_URL}assets/videos/hero.mp4`,
  aspectRatio = "16 / 9",
  hideTopBar = true,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(60);
  const [currentTime, setCurrentTime] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleVideoClick = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (!hasInteracted) {
      vid.muted = false;
      setIsMuted(false);
      setHasInteracted(true);
      if (vid.paused) {
        vid.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }
    togglePlay();
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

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
    const next = (speedIndex + 1) % SPEEDS.length;
    setSpeedIndex(next);
    if (videoRef.current) {
      videoRef.current.playbackRate = SPEEDS[next];
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setProgress(val);
    if (videoRef.current && duration > 0) {
      videoRef.current.currentTime = (val / 100) * duration;
    }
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

  return (
    <div ref={containerRef} className={styles.player} style={{ aspectRatio }}>
      <video
        ref={videoRef}
        src={videoUrl}
        poster={posterUrl}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="auto"
        onClick={handleVideoClick}
        onTimeUpdate={() => {
          const vid = videoRef.current;
          if (!vid) return;
          setCurrentTime(vid.currentTime);
          if (vid.duration) {
            setDuration(vid.duration);
            setProgress((vid.currentTime / vid.duration) * 100);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        className={styles.player__video}
      />

      {!hideTopBar && (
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
      )}

      {(!isPlaying || !hasInteracted) && (
        <button
          type="button"
          aria-label={!hasInteracted ? "Unmute and play with sound" : "Play video (K)"}
          onClick={handleVideoClick}
          className={styles["player__play-overlay"]}
          title={!hasInteracted ? "Click for sound" : "Play"}
        >
          {!hasInteracted ? (
            <Volume2 size={30} color="#FFFFFF" />
          ) : (
            <Play size={30} fill="#FFFFFF" style={{ marginLeft: "4px" }} />
          )}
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
