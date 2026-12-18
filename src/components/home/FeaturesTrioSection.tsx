import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Scissors, Share2, MessageSquareHeart } from "lucide-react";
import styles from "./FeaturesTrioSection.module.scss";

export const FeaturesTrioSection: React.FC = () => {
  const [selectedReaction, setSelectedReaction] = useState<string>("🙌");

  return (
    <section className={styles.features}>
      <div className="loom-container">
        <h2 className={`heading-xl ${styles.features__heading}`}>
          So much more than a screen recorder
        </h2>

        <div className={styles.features__stack}>
          {/* 1. Edit */}
          <div className={styles.features__row}>
            <div>
              <span className={styles["features__icon-box"]}>
                <Scissors size={20} />
              </span>
              <h3 className="heading-lg">Edit your videos like a pro</h3>
              <p className={styles.features__copy}>
                Trim awkward pauses, stitch clips together, and remove filler
                words automatically with AI—no video editing experience
                required.
              </p>
              <Link to="/ai" className={styles.features__link}>
                <span>Record now</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles["features__editor-box"]}>
              <div className={styles["features__editor-card"]}>
                <div className={styles["features__editor-top"]}>
                  <span>AI Timeline Editor</span>
                  <span className={styles["features__editor-highlight"]}>
                    14 filler words removed
                  </span>
                </div>
                <div className={styles.features__timeline} />
                <div className={styles.features__chips}>
                  <span className={styles.features__chip}>✂ Trim</span>
                  <span className={styles.features__chip}>✨ Remove silences</span>
                  <span className={styles.features__chip}>+ Stitch clip</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Share */}
          <div
            className={`${styles.features__row} ${styles["features__row--reverse-mobile"]}`}
          >
            <div className={styles.features__media}>
              <img
                src="https://cdn.loom.com/assets/marketing/home/screen.jpg"
                alt="Share or embed video anywhere"
                className={styles.features__photo}
              />
              <div className={styles["features__embed-pill"]}>
                <img
                  src="https://cdn.loom.com/assets/marketing/home/bubbs/ayana-sm.jpg"
                  alt="Ayana"
                  className={styles["features__mini-avatar"]}
                />
                <span>Embedded in Slack · Jira · Notion</span>
              </div>
            </div>

            <div>
              <span className={styles["features__icon-box"]}>
                <Share2 size={20} />
              </span>
              <h3 className="heading-lg">
                Share or embed video anywhere you work
              </h3>
              <p className={styles.features__copy}>
                From Google Workspace to Slack, Loom videos seamlessly integrate
                with hundreds of tools you use every day.
              </p>
              <Link to="/screen-recorder" className={styles.features__link}>
                <span>Start sharing</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* 3. Engage */}
          <div className={styles.features__row}>
            <div>
              <span className={styles["features__icon-box"]}>
                <MessageSquareHeart size={20} />
              </span>
              <h3 className="heading-lg">Engage and connect with video</h3>
              <p className={styles.features__copy}>
                Collaborate with timestamped comments, emoji reactions, and
                accurate transcripts and captions in 50+ languages.
              </p>
              <Link to="/customers" className={styles.features__link}>
                <span>Connect over video</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className={styles.features__media}>
              <img
                src="https://cdn.loom.com/assets/marketing/home/visual-studio-code.jpg"
                alt="Code walkthrough with Loom"
                className={styles.features__photo}
              />
              <div className={styles["features__engage-overlay"]}>
                <img
                  src="https://cdn.loom.com/assets/marketing/home/bubbs/jai-sm.jpg"
                  alt="Jai presenter"
                  className={styles.features__presenter}
                />
                <div className={styles.features__reactions}>
                  {["😂", "😍", "😮", "🙌", "👍"].map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedReaction(emoji)}
                      className={`${styles["features__reaction-btn"]} ${
                        selectedReaction === emoji
                          ? styles["features__reaction-btn--active"]
                          : ""
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
