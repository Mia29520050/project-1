import React from "react";
import { ArrowRight } from "lucide-react";
import { useInView } from "../../hooks/useInView";
import styles from "./BlogSection.module.scss";

const BLOG_POSTS = [
  {
    title: "When to Choose Synchronous Vs. Asynchronous Communication",
    excerpt:
      "This guide explores the intricacies of sync vs. async communication, helps you decide which is the best for your workflow, and introduces how screen recording like Loom bridges the gap between these communication styles.",
    href: "https://www.atlassian.com/blog/loom/synchronous-vs-asynchronous",
  },
  {
    title: "Let Loom AI Do the Work: Say Goodbye to Manual Documentation",
    excerpt:
      "With new Loom AI workflows, you turn any Loom into a written doc to draft SOPs, file Jira tickets, and more.",
    href: "https://www.atlassian.com/blog/loom",
  },
];

export const BlogSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`${styles.blog} reveal-up ${inView ? "reveal-up--visible" : ""}`}
    >
      <div className={styles.blog__plate}>
        <div className="loom-container">
          <div className={styles.blog__header}>
            <div className={styles.blog__eyebrow}>FROM OUR BLOG</div>
            <h2 className={`heading-xl ${styles.blog__title}`}>
              How to use async video messaging to improve communication
            </h2>
          </div>

          <div className={styles.blog__grid}>
            {BLOG_POSTS.map((post) => (
              <a
                key={post.title}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.blog__card}
              >
                <div>
                  <h3 className={styles["blog__card-title"]}>{post.title}</h3>
                  <p className={styles.blog__excerpt}>{post.excerpt}</p>
                </div>
                <span className={styles.blog__read}>
                  <span>Read the article</span>
                  <ArrowRight size={16} />
                </span>
              </a>
            ))}
          </div>

          <div className={styles.blog__footer}>
            <a
              href="https://www.atlassian.com/blog/loom"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-dark"
            >
              Explore our blog
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
