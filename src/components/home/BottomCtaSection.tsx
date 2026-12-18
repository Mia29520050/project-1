import React from "react";
import { Link } from "react-router-dom";
import styles from "./BottomCtaSection.module.scss";

export const BottomCtaSection: React.FC = () => {
  return (
    <section className={styles["bottom-cta"]}>
      <div className={`loom-container ${styles["bottom-cta__card"]}`}>
        <h2 className="heading-lg">Loom powers great campaigns.</h2>
        <div className={styles["bottom-cta__actions"]}>
          <Link to="/signup" className="btn-pill btn-primary">
            Get Loom for free
          </Link>
          <div className={styles["bottom-cta__caption"]}>
            For Mac, Windows, iOS, and Android
          </div>
        </div>
      </div>
    </section>
  );
};
