import React from "react";
import { Sparkles } from "lucide-react";
import styles from "./AgentsSection.module.scss";

export const AgentsSection: React.FC = () => {
  return (
    <section className={styles.agents}>
      <div className={styles.agents__plate}>
        <div className={`loom-container ${styles.agents__grid}`}>
          <div className={styles["agents__visual-wrap"]}>
            <div className={styles.agents__card}>
              <div className={styles["agents__card-header"]}>
                <span className={styles["agents__card-label"]}>
                  <Sparkles size={15} />
                  Record for agent · MCP Ready
                </span>
                <span className={styles.agents__badge}>Prompt packaged</span>
              </div>
              <div className={styles.agents__code}>
                <div>url: https://app.acme.io/checkout</div>
                <div>clicks: [Button "Apply Promo", Input #coupon]</div>
                <div>
                  transcript: "When the coupon fails, show an inline error
                  banner..."
                </div>
              </div>
              <div className={styles.agents__tools}>
                {["Cursor", "Claude", "Rovo Dev", "Copilot"].map((tool) => (
                  <span key={tool} className={styles["agents__tool-chip"]}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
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
