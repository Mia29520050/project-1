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
    logo: `${import.meta.env.BASE_URL}assets/logos/sevensevensix.svg`,
    quote:
      "“‘Loom has been the light of my life since you showed me it.’ – I never tire of hearing this from folks. Not even an investor... yet.”",
    name: "Alexis Ohanian",
    role: "Founder, SevenSevenSix",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/alexis.jpg`,
  },
  {
    company: "HubSpot",
    logo: `${import.meta.env.BASE_URL}assets/logos/hubspot.svg`,
    quote:
      "“Loom has been a game-changer for our remote culture. We can communicate complex ideas quickly without scheduling another meeting.”",
    name: "Katie Burke",
    role: "Chief People Officer, HubSpot",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/katie.webp`,
  },
  {
    company: "Pearson",
    logo: `${import.meta.env.BASE_URL}assets/logos/pearson.svg`,
    quote:
      "“With Loom, our global teams stay aligned across time zones. Watching a two-minute video is infinitely clearer than reading a wall of text.”",
    name: "Erica Goodell",
    role: "Customer Success, Pearson",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/erica.jpg`,
  },
  {
    company: "Typeform",
    logo: `${import.meta.env.BASE_URL}assets/logos/typeform.svg`,
    quote:
      "“Async video lets our engineers and designers show their work in context, cutting review cycles in half.”",
    name: "David Okuinev",
    role: "Co-CEO, Typeform",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/david.jpg`,
  },
  {
    company: "HubSpot",
    logo: `${import.meta.env.BASE_URL}assets/logos/hubspot.svg`,
    quote:
      "“Our marketing and product teams use Loom every single day to walk through campaign launches, analytics, and feedback.”",
    name: "Kieran Flanagan",
    role: "VP of Marketing, HubSpot",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/kieran.jpg`,
  },
  {
    company: "MetaLab",
    logo: `${import.meta.env.BASE_URL}assets/logos/metalab.svg`,
    quote:
      "“Clients love receiving personalized Loom walkthroughs of design milestones—it builds trust faster than any status email.”",
    name: "Andrew Reynolds",
    role: "Design Lead, MetaLab",
    avatar: `${import.meta.env.BASE_URL}assets/avatars/andrew.webp`,
  },
];

export const TestimonialCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);

  const prevItem =
    TESTIMONIALS[(activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length];
  const current = TESTIMONIALS[activeIndex];
  const nextItem = TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length];

  return (
    <section className={styles.testimonials}>
      <div
        className={`${styles.testimonials__curtain} ${styles["testimonials__curtain--left"]}`}
      />
      <div
        className={`${styles.testimonials__curtain} ${styles["testimonials__curtain--right"]}`}
      />

      <div className={styles.testimonials__viewport}>

        {/* Left peeking card */}
        <div className={styles.testimonials__peek} aria-hidden="true">
          <blockquote className={styles.testimonials__quote}>
            {prevItem.quote}
          </blockquote>
        </div>

        {/* Active centered card */}
        <figure
          key={current.name}
          className={`${styles.testimonials__card} hero-enter`}
          style={{ margin: 0, animationDuration: "320ms" }}
        >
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

          <img
            src={current.logo}
            alt={current.company}
            className={styles["testimonials__company-logo"]}
          />

          <blockquote className={styles.testimonials__quote}>
            {current.quote}
          </blockquote>

          <figcaption className={styles.testimonials__author}>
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
          </figcaption>
        </figure>

        {/* Right peeking card */}
        <div className={styles.testimonials__peek} aria-hidden="true">
          <blockquote className={styles.testimonials__quote}>
            {nextItem.quote}
          </blockquote>
        </div>
      </div>
    </section>
  );
};
