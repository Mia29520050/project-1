import React from "react";
import { useInView } from "../../hooks/useInView";
import styles from "./AgentsSection.module.scss";

export const AgentsSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles.agents} reveal-up ${inView ? "reveal-up--visible" : ""}`}
    >
      <div className={styles.agents__plate}>
        <div className={`loom-container ${styles.agents__grid}`}>
          <div>
            <img
              src={`${import.meta.env.BASE_URL}assets/home/agents-visual.png`}
              alt="Record for agent and MCP tools in Loom"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-int, 41.7px)",
              }}
            />
          </div>

          <div>
            <div style={{ fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>
              New!
            </div>
            <h2 className={`heading-lg ${styles.agents__title}`}>
              Show it in Loom, ship with any agent
            </h2>
            <p className={styles.agents__body}>
              Show, draw, and talk through any task. <strong>Record for agent</strong> captures
              your screen, clicks, and URLs and packages them up into a rich
              prompt, ready for any agent to run. Plus, <strong>new MCP tools</strong> bring the
              prompt — and the full context of your Loom library — into your
              favorite AI tools.
            </p>
            <a
              href="https://www.atlassian.com/software/loom/agents"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-dark"
            >
              Explore now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
