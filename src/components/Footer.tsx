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
      <div className={`loom-container ${styles["footer__links-area"]}`}>
        <div className={styles.footer__grid}>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className={styles.footer__heading}>{col.heading}</h4>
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
      </div>

      <div className={styles["footer__bottom-bar"]}>
          <div className={`loom-container ${styles.footer__bottom}`}>
            <div className={styles["footer__socials-wrap"]}>
              <div className={styles.footer__socials}>
                {[
                  { label: "X", text: "𝕏", href: "https://twitter.com/loom" },
                  { label: "LinkedIn", text: "in", href: "https://www.linkedin.com/company/useloom" },
                  { label: "YouTube", text: "▶", href: "https://www.youtube.com/channel/UCnqj2rfVX8V0t377WcOjYoA" },
                  { label: "Instagram", text: "◎", href: "https://www.instagram.com/use_loom/" },
                  { label: "TikTok", text: "♪", href: "https://www.tiktok.com/@useloom" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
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
              <a href="https://www.atlassian.com/" target="_blank" rel="noopener noreferrer" aria-label="Atlassian">
                <svg width="130" height="22" viewBox="0 0 141 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.4 11.2c-.4-.5-1.1-.4-1.4.2L.1 21.2c-.3.6.1 1.3.8 1.3h6.8c.4 0 .8-.2 1-.6 1.4-2.9.6-7.4-2.3-10.7z" fill="#0052CC" />
                  <path d="M12.2 1.3c-2.6 4.1-2.8 9.2-.8 14l3.3 6.6c.2.4.6.6 1 .6h6.8c.7 0 1.1-.7.8-1.3L13.6 1.3c-.3-.6-1.1-.6-1.4 0z" fill="#2684FF" />
                  <text x="30" y="18" fill="#101214" fontFamily="sans-serif" fontSize="14" fontWeight="800" letterSpacing="0.06em">ATLASSIAN</text>
                </svg>
              </a>
              <span>© 2026, Loom, Inc. All Rights Reserved.</span>
            </div>
          </div>
        </div>
    </footer>
  );
};
