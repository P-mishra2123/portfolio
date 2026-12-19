# Prajwal Mishra — SDET & Senior QA Automation Portfolio

Personal portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Highlights

- **Scroll-Driven Hero Stage:** Sticky full-viewport hero with a 64-frame WebP portrait sequence scrubbed smoothly by vertical scroll, blended into `#0C0C0C`.
- **Interactive 3D Role Capsule:** Cursor-scrubbing 3D capsule cycling through core SDET roles, frameworks, and specialties with an 8-segment indicator bar.
- **Dual-Row Scroll Marquee:** Opposing scroll-linked impact & engineering stack cards with bespoke animated SVG backdrops.
- **About Section:** Split-mask rise + shimmer heading, scroll-revealed bio (`AnimatedText`), quick stats, and scattered 3D personal icons that trade places on scroll.
- **Expertise & Career Timeline:** SDET terminal-decode heading (`ScrambleHeading`), hover-highlighted rows covering UI/Web, Mobile (Android & iOS), API/Performance, **FNZ Technology**, and **VVDN Technologies**, plus interactive **3D hover Tech Stack capsules**.
- **Projects Showcase:** Sticky-stacking cards with custom dark-mode 3D visuals covering **Workspace Automation (EWS / Extreme AutoIQ)**, **Companion Mobile QA**, and the open-source **API Automation Framework**.
- **Contact Modal:** Direct email/phone copy actions, LinkedIn & GitHub links, pre-filled `mailto:` inquiry form, `Esc` dismiss hint with animated Coffee + Heart SVG emblem, and gentle 2-minute reminder timer.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Project Structure

- `src/data/profile.ts` — Centralized profile info, contact links, skills, and education.
- `src/components/` — Modular sections, reusable motion helpers, and custom SVG/canvas components.
- `public/images/` — Portrait, 64-frame hero WebP sequence (`hero-frames/`), transparent 3D icons, and bespoke project renders.
