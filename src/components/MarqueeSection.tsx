import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Bot,
  Boxes,
  Code2,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow,
} from 'lucide-react';
import { MarqueeBackdrop, type BackdropVariant } from './MarqueeBackdrop';

interface MarqueeCard {
  label: string;
  headline: string;
  sub: string;
  accent: string;
  strokeColor: string;
  glowColor: string;
  variant: BackdropVariant;
  icon: React.FC<{ className?: string }>;
}

// Row 1: Verified Impact & Career Outcomes (moves RIGHT on scroll)
const ROW_1_CARDS: MarqueeCard[] = [
  {
    label: 'Current Role · FNZ',
    headline: 'Wealth Tech',
    sub: 'Software Test Analyst — FX Payments, Transfers & Client Onboarding',
    accent: 'rgba(187, 204, 215, 0.16)',
    strokeColor: '#BBCCD7',
    glowColor: '#BE4C00',
    variant: 'wealth',
    icon: ShieldCheck,
  },
  {
    label: 'Virtuoso → Conductor',
    headline: '~25% Share',
    sub: 'Team migration share using Playwright, JS & hands-on debugging',
    accent: 'rgba(118, 33, 176, 0.26)',
    strokeColor: '#BBCCD7',
    glowColor: '#7621B0',
    variant: 'migration',
    icon: Workflow,
  },
  {
    label: 'Web Automation · VVDN',
    headline: '80%+',
    sub: 'Regression & UI cases automated with Python, Selenium & Robot',
    accent: 'rgba(182, 0, 168, 0.22)',
    strokeColor: '#D7E2EA',
    glowColor: '#B600A8',
    variant: 'browser',
    icon: Code2,
  },
  {
    label: 'Backend API Validation',
    headline: '100%',
    sub: 'Critical REST API integrations checked via Postman & Requests',
    accent: 'rgba(182, 0, 168, 0.18)',
    strokeColor: '#BBCCD7',
    glowColor: '#B600A8',
    variant: 'api',
    icon: Database,
  },
  {
    label: 'Manual Effort Saved',
    headline: '-50%',
    sub: 'Cut manual regression effort via reusable POM & keyword layers',
    accent: 'rgba(118, 33, 176, 0.22)',
    strokeColor: '#D7E2EA',
    glowColor: '#7621B0',
    variant: 'effort',
    icon: Gauge,
  },
  {
    label: 'Companion App V9',
    headline: '6 Crashes',
    sub: 'Across 2.5K+ downloads — recognized by senior stakeholders',
    accent: 'rgba(100, 105, 115, 0.28)',
    strokeColor: '#D7E2EA',
    glowColor: '#B600A8',
    variant: 'mobile',
    icon: Smartphone,
  },
  {
    label: '23r5 Release Quality',
    headline: '+39% RDI',
    sub: 'Open defect metric gain & +29% release quality improvement',
    accent: 'rgba(190, 76, 0, 0.2)',
    strokeColor: '#D7E2EA',
    glowColor: '#BE4C00',
    variant: 'chart',
    icon: Activity,
  },
];

// Row 2: Core Engineering Stack & Workflows (moves LEFT on scroll)
const ROW_2_CARDS: MarqueeCard[] = [
  {
    label: 'AI-Assisted Automation',
    headline: 'Claude Code',
    sub: 'Script updates paired with runtime debugging & functional reviews',
    accent: 'rgba(190, 76, 0, 0.22)',
    strokeColor: '#D7E2EA',
    glowColor: '#BE4C00',
    variant: 'ai',
    icon: Bot,
  },
  {
    label: 'Android & iOS Hybrid',
    headline: 'Appium + Flutter',
    sub: 'Native & Flutter automation with Appium Inspector & Robot',
    accent: 'rgba(187, 204, 215, 0.14)',
    strokeColor: '#BBCCD7',
    glowColor: '#7621B0',
    variant: 'hybrid',
    icon: Boxes,
  },
  {
    label: 'EWS & Extreme AutoIQ',
    headline: 'Shadow DOM',
    sub: 'Automated XIQ, ZTNA, NVO & SD-WAN with custom XPath locators',
    accent: 'rgba(100, 105, 115, 0.28)',
    strokeColor: '#D7E2EA',
    glowColor: '#B600A8',
    variant: 'shadowdom',
    icon: Globe,
  },
  {
    label: 'Jenkins CI/CD Runs',
    headline: '-35% Time',
    sub: 'Faster release validation via scheduled GitHub & Jenkins suites',
    accent: 'rgba(118, 33, 176, 0.24)',
    strokeColor: '#BBCCD7',
    glowColor: '#7621B0',
    variant: 'cicd',
    icon: GitBranch,
  },
  {
    label: 'Multi-Platform QA',
    headline: '95%+',
    sub: 'Web, mobile & embedded coverage · 98% bug-free releases',
    accent: 'rgba(182, 0, 168, 0.2)',
    strokeColor: '#D7E2EA',
    glowColor: '#B600A8',
    variant: 'coverage',
    icon: Layers,
  },
  {
    label: 'Load & Cross-Browser',
    headline: 'JMeter & Grid',
    sub: 'Selenium Grid browser runs & load tests before every release',
    accent: 'rgba(190, 76, 0, 0.18)',
    strokeColor: '#BBCCD7',
    glowColor: '#BE4C00',
    variant: 'perf',
    icon: Cpu,
  },
  {
    label: 'Agile QA & Open Source',
    headline: '300+ Cases',
    sub: 'Authored in Jira / QTest + public Python API repo on GitHub',
    accent: 'rgba(118, 33, 176, 0.2)',
    strokeColor: '#D7E2EA',
    glowColor: '#7621B0',
    variant: 'terminal',
    icon: Terminal,
  },
];

const TRIPLED_ROW_1 = [...ROW_1_CARDS, ...ROW_1_CARDS, ...ROW_1_CARDS];
const TRIPLED_ROW_2 = [...ROW_2_CARDS, ...ROW_2_CARDS, ...ROW_2_CARDS];

const Tile: React.FC<{ card: MarqueeCard }> = ({ card }) => {
  const Icon = card.icon;
  return (
    <div
      className="group relative w-[290px] sm:w-[360px] md:w-[420px] h-[210px] sm:h-[245px] md:h-[270px] flex-shrink-0 rounded-2xl border border-[#D7E2EA]/15 bg-[#121215] p-5 sm:p-6 md:p-7 flex flex-col justify-between overflow-hidden select-none transition-colors duration-300 hover:border-[#D7E2EA]/35"
      style={{
        backgroundImage: `radial-gradient(circle at 88% 18%, ${card.accent}, transparent 60%)`,
      }}
    >
      {/* Bespoke animated SVG graphic matched to this card's exact data */}
      <MarqueeBackdrop
        variant={card.variant}
        strokeColor={card.strokeColor}
        glowColor={card.glowColor}
      />

      {/* Readability scrim over lower text zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(18,18,21,0.05) 0%, rgba(18,18,21,0.28) 48%, rgba(18,18,21,0.88) 100%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#D7E2EA]/75">
          {card.label}
        </span>
        <span className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-[#D7E2EA]/20 bg-[#0C0C0C]/60 backdrop-blur-sm text-[#D7E2EA] transition-transform duration-300 group-hover:scale-110">
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </span>
      </div>

      <div className="relative z-10">
        <div className="hero-heading font-black uppercase tracking-tight leading-none text-3xl sm:text-4xl md:text-5xl mb-2 sm:mb-3">
          {card.headline}
        </div>
        <p className="text-xs sm:text-sm font-light leading-relaxed text-[#D7E2EA]/80 max-w-[330px]">
          {card.sub}
        </p>
      </div>
    </div>
  );
};

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const nextOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Impact & Career Outcomes (moves RIGHT on scroll) */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
            marginLeft: '-1500px',
          }}
        >
          {TRIPLED_ROW_1.map((card, idx) => (
            <Tile key={`r1-${idx}`} card={card} />
          ))}
        </div>

        {/* Row 2: Core Stack & Engineering Workflows (moves LEFT on scroll) */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
            marginLeft: '-1100px',
          }}
        >
          {TRIPLED_ROW_2.map((card, idx) => (
            <Tile key={`r2-${idx}`} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
