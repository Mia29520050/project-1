import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./TestimonialCarousel.module.scss";

interface Testimonial {
  company: string;
  logo: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    company: "SevenSevenSix",
    logo: "/assets/logos/sevensevensix.svg",
    quote:
      "Loom enables us to maximize our impact as a distributed company by helping us collaborate and share ideas more easily.",
    name: "Alexis Ohanian",
    role: "Founder, SevenSevenSix",
    avatar: "/assets/avatars/alexis.jpg",
  },
  {
    company: "HubSpot",
    logo: "/assets/logos/hubspot.svg",
    quote:
      "Loom has been a game-changer for our remote culture. We can communicate complex ideas quickly without scheduling another meeting.",
    name: "Katie Burke",
    role: "Chief People Officer, HubSpot",
    avatar: "/assets/avatars/katie.webp",
  },
  {
    company: "Pearson",
    logo: "/assets/logos/pearson.svg",
    quote:
      "With Loom, our global teams stay aligned across time zones. Watching a two-minute video is infinitely clearer than reading a wall of text.",
    name: "Erica Goodell",
    role: "Customer Success, Pearson",
    avatar: "/assets/avatars/erica.jpg",
  },
  {
    company: "Typeform",
    logo: "/assets/logos/typeform.svg",
    quote:
      "Async video lets our engineers and designers show their work in context, cutting review cycles in half.",
    name: "David Okuinev",
    role: "Co-CEO, Typeform",
    avatar: "/assets/avatars/david.jpg",
  },
  {
    company: "HubSpot",
    logo: "/assets/logos/hubspot.svg",
    quote:
      "Our marketing and product teams use Loom every single day to walk through campaign launches, analytics, and feedback.",
    name: "Kieran Flanagan",
    role: "VP of Marketing, HubSpot",
    avatar: "/assets/avatars/kieran.jpg",
  },
  {
    company: "MetaLab",
    logo: "/assets/logos/metalab.svg",
    quote:
      "Clients love receiving personalized Loom walkthroughs of design milestones—it builds trust faster than any status email.",
    name: "Andrew Reynolds",
    role: "Design Lead, MetaLab",
    avatar: "/assets/avatars/andrew.webp",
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
            <ArrowLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className={`${styles.testimonials__arrow} ${styles["testimonials__arrow--next"]}`}
          >
            <ArrowRight size={20} />
          </button>

          <img
            src={current.logo}
            alt={current.company}
            className={styles["testimonials__company-logo"]}
          />

          <blockquote className={styles.testimonials__quote}>
            “{current.quote}”
          </blockquote>

          <div className={styles.testimonials__author}>
            <img
              src={current.avatar}
              alt={current.name}
              className={styles.testimonials__avatar}
            />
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
