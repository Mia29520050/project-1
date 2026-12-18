import React from "react";
import styles from "./AgentsSection.module.scss";

export const AgentsSection: React.FC = () => {
  return (
    <section className={styles.agents}>
      <div className={styles.agents__plate}>
        <div className={`loom-container ${styles.agents__grid}`}>
          <div>
            <img
              src="/assets/home/agents-visual.png"
              alt="Record for agent and MCP tools in Loom"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "var(--radius-int, 41.7px)",
              }}
            />
          </div>

          <div>
            <span className={styles.agents__eyebrow}>New!</span>
            <h2 className={`heading-xl ${styles.agents__title}`}>
              Show it in Loom, ship with any agent
            </h2>
            <p className={styles.agents__body}>
              Show, draw, and talk through any task. Record for agent captures
              your screen, clicks, and URLs and packages them up into a rich
              prompt, ready for any agent to run. Plus, new MCP tools bring the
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
