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
                <a href="https://twitter.com/loom" target="_blank" rel="noopener noreferrer" aria-label="X" className={styles["footer__social-btn"]}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.15 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.27 4.27 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/useloom" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles["footer__social-btn"]}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.36 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>
                </a>
                <a href="https://www.youtube.com/channel/UCnqj2rfVX8V0t377WcOjYoA" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={styles["footer__social-btn"]}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3-5.2 3z"/></svg>
                </a>
                <a href="https://www.instagram.com/use_loom/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles["footer__social-btn"]}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://www.tiktok.com/@useloom" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={styles["footer__social-btn"]}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z"/></svg>
                </a>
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
