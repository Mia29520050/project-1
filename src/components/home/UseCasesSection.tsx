import React from "react";
import { Link } from "react-router-dom";
import { useInView } from "../../hooks/useInView";
import styles from "./UseCasesSection.module.scss";

const USE_CASES = [
  {
    title: "Sales",
    description: "Personalize your pitch with video outreach to close more deals.",
    mod: "use-cases__card--sales",
    to: "/use-case/sales",
    img: `${import.meta.env.BASE_URL}assets/home/uc-sales.png`,
  },
  {
    title: "Engineering",
    description: "Add visual context to your code to accelerate your sprints.",
    mod: "use-cases__card--eng",
    to: "/use-case/engineering",
    img: `${import.meta.env.BASE_URL}assets/home/uc-eng.jpg`,
  },
  {
    title: "Customer support",
    description: "Troubleshoot over video to reach resolutions faster.",
    mod: "use-cases__card--support",
    to: "/use-case/support",
    img: `${import.meta.env.BASE_URL}assets/home/uc-support.png`,
  },
  {
    title: "Design",
    description: "Share ideas and provide feedback over video to enhance designs.",
    mod: "use-cases__card--design",
    to: "/use-case/design",
    img: `${import.meta.env.BASE_URL}assets/home/uc-design.png`,
  },
];

export const UseCasesSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles["use-cases"]} reveal-up ${inView ? "reveal-up--visible" : ""}`}
    >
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
              <img
                src={uc.img}
                alt={uc.title}
                className={styles["use-cases__art"]}
              />
              <h3 className={styles["use-cases__card-title"]}>{uc.title}</h3>
              <p className={styles["use-cases__card-desc"]}>{uc.description}</p>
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
