import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import styles from "./EnterpriseShowcaseSection.module.scss";

export const EnterpriseShowcaseSection: React.FC = () => {
  return (
    <section className={styles.enterprise}>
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

          <div className={styles.enterprise__mockup}>
            <img
              src="https://cdn.loom.com/assets/marketing/home/enterprise.webp"
              alt="Loom for Enterprise Results Overview"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
