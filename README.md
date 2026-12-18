# Loom Clone — UI/UX & Functional Replica

A faithful React + TypeScript + Vite + SCSS Modules replica of [loom.com](https://www.loom.com/), structured with BEM class naming, Design Tokens (`src/styles/_variables.scss`), and responsive mixins (`src/styles/_mixins.scss`) for phone, tablet, and desktop.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Architecture & Component Ownership

Each section is an independent component with its own `*.module.scss` file following BEM (`block__element--modifier`):

| Area / Route | Component(s) | Branch |
| :--- | :--- | :--- |
| Design Tokens & Mixins | `src/styles/_variables.scss`, `_mixins.scss`, `global.scss` | `main` |
| Header, Announcement & Footer | `AnnouncementBar`, `Navbar`, `Footer`, `LoomLogo` | `feat/layout-nav-footer` |
| Hero & Loom Video Player | `HeroSection`, `LoomPlayer` | `feat/hero-player` |
| Marquee, Agents & Recording | `LogoMarquee`, `AgentsSection`, `RecordingMockup` | `feat/agents-recording` |
| Features, Security & Use Cases | `FeaturesTrioSection`, `SecurityBannerSection`, `UseCasesSection` | `feat/features-usecases` |
| Checklist, Blog, Enterprise & Carousel | `ChecklistSection`, `BlogSection`, `EnterpriseShowcaseSection`, `TestimonialCarousel`, `BottomCtaSection` | `feat/enterprise-testimonials` |
| Subpages (`/pricing`, `/ai`, `/enterprise`, `/screen-recorder`, `/use-case/sales`, `/customers`, `/webcam-mic-test`, `/download`, `/login`, `/signup`) | `src/pages/*` | `feat/subpages` |
