import React, { useState } from "react";
import { X } from "lucide-react";
import styles from "./AnnouncementBar.module.scss";

export const AnnouncementBar: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={styles.announcement}
    >
      <div className={styles.announcement__inner}>
        <span>
          Loom users reduced the need for 268M meetings this year. Learn about
          the milestones that made 2026 unforgettable.
        </span>
        <a
          href="https://www.atlassian.com/blog/loom/2026-in-review"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.announcement__link}
        >
          Read the year in review.
        </a>
      </div>

      <button
        type="button"
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        className={styles.announcement__close}
      >
        <X size={16} />
      </button>
    </div>
  );
};
