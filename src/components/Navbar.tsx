import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X,
  Video,
  Camera,
  Sparkles,
  Shield,
  Code2,
  FileVideo,
  TrendingUp,
  Terminal,
  Palette,
  Megaphone,
  Layers,
  Headphones,
  Presentation,
  Download,
  BookOpen,
  HelpCircle,
  Radio,
  Award,
  Users,
} from "lucide-react";
import { LoomLogo } from "./LoomLogo";
import styles from "./Navbar.module.scss";

interface DropdownItem {
  label: string;
  to: string;
  description: string;
  icon: React.ReactNode;
  external?: boolean;
}

const APPS_ITEMS: DropdownItem[] = [
  {
    label: "Screen Recorder",
    to: "/screen-recorder",
    description: "Record your screen and camera in one click",
    icon: <Video size={18} />,
  },
  {
    label: "Screenshot",
    to: "/screen-recorder#screenshot",
    description: "Capture and annotate screenshots instantly",
    icon: <Camera size={18} />,
  },
  {
    label: "Loom AI",
    to: "/ai",
    description: "Auto titles, summaries, chapters, and tasks",
    icon: <Sparkles size={18} />,
  },
  {
    label: "Security",
    to: "/enterprise#security",
    description: "Enterprise-grade data privacy & SOC 2",
    icon: <Shield size={18} />,
  },
  {
    label: "loomSDK",
    to: "/enterprise#sdk",
    description: "Embed Loom recording into your own product",
    icon: <Code2 size={18} />,
  },
  {
    label: "Video Library",
    to: "/customers",
    description: "Organize and share team video knowledge",
    icon: <FileVideo size={18} />,
  },
];

const SOLUTIONS_ITEMS: DropdownItem[] = [
  {
    label: "Sales",
    to: "/use-case/sales",
    description: "Personalize outreach and close deals faster",
    icon: <TrendingUp size={18} />,
  },
  {
    label: "Engineering",
    to: "/use-case/engineering",
    description: "Add visual context to code reviews and bugs",
    icon: <Terminal size={18} />,
  },
  {
    label: "Design",
    to: "/use-case/design",
    description: "Share prototypes and gather async feedback",
    icon: <Palette size={18} />,
  },
  {
    label: "Marketing",
    to: "/use-case/marketing",
    description: "Align campaigns and launch updates faster",
    icon: <Megaphone size={18} />,
  },
  {
    label: "Product Management",
    to: "/use-case/product",
    description: "Walk through specs, roadmaps, and demos",
    icon: <Layers size={18} />,
  },
  {
    label: "Support",
    to: "/use-case/support",
    description: "Resolve customer issues clearly over video",
    icon: <Headphones size={18} />,
  },
  {
    label: "Presentation",
    to: "/use-case/presentation",
    description: "Deliver async decks anyone can watch anytime",
    icon: <Presentation size={18} />,
  },
];

const RESOURCES_ITEMS: DropdownItem[] = [
  {
    label: "Download",
    to: "/download",
    description: "Desktop app, Chrome extension, and mobile",
    icon: <Download size={18} />,
  },
  {
    label: "The Replay | Loom’s Blog",
    to: "https://www.atlassian.com/blog/loom",
    description: "Stories on async work, AI, and productivity",
    icon: <BookOpen size={18} />,
    external: true,
  },
  {
    label: "Help Center",
    to: "/webcam-mic-test",
    description: "Guides, troubleshooting, and mic/cam test",
    icon: <HelpCircle size={18} />,
  },
  {
    label: "Webinars",
    to: "/customers",
    description: "Live sessions and product walkthroughs",
    icon: <Radio size={18} />,
  },
  {
    label: "Customer Stories",
    to: "/customers",
    description: "How 200,000+ companies ship with Loom",
    icon: <Award size={18} />,
  },
  {
    label: "Community",
    to: "/customers",
    description: "Connect with Loom champions worldwide",
    icon: <Users size={18} />,
  },
];

export const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderDropdown = (key: string, label: string, items: DropdownItem[]) => {
    const isOpen = openMenu === key;
    return (
      <div
        className={styles["navbar__item-wrap"]}
        onMouseEnter={() => setOpenMenu(key)}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setOpenMenu(isOpen ? null : key)}
          className={`${styles.navbar__trigger} ${
            isOpen ? styles["navbar__trigger--open"] : ""
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            size={15}
            className={`${styles.navbar__chevron} ${
              isOpen ? styles["navbar__chevron--open"] : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className={styles.navbar__dropdown}>
            {items.map((item) => {
              const inner = (
                <>
                  <span className={styles["navbar__dropdown-icon"]}>
                    {item.icon}
                  </span>
                  <span>
                    <span className={styles["navbar__dropdown-title"]}>
                      {item.label}
                    </span>
                    <span className={styles["navbar__dropdown-desc"]}>
                      {item.description}
                    </span>
                  </span>
                </>
              );

              return item.external ? (
                <a
                  key={item.label}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles["navbar__dropdown-item"]}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className={styles["navbar__dropdown-item"]}
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      className={`${styles.navbar} ${scrolled ? styles["navbar--scrolled"] : ""}`}
    >
      <nav aria-label="primary" className={styles.navbar__inner}>
        <Link to="/" aria-label="Loom Home">
          <LoomLogo />
        </Link>

        <div className={styles.navbar__menu}>
          {renderDropdown("apps", "Apps", APPS_ITEMS)}
          {renderDropdown("solutions", "Solutions", SOLUTIONS_ITEMS)}
          {renderDropdown("resources", "Resources", RESOURCES_ITEMS)}
          <Link to="/enterprise" className={styles.navbar__link}>
            Enterprise
          </Link>
          <Link to="/pricing" className={styles.navbar__link}>
            Pricing
          </Link>
        </div>

        <div className={styles.navbar__actions}>
          <Link to="/login" className={styles.navbar__signin}>
            Sign In
          </Link>
          <Link to="/signup" className="btn-pill btn-pill-sm btn-primary">
            Get Loom for free
          </Link>
          <Link to="/enterprise#contact" className="btn-pill btn-pill-sm btn-soft">
            Contact Sales
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={styles["navbar__mobile-toggle"]}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className={styles.navbar__drawer}>
          <Link to="/screen-recorder" className={styles["navbar__drawer-link"]}>
            Screen Recorder
          </Link>
          <Link to="/ai" className={styles["navbar__drawer-link"]}>
            Loom AI
          </Link>
          <Link to="/use-case/sales" className={styles["navbar__drawer-link"]}>
            Solutions — Sales
          </Link>
          <Link to="/customers" className={styles["navbar__drawer-link"]}>
            Customer Stories
          </Link>
          <Link to="/enterprise" className={styles["navbar__drawer-link"]}>
            Enterprise
          </Link>
          <Link to="/pricing" className={styles["navbar__drawer-link"]}>
            Pricing
          </Link>
          <Link to="/webcam-mic-test" className={styles["navbar__drawer-link"]}>
            Webcam &amp; Mic Test
          </Link>
          <div className={styles["navbar__drawer-actions"]}>
            <Link to="/signup" className="btn-pill btn-primary">
              Get Loom for free
            </Link>
            <Link to="/login" className="btn-pill btn-outline">
              Sign In
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
