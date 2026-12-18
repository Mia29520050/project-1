import React from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { LoomPlayer } from "../LoomPlayer";
import styles from "./HeroSection.module.scss";

export const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className="loom-container">
        <h1 className={`heading-hero ${styles.hero__title}`}>
          One video is worth a thousand words
        </h1>
        <p className={styles.hero__subtitle}>
          Easily record and share AI-powered video messages with your teammates
          and customers to supercharge productivity
        </p>

        <div className={styles.hero__actions}>
          <Link to="/signup" className="btn-pill btn-primary">
            Get Loom for free
          </Link>
          <Link to="/download" className="btn-pill btn-outline">
            <Download size={17} />
            <span>Install Chrome Extension</span>
          </Link>
        </div>

        <div className={styles.hero__player}>
          <LoomPlayer />
        </div>
      </div>
    </section>
  );
};
