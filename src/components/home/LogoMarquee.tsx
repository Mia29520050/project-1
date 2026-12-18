import React from "react";
import { Link } from "react-router-dom";
import styles from "./LogoMarquee.module.scss";

interface LogoItem {
  name: string;
  src: string;
}

const ROW_1: LogoItem[] = [
  { name: "Braze", src: `${import.meta.env.BASE_URL}assets/logos/braze.svg` },
  { name: "Gtmhub", src: `${import.meta.env.BASE_URL}assets/logos/gtmhub.svg` },
  { name: "Greenhouse", src: `${import.meta.env.BASE_URL}assets/logos/greenhouse.svg` },
  { name: "Brex", src: `${import.meta.env.BASE_URL}assets/logos/brex.svg` },
  { name: "FabFitFun", src: `${import.meta.env.BASE_URL}assets/logos/fabfitfun.svg` },
  { name: "HubSpot", src: `${import.meta.env.BASE_URL}assets/logos/hubspot.svg` },
  { name: "Lacoste", src: `${import.meta.env.BASE_URL}assets/logos/lacoste.svg` },
  { name: "Postclick", src: `${import.meta.env.BASE_URL}assets/logos/postclick.svg` },
  { name: "LaunchDarkly", src: `${import.meta.env.BASE_URL}assets/logos/launchdarkly.png` },
  { name: "Remote", src: `${import.meta.env.BASE_URL}assets/logos/remote.svg` },
  { name: "MetaLab", src: `${import.meta.env.BASE_URL}assets/logos/metalab.svg` },
  { name: "Atlassian", src: `${import.meta.env.BASE_URL}assets/logos/atlassian.svg` },
  { name: "Juniper", src: `${import.meta.env.BASE_URL}assets/logos/juniper.svg` },
];

const ROW_2: LogoItem[] = [
  { name: "Ford", src: `${import.meta.env.BASE_URL}assets/logos/ford.svg` },
  { name: "Mercedes-Benz", src: `${import.meta.env.BASE_URL}assets/logos/mercedes.svg` },
  { name: "Tesla", src: `${import.meta.env.BASE_URL}assets/logos/tesla.svg` },
  { name: "Volvo", src: `${import.meta.env.BASE_URL}assets/logos/volvo.svg` },
  { name: "Goldman Sachs", src: `${import.meta.env.BASE_URL}assets/logos/goldman.svg` },
  { name: "Asana", src: `${import.meta.env.BASE_URL}assets/logos/asana.svg` },
];

const ROW_3: LogoItem[] = [
  { name: "Wayfair", src: `${import.meta.env.BASE_URL}assets/logos/wayfair.svg` },
  { name: "Walmart", src: `${import.meta.env.BASE_URL}assets/logos/walmart.svg` },
  { name: "Gap", src: `${import.meta.env.BASE_URL}assets/logos/gap.svg` },
  { name: "Nordstrom", src: `${import.meta.env.BASE_URL}assets/logos/nordstrom.svg` },
  { name: "Disney", src: `${import.meta.env.BASE_URL}assets/logos/disney.svg` },
  { name: "Ticketmaster", src: `${import.meta.env.BASE_URL}assets/logos/ticketmaster.svg` },
  { name: "A+E Networks", src: `${import.meta.env.BASE_URL}assets/logos/ae.svg` },
];

const MarqueeRow: React.FC<{ items: LogoItem[]; speed: "slow" | "medium" | "calm" }> = ({
  items,
  speed,
}) => {
  const repeated = [...items, ...items, ...items];
  const speedClass = styles[`marquee__track--${speed}`];

  return (
    <div className={styles.marquee}>
      <div className={`${styles.marquee__track} ${speedClass}`}>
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
        <MarqueeRow items={ROW_1} speed="slow" />
        <MarqueeRow items={ROW_2} speed="medium" />
        <MarqueeRow items={ROW_3} speed="calm" />
      </div>
    </section>
  );
};
