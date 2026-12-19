import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { SplitShimmerHeading } from './SplitShimmerHeading';
import { PROFILE } from '../data/profile';

interface ProjectAccent {
  primary: string;
  secondary: string;
  border: string;
  glow: string;
  tint: string;
  badgeBg: string;
  badgeText: string;
  gradientText: string;
}

interface ProjectData {
  number: string;
  name: string;
  category: string;
  visualTag: string;
  summary: string;
  techStack: string[];
  metrics: { value: string; label: string }[];
  heroImage: string;
  buttonLabel: string;
  href?: string;
  external?: boolean;
  accent: ProjectAccent;
}

const PROJECTS: ProjectData[] = [
  {
    number: '01',
    name: 'Workspace Automation',
    category: 'VVDN · EWS / Extreme AutoIQ',
    visualTag: 'Enterprise Cloud · Shadow DOM',
    summary:
      'Automated enterprise cloud workspace workflows across ExtremeCloud IQ / XIQ, ZTNA, NVO, and SD-WAN—accounts, onboarding, sites/groups/floors, licensing, audit logs, alert rules, and Shadow DOM handling with UI/API sync.',
    techStack: ['Python', 'Selenium', 'Robot Framework', 'Pytest', 'REST API', 'Jenkins'],
    metrics: [
      { value: '80%+', label: 'Regression Automated' },
      { value: '50%', label: 'Less Manual Effort' },
      { value: '35%', label: 'Faster CI Validation' },
    ],
    heroImage: `${import.meta.env.BASE_URL}images/project-ews.jpg`,
    buttonLabel: 'Discuss Case',
    accent: {
      primary: '#B600A8',
      secondary: '#7621B0',
      border: 'rgba(182, 0, 168, 0.55)',
      glow: 'rgba(182, 0, 168, 0.24)',
      tint: 'rgba(182, 0, 168, 0.14)',
      badgeBg: 'rgba(182, 0, 168, 0.16)',
      badgeText: '#F5B8EE',
      gradientText: 'linear-gradient(135deg, #FFFFFF 0%, #F5B8EE 48%, #B600A8 100%)',
    },
  },
  {
    number: '02',
    name: 'Companion Mobile QA',
    category: 'VVDN · Android & iOS Hybrid',
    visualTag: 'Native & Flutter Hybrid QA',
    summary:
      'Automated native and Flutter hybrid mobile workflows for ExtremeCloud IQ Companion Mobile using Appium and Python across devices—with in-app API validations, performance analysis, and defect root-cause collaboration.',
    techStack: ['Python', 'Appium', 'Flutter Library', 'Appium Inspector', 'Robot Framework'],
    metrics: [
      { value: '6 / 2.5K+', label: 'V9 Crashes / Downloads' },
      { value: '+39%', label: 'RDI Improvement (23r5)' },
      { value: '+29%', label: 'Quality Increase' },
    ],
    heroImage: `${import.meta.env.BASE_URL}images/project-mobile.jpg`,
    buttonLabel: 'Discuss Case',
    accent: {
      primary: '#BE4C00',
      secondary: '#B600A8',
      border: 'rgba(224, 118, 42, 0.58)',
      glow: 'rgba(190, 76, 0, 0.24)',
      tint: 'rgba(190, 76, 0, 0.14)',
      badgeBg: 'rgba(190, 76, 0, 0.18)',
      badgeText: '#FFD1AE',
      gradientText: 'linear-gradient(135deg, #FFFFFF 0%, #FFD1AE 48%, #E0762A 100%)',
    },
  },
  {
    number: '03',
    name: 'API Automation Framework',
    category: 'Open Source · GitHub',
    visualTag: 'Public Python Repository',
    summary:
      'Designed and published a modular, data-driven Python REST API automation framework featuring structured error handling, integrated reporting, reusable request layers, and local-to-CI extensibility.',
    techStack: ['Python', 'Requests', 'Pytest', 'Data-Driven', 'Reporting', 'GitHub'],
    metrics: [
      { value: '100%', label: 'Critical API Sync' },
      { value: 'Data', label: 'Driven Design' },
      { value: 'CI/CD', label: 'Ready & Public' },
    ],
    heroImage: `${import.meta.env.BASE_URL}images/project-api.jpg`,
    buttonLabel: 'View GitHub',
    href: PROFILE.apiRepo,
    external: true,
    accent: {
      primary: '#9D7BFF',
      secondary: '#BBCCD7',
      border: 'rgba(157, 123, 255, 0.58)',
      glow: 'rgba(118, 33, 176, 0.28)',
      tint: 'rgba(157, 123, 255, 0.14)',
      badgeBg: 'rgba(157, 123, 255, 0.16)',
      badgeText: '#DDD3FF',
      gradientText: 'linear-gradient(135deg, #FFFFFF 0%, #D7E2EA 48%, #9D7BFF 100%)',
    },
  },
];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onContactClick?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
  onContactClick,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index / totalCards;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);
  const { accent } = project;

  return (
    <div className="mb-8 last:mb-0 sm:mb-0 sm:h-[88vh] flex items-start justify-center sm:sticky sm:top-20 md:top-28">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
          borderColor: accent.border,
          boxShadow: `0 28px 80px -24px ${accent.glow}, 0 18px 40px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
          backgroundImage: `radial-gradient(circle at 12% 8%, ${accent.tint}, transparent 42%), radial-gradient(circle at 88% 92%, ${accent.tint}, transparent 46%)`,
        }}
        className="group relative w-full max-w-6xl rounded-[28px] sm:rounded-[48px] md:rounded-[56px] border-2 bg-[#0F0F13] p-4 sm:p-6 md:p-8 overflow-hidden transition-shadow duration-500"
      >
        {/* Top luminous hairline highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-[2px] rounded-full opacity-90"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent.primary}, ${accent.secondary}, transparent)`,
          }}
        />

        {/* Top row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-5 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="font-black leading-none tabular-nums transition-transform duration-300 group-hover:scale-105"
              style={{
                fontSize: 'clamp(3rem, 9.5vw, 122px)',
                backgroundImage: accent.gradientText,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: `drop-shadow(0 8px 24px ${accent.glow})`,
              }}
            >
              {project.number}
            </span>

            <div className="flex flex-col gap-2">
              <span
                className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 font-medium uppercase tracking-[0.16em]"
                style={{
                  fontSize: 'clamp(0.62rem, 0.95vw, 0.78rem)',
                  backgroundColor: accent.badgeBg,
                  color: accent.badgeText,
                  border: `1px solid ${accent.border}`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: accent.primary,
                    boxShadow: `0 0 8px ${accent.primary}`,
                  }}
                />
                {project.category}
              </span>
              <h3
                className="text-white font-semibold uppercase leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.35vw, 2.2rem)' }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          {project.external ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 w-full sm:w-auto px-6 py-2.5 sm:px-9 sm:py-3.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              style={{
                borderColor: accent.primary,
                background: `linear-gradient(135deg, ${accent.tint}, rgba(12,12,15,0.6))`,
                boxShadow: `0 0 24px -6px ${accent.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
              }}
            >
              <span>{project.buttonLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 w-full sm:w-auto px-6 py-2.5 sm:px-9 sm:py-3.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white transition-all duration-300 hover:scale-[1.04] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              style={{
                borderColor: accent.primary,
                background: `linear-gradient(135deg, ${accent.tint}, rgba(12,12,15,0.6))`,
                boxShadow: `0 0 24px -6px ${accent.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
              }}
            >
              <span>{project.buttonLabel}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Bottom row: Two-column grid (40% highlighted specs / 60% bespoke 3D visual) */}
        <div className="relative z-10 flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5">
          {/* Left column: 2 stacked luminous glass modules */}
          <div className="w-full sm:w-[42%] flex flex-col gap-3 sm:gap-4 md:gap-5">
            {/* Scope & Architecture */}
            <div
              className="relative w-full rounded-[28px] sm:rounded-[38px] md:rounded-[44px] border border-[#D7E2EA]/20 bg-gradient-to-br from-white/[0.06] via-[#15151B]/90 to-[#101014]/95 p-5 sm:p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-[#D7E2EA]/35"
              style={{ minHeight: 'clamp(140px, 15.5vw, 220px)' }}
            >
              <span
                className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] mb-2.5"
                style={{ color: accent.badgeText }}
              >
                <Layers className="h-3.5 w-3.5" style={{ color: accent.primary }} />
                Scope &amp; Architecture
              </span>
              <p className="text-[#E6EEF4]/90 font-light text-xs sm:text-sm leading-relaxed">
                {project.summary}
              </p>
            </div>

            {/* Key Impact Metrics + Tech Stack */}
            <div
              className="w-full rounded-[28px] sm:rounded-[38px] md:rounded-[44px] border border-[#D7E2EA]/20 bg-gradient-to-br from-white/[0.06] via-[#15151B]/90 to-[#101014]/95 p-5 sm:p-6 flex flex-col justify-between overflow-hidden transition-colors duration-300 hover:border-[#D7E2EA]/35"
              style={{ minHeight: 'clamp(170px, 19.5vw, 300px)' }}
            >
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5 items-stretch">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl px-1.5 sm:px-2 py-3 text-center flex flex-col items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 min-w-0"
                    style={{
                      background: `linear-gradient(180deg, ${accent.tint} 0%, rgba(255,255,255,0.025) 100%)`,
                      border: `1px solid ${accent.border}`,
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,0.16)`,
                    }}
                  >
                    <div
                      className="font-black leading-none whitespace-nowrap"
                      style={{
                        fontSize: 'clamp(0.85rem, 1.3vw, 1.2rem)',
                        backgroundImage: accent.gradientText,
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {m.value}
                    </div>
                    <div className="text-[9.5px] sm:text-[10.5px] text-[#D7E2EA]/75 font-light mt-1.5 leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/60 mb-2.5">
                  <Sparkles className="h-3 w-3" style={{ color: accent.primary }} />
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-[#EFF5F9] transition-all duration-200 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.06)',
                        border: '1px solid rgba(215, 226, 234, 0.22)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Bespoke dark-mode 3D render with luminous rim & caption pill */}
          <div
            className="group/visual w-full sm:w-[58%] relative min-h-[190px] sm:min-h-0 overflow-hidden rounded-[24px] sm:rounded-[38px] md:rounded-[44px] bg-[#121215]"
            style={{
              border: `1px solid ${accent.border}`,
              boxShadow: `inset 0 0 40px ${accent.tint}, 0 18px 40px -18px ${accent.glow}`,
            }}
          >
            <img
              src={project.heroImage}
              alt={`${project.name} 3D visual`}
              loading="lazy"
              className="w-full h-[190px] sm:h-full sm:absolute sm:inset-0 object-cover block transition-transform duration-700 ease-out group-hover/visual:scale-[1.05] brightness-110 contrast-[1.06]"
              draggable={false}
            />
            {/* Soft dark bottom scrim for visual polish & floating tag */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(12,12,15,0) 55%, rgba(12,12,15,0.72) 100%)',
              }}
            />
            <span
              className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5 inline-flex items-center gap-2 rounded-full backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white"
              style={{
                backgroundColor: 'rgba(12, 12, 15, 0.68)',
                border: `1px solid ${accent.border}`,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: accent.primary,
                  boxShadow: `0 0 8px ${accent.primary}`,
                }}
              />
              {project.visualTag}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

interface ProjectsSectionProps {
  onContactClick?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onContactClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <div className="max-w-6xl mx-auto">
        <SplitShimmerHeading
          text="Projects"
          className="font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        />

        <div ref={containerRef} className="relative">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
              progress={scrollYProgress}
              onContactClick={onContactClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
