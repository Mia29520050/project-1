import React from "react";
import { Link } from "react-router-dom";
import styles from "./LogoMarquee.module.scss";

interface LogoItem {
  name: string;
  src: string;
}

const ROW_1: LogoItem[] = [
  { name: "Braze", src: "/assets/logos/braze.svg" },
  { name: "Gtmhub", src: "/assets/logos/gtmhub.svg" },
  { name: "Greenhouse", src: "/assets/logos/greenhouse.svg" },
  { name: "Brex", src: "/assets/logos/brex.svg" },
  { name: "FabFitFun", src: "/assets/logos/fabfitfun.svg" },
  { name: "HubSpot", src: "/assets/logos/hubspot.svg" },
  { name: "Lacoste", src: "/assets/logos/lacoste.svg" },
  { name: "Postclick", src: "/assets/logos/postclick.svg" },
  { name: "LaunchDarkly", src: "/assets/logos/launchdarkly.png" },
  { name: "Remote", src: "/assets/logos/remote.svg" },
  { name: "MetaLab", src: "/assets/logos/metalab.svg" },
  { name: "Atlassian", src: "/assets/logos/atlassian.svg" },
  { name: "Juniper", src: "/assets/logos/juniper.svg" },
];

const ROW_2: LogoItem[] = [
  { name: "Ford", src: "/assets/logos/ford.svg" },
  { name: "Mercedes-Benz", src: "/assets/logos/mercedes.svg" },
  { name: "Tesla", src: "/assets/logos/tesla.svg" },
  { name: "Volvo", src: "/assets/logos/volvo.svg" },
  { name: "Goldman Sachs", src: "/assets/logos/goldman.svg" },
  { name: "Asana", src: "/assets/logos/asana.svg" },
];

const ROW_3: LogoItem[] = [
  { name: "Wayfair", src: "/assets/logos/wayfair.svg" },
  { name: "Walmart", src: "/assets/logos/walmart.svg" },
  { name: "Gap", src: "/assets/logos/gap.svg" },
  { name: "Nordstrom", src: "/assets/logos/nordstrom.svg" },
  { name: "Disney", src: "/assets/logos/disney.svg" },
  { name: "Ticketmaster", src: "/assets/logos/ticketmaster.svg" },
  { name: "A+E Networks", src: "/assets/logos/ae.svg" },
];

const MarqueeRow: React.FC<{ items: LogoItem[]; direction: "left" | "right" }> = ({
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
        {repeated.map((logo, idx) => (
          <div key={`${logo.name}-${idx}`} className={styles.marquee__item}>
            <img
              src={logo.src}
              alt={logo.name}
              className={styles.marquee__logo}
            />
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
