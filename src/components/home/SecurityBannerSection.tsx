import React from "react";
import { Link } from "react-router-dom";
import { useInView } from "../../hooks/useInView";
import styles from "./SecurityBannerSection.module.scss";

export const SecurityBannerSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles.security} reveal-up ${inView ? "reveal-up--visible" : ""}`}
    >
      <div className={styles.security__plate}>
        <div className={`loom-container ${styles.security__inner}`}>
          <h2 className={`heading-xl ${styles.security__title}`}>
            Keep your content safe
          </h2>
          <p className={styles.security__body}>
            Enterprise-grade security to keep your data and your customer’s data
            private and secure. We offer SSO, SCIM as well as custom data
            retention policies and privacy settings.
          </p>
          <Link to="/enterprise#security" className="btn-pill btn-primary">
            Learn more
          </Link>
        </div>
      </div>
    </section>
  );
};
