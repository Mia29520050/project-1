import React from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import styles from "./ChecklistSection.module.scss";

const FEATURE_CHECKLIST = [
  "Screen and camera recording",
  "Easy sharing and embedding",
  "Trim and stitch video clips",
  "Download and upload",
  "Transcriptions and closed captions",
  "Video privacy controls",
  "Custom background",
  "Video and viewer insights",
];

export const ChecklistSection: React.FC = () => {
  return (
    <section className={styles.checklist}>
      <div className={`loom-container ${styles.checklist__inner}`}>
        <h2 className={`heading-xl ${styles.checklist__heading}`}>
          Powerful features for easy, custom recordings
        </h2>

        <div className={styles.checklist__grid}>
          {FEATURE_CHECKLIST.map((feat) => (
            <div key={feat} className={styles.checklist__item}>
              <span className={styles.checklist__icon}>
                <Check size={16} strokeWidth={2.7} />
              </span>
              <span>{feat}</span>
            </div>
          ))}
        </div>

        <div className={styles.checklist__footer}>
          <Link to="/pricing" className={styles.checklist__link}>
            See all features
          </Link>
        </div>
      </div>
    </section>
  );
};
