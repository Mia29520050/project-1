import React from "react";
import { Link } from "react-router-dom";
import styles from "./LogoMarquee.module.scss";

const ROW_1 = [
  "HubSpot",
  "LACOSTE",
  "Postclick",
  "LaunchDarkly",
  "Remote",
  "MetaLab",
  "ATLASSIAN",
  "Juniper",
  "braze",
  "gtmhub",
  "greenhouse",
  "Brex",
  "FabFitFun",
];

const ROW_2 = [
  "Ford",
  "Mercedes-Benz",
  "TESLA",
  "VOLVO",
  "Goldman Sachs",
  "asana",
  "Intercom",
  "Typeform",
];

const ROW_3 = [
  "wayfair",
  "Walmart",
  "GAP",
  "NORDSTROM",
  "Disney",
  "ticketmaster",
  "A+E Networks",
];

const MarqueeRow: React.FC<{ items: string[]; direction: "left" | "right" }> = ({
  items,
  direction,
}) => {
  const repeated = [...items, ...items, ...items];
  const dirClass =
    direction === "left"
      ? styles["marquee__track--left"]
      : styles["marquee__track--right"];

  return (
    <div className={styles.marquee}>
      <div className={`${styles.marquee__track} ${dirClass}`}>
        {repeated.map((name, idx) => (
          <div key={`${name}-${idx}`} className={styles.marquee__item}>
            {name}
          </div>
        ))}
      </div>
    </div>
  );
};

export const LogoMarquee: React.FC = () => {
  return (
    <section className={styles["marquee-section"]}>
      <div className="loom-container">
        <h2 className={`heading-lg ${styles["marquee-section__title"]}`}>
          64% of companies on Forbes’ 2026 AI 50 list are Loom customers.
        </h2>
        <div className={styles["marquee-section__cta"]}>
          <Link to="/signup" className="btn-pill btn-primary">
            Get Loom for free
          </Link>
        </div>
      </div>

      <div className={styles["marquee-section__rows"]}>
        <MarqueeRow items={ROW_1} direction="left" />
        <MarqueeRow items={ROW_2} direction="right" />
        <MarqueeRow items={ROW_3} direction="left" />
      </div>
    </section>
  );
};
