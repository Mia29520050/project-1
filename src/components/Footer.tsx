import React from "react";
import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";

interface FooterColumn {
  heading: string;
  links: { label: string; to: string; external?: boolean }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "APP",
    links: [
      { label: "Pricing", to: "/pricing" },
      { label: "loomSDK", to: "/enterprise#sdk" },
      { label: "Screen Recorder", to: "/screen-recorder" },
      { label: "Screenshot", to: "/screen-recorder#screenshot" },
      { label: "Chrome Screen Recorder", to: "/download" },
      { label: "Mac Screen Recorder", to: "/download" },
      { label: "Windows Screen Recorder", to: "/download" },
      { label: "iPhone Screen Recorder", to: "/download" },
      { label: "Android Screen Recorder", to: "/download" },
    ],
  },
  {
    heading: "SOLUTIONS",
    links: [
      { label: "Sales", to: "/use-case/sales" },
      { label: "Engineering", to: "/use-case/engineering" },
      { label: "Design", to: "/use-case/design" },
      { label: "Marketing", to: "/use-case/marketing" },
      { label: "Product Management", to: "/use-case/product" },
      { label: "Support", to: "/use-case/support" },
      { label: "Presentation", to: "/use-case/presentation" },
      { label: "Team Alignment", to: "/use-case" },
      { label: "Education", to: "/use-case" },
      { label: "Webcam Recorder", to: "/webcam-recorder" },
    ],
  },
  {
    heading: "FOR BUSINESS",
    links: [
      { label: "Loom AI", to: "/ai" },
      { label: "Enterprise", to: "/enterprise" },
      { label: "Loom HQ", to: "/enterprise" },
      { label: "Customer Stories", to: "/customers" },
      { label: "Security", to: "/enterprise#security" },
      { label: "Video Hosting", to: "/screen-recorder" },
      { label: "Video Library", to: "/customers" },
    ],
  },
  {
    heading: "DOWNLOADS",
    links: [
      { label: "Desktop App", to: "/download" },
      { label: "Chrome Extension", to: "/download" },
      { label: "Mobile Apps", to: "/download" },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      {
        label: "The Replay | Loom’s Blog",
        to: "https://www.atlassian.com/blog/loom",
        external: true,
      },
      { label: "Help Center", to: "/webcam-mic-test" },
      { label: "Community", to: "/customers" },
      { label: "eBooks", to: "/customers" },
      { label: "Status", to: "/enterprise" },
      { label: "What's New", to: "/ai" },
      { label: "Webcam Mic Test", to: "/webcam-mic-test" },
      { label: "Webcam Recorder", to: "/webcam-recorder" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About Us", to: "/enterprise" },
      { label: "Diversity, Equity & Inclusion", to: "/enterprise" },
      { label: "Careers", to: "/enterprise" },
      { label: "Newsroom", to: "/customers" },
      { label: "Media Kit", to: "/customers" },
      { label: "vs Vidyard", to: "/use-case/sales" },
      { label: "vs Zoom Clips", to: "/pricing" },
      { label: "vs Microsoft Clipchamp", to: "/pricing" },
      { label: "Sitemap", to: "/" },
      { label: "Privacy Policy", to: "/enterprise#security" },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className="loom-container">
        <div className={styles.footer__grid}>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className={styles.footer__heading}>{col.heading}</h3>
              <ul className={styles.footer__list}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.footer__link}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.to} className={styles.footer__link}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.footer__bottom}>
          <div className={styles["footer__socials-wrap"]}>
            <div className={styles.footer__socials}>
              {[
                { label: "X", text: "𝕏" },
                { label: "LinkedIn", text: "in" },
                { label: "YouTube", text: "▶" },
                { label: "Instagram", text: "◎" },
                { label: "TikTok", text: "♪" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#social"
                  aria-label={social.label}
                  onClick={(e) => e.preventDefault()}
                  className={styles["footer__social-btn"]}
                >
                  {social.text}
                </a>
              ))}
            </div>
            <Link to="/enterprise#security" className={styles.footer__legal}>
              Loom Terms &amp; Policies
            </Link>
          </div>

          <div className={styles.footer__copy}>
            <span className={styles.footer__atlassian}>ATLASSIAN</span>
            <span>© 2026, Loom, Inc. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
