import React, { useEffect, useRef, useState } from "react";
import { Camera, Mic, VideoOff } from "lucide-react";

export const WebcamMicTestPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [isActive, setIsActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [audioLevel, setAudioLevel] = useState(0);

  const stopDevices = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setIsActive(false);
    setAudioLevel(0);
  };

  useEffect(() => {
    return () => stopDevices();
  }, []);

  const requestAccess = async () => {
    setErrorMsg(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsActive(true);

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          if (!streamRef.current) return;
          analyser.getByteFrequencyData(data);
          const avg = data.reduce((a, b) => a + b, 0) / data.length;
          setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
          requestAnimationFrame(tick);
        };
        tick();
      }
    } catch {
      setErrorMsg(
        "Camera or microphone permission was denied or no device was found."
      );
    }
  };

  return (
    <main>
      <section
        style={{
          backgroundColor: "#4C226A",
          color: "#FFFFFF",
          padding: "76px 24px",
          textAlign: "center",
        }}
      >
        <div className="loom-container" style={{ maxWidth: "780px" }}>
          <h1 className="heading-hero" style={{ color: "#FFFFFF" }}>
            Free Online Webcam &amp; Mic Test
          </h1>
          <p style={{ marginTop: "16px", fontSize: "18px", color: "rgba(255,255,255,0.84)" }}>
            Check your camera and microphone before recording your next Loom.
          </p>
        </div>
      </section>

      <section className="loom-container" style={{ paddingBlock: "64px", maxWidth: "820px" }}>
        <div
          style={{
            backgroundColor: "#F8F8F8",
            borderRadius: "28px",
            padding: "32px",
            border: "1px solid var(--ds-border)",
          }}
        >
          <div
            style={{
              aspectRatio: "16 / 9",
              backgroundColor: "#111214",
              borderRadius: "20px",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              position: "relative",
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: isActive ? "block" : "none",
              }}
            />
            {!isActive && (
              <div style={{ textAlign: "center", padding: "24px" }}>
                <VideoOff size={42} style={{ marginInline: "auto", opacity: 0.7 }} />
                <div style={{ marginTop: "12px", fontWeight: 700, fontSize: "18px" }}>
                  Video Offline
                </div>
                <p style={{ fontSize: "14px", opacity: 0.7, marginTop: "6px" }}>
                  Click “Allow Access” below to preview your webcam and mic.
                </p>
              </div>
            )}
          </div>

          {errorMsg && (
            <div
              style={{
                marginTop: "16px",
                padding: "12px 16px",
                borderRadius: "12px",
                backgroundColor: "#FFEBE6",
                color: "#BF2600",
                fontSize: "14px",
                fontWeight: 500,
              }}
            >
              {errorMsg}
            </div>
          )}

          {/* Mic Meter & Controls */}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div style={{ flex: 1, minWidth: "220px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 600, marginBottom: "8px" }}>
                <Mic size={16} color="#1868DB" />
                <span>Microphone Level</span>
              </div>
              <div
                style={{
                  height: "10px",
                  borderRadius: "9999px",
                  backgroundColor: "#E0E2E6",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${audioLevel}%`,
                    backgroundColor: "#1868DB",
                    transition: "width 80ms linear",
                  }}
                />
              </div>
            </div>

            {!isActive ? (
              <button
                type="button"
                onClick={requestAccess}
                className="btn-pill btn-primary"
              >
                <Camera size={17} />
                <span>Allow Access</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopDevices}
                className="btn-pill btn-outline"
              >
                Stop Test
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
