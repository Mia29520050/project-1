import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./TestimonialCarousel.module.scss";

interface Testimonial {
  company: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    company: "SevenSevenSix",
    quote:
      "Loom enables us to maximize our impact as a distributed company by helping us collaborate and share ideas more easily.",
    name: "Alexis Ohanian",
    role: "Founder, SevenSevenSix",
    initials: "AO",
    accent: "#1868DB",
  },
  {
    company: "HubSpot",
    quote:
      "Loom has been a game-changer for our remote culture. We can communicate complex ideas quickly without scheduling another meeting.",
    name: "Katie Burke",
    role: "Chief People Officer, HubSpot",
    initials: "KB",
    accent: "#FF5C35",
  },
  {
    company: "Pearson",
    quote:
      "With Loom, our global teams stay aligned across time zones. Watching a two-minute video is infinitely clearer than reading a wall of text.",
    name: "Erica Goodell",
    role: "VP of Learning Design, Pearson",
    initials: "EG",
    accent: "#007FA3",
  },
  {
    company: "Typeform",
    quote:
      "Async video lets our engineers and designers show their work in context, cutting review cycles in half.",
    name: "David Okuniev",
    role: "Co-founder, Typeform",
    initials: "DO",
    accent: "#262627",
  },
  {
    company: "HubSpot",
    quote:
      "Our marketing and product teams use Loom every single day to walk through campaign launches, analytics, and feedback.",
    name: "Kieran Flanagan",
    role: "SVP Marketing, HubSpot",
    initials: "KF",
    accent: "#FF5C35",
  },
  {
    company: "MetaLab",
    quote:
      "Clients love receiving personalized Loom walkthroughs of design milestones—it builds trust faster than any status email.",
    name: "Andrew Reynolds",
    role: "Head of Design, MetaLab",
    initials: "AR",
    accent: "#5243AA",
  },
];

export const TestimonialCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className={styles.testimonials}>
      <div className="loom-container">
        <div className={styles.testimonials__card}>
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className={`${styles.testimonials__arrow} ${styles["testimonials__arrow--prev"]}`}
          >
            <ArrowLeft size={19} />
          </button>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className={`${styles.testimonials__arrow} ${styles["testimonials__arrow--next"]}`}
          >
            <ArrowRight size={19} />
          </button>

          <div className={styles.testimonials__company}>{current.company}</div>

          <blockquote className={styles.testimonials__quote}>
            “{current.quote}”
          </blockquote>

          <div className={styles.testimonials__author}>
            <span
              className={styles.testimonials__avatar}
              style={{ backgroundColor: current.accent }}
            >
              {current.initials}
            </span>
            <div className={styles["testimonials__author-info"]}>
              <div className={styles["testimonials__author-name"]}>
                {current.name}
              </div>
              <div className={styles["testimonials__author-role"]}>
                {current.role}
              </div>
            </div>
          </div>

          <div className={styles.testimonials__dots}>
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Show testimonial from ${t.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`${styles.testimonials__dot} ${
                  idx === activeIndex ? styles["testimonials__dot--active"] : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
