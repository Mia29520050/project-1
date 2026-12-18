import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import styles from "./UseCasesSection.module.scss";

const USE_CASES = [
  {
    title: "Sales",
    description: "Personalize your pitch with video outreach to close more deals.",
    mod: "use-cases__card--sales",
    to: "/use-case/sales",
    badge: "+19% reply rate",
  },
  {
    title: "Engineering",
    description: "Add visual context to your code to accelerate your sprints.",
    mod: "use-cases__card--eng",
    to: "/use-case/engineering",
    badge: "PR walkthroughs",
  },
  {
    title: "Customer support",
    description: "Troubleshoot over video to reach resolutions faster.",
    mod: "use-cases__card--support",
    to: "/use-case/support",
    badge: "Faster CSAT",
  },
  {
    title: "Design",
    description: "Share ideas and provide feedback over video to enhance designs.",
    mod: "use-cases__card--design",
    to: "/use-case/design",
    badge: "Async critiques",
  },
];

export const UseCasesSection: React.FC = () => {
  return (
    <section className={styles["use-cases"]}>
      <div className="loom-container">
        <h2 className={`heading-xl ${styles["use-cases__heading"]}`}>
          Video messaging for all use cases
        </h2>

        <div className={styles["use-cases__grid"]}>
          {USE_CASES.map((uc) => (
            <Link
              key={uc.title}
              to={uc.to}
              className={`${styles["use-cases__card"]} ${styles[uc.mod]}`}
            >
              <div>
                <span className={styles["use-cases__badge"]}>{uc.badge}</span>
                <h3 className={`heading-md ${styles["use-cases__card-title"]}`}>
                  {uc.title}
                </h3>
                <p className={styles["use-cases__card-desc"]}>
                  {uc.description}
                </p>
              </div>

              <span className={styles["use-cases__card-cta"]}>
                <span>Explore {uc.title}</span>
                <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>

        <div className={styles["use-cases__footer"]}>
          <Link to="/use-case/sales" className="btn-pill btn-soft">
            See all use cases
          </Link>
        </div>
      </div>
    </section>
  );
};
