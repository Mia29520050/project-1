import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import styles from "./EnterpriseShowcaseSection.module.scss";

export const EnterpriseShowcaseSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles.enterprise} reveal-up ${inView ? "reveal-up--visible" : ""}`}
    >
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
            style={{ position: "relative", border: "none", boxShadow: "none" }}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/home/glow.webp`}
              alt=""
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                pointerEvents: "none",
                animation: "enterprise-glow 14s infinite",
              }}
            />
            <img
              src={`${import.meta.env.BASE_URL}assets/home/enterprise.webp`}
              alt="Loom for Enterprise Results Overview"
              style={{ position: "relative", width: "100%", display: "block" }}
            />
            <video
              src={`${import.meta.env.BASE_URL}assets/videos/angelina.mp4`}
              autoPlay
              muted
              loop
              playsInline
              style={{
                position: "absolute",
                width: "20%",
                right: "16%",
                bottom: "12%",
                borderRadius: "9999px",
                border: "3px solid #FFFFFF",
                boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
