import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ROLES = [
  'SR. QA Automation Engineer',
  'Software Test Analyst @ FNZ',
  'Specializing in Quality Engineering',
  'Building scalable Test Automation Frameworks using Python',
  'Selenium, Playwright, Robot Framework and Virtuoso (No-Code/Low-Code)',
  'Experienced in E2E',
  'API, Backend & Integration Testing, CI/CD, Git & GitHub',
  'Agile & Scrum, and AI-Assisted Test Automation.',
];

const INTERVAL_MS = 3000;

export const HeroRoleCapsule: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (hovered) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [hovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(0.9999, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

    setTilt({
      rx: (0.5 - y) * 16,
      ry: (x - 0.5) * 18,
      gx: x * 100,
      gy: y * 100,
    });

    // Scrub sequentially across all phrases based on cursor horizontal position
    const targetIndex = Math.min(ROLES.length - 1, Math.floor(x * ROLES.length));
    setIndex((prev) => (prev === targetIndex ? prev : targetIndex));
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    setHovered(true);
    handleMouseMove(e);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleClick = () => {
    setIndex((prev) => (prev + 1) % ROLES.length);
  };

  const progressPct = ((index + 1) / ROLES.length) * 100;

  return (
    <div className="flex justify-center w-full px-3 sm:px-4">
      <button
        ref={ref}
        type="button"
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`Current highlight: ${ROLES[index]}. Move cursor left or right to scrub through highlights.`}
        className="relative inline-flex flex-col items-center justify-center rounded-full px-5 pt-2.5 pb-3 sm:px-6 sm:pt-3 sm:pb-3.5 w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[440px] xl:max-w-[540px] min-h-[54px] sm:min-h-[60px] cursor-ew-resize select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B600A8]"
        style={{
          transformStyle: 'preserve-3d',
          transform: hovered
            ? `perspective(650px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-3px) scale(1.03)`
            : 'perspective(650px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
          transition: hovered
            ? 'transform 0.08s ease-out, box-shadow 0.2s ease-out'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease-out',
          background:
            'linear-gradient(180deg, rgba(28, 26, 36, 0.96) 0%, rgba(12, 12, 15, 0.98) 100%)',
          border: hovered
            ? '1px solid rgba(182, 0, 168, 0.78)'
            : '1px solid rgba(215, 226, 234, 0.26)',
          boxShadow: hovered
            ? '0 6px 0 0 #260E2E, 0 18px 34px -6px rgba(182, 0, 168, 0.48), 0 10px 22px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.38)'
            : '0 5px 0 0 #1B0F22, 0 14px 28px -8px rgba(118, 33, 176, 0.36), 0 8px 18px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
          willChange: 'transform',
        }}
      >
        {/* Clipped dynamic specular gloss & top bevel */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
        >
          <span
            className="absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: hovered ? 1 : 0.45,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.26) 0%, rgba(182, 0, 168, 0.18) 38%, rgba(190, 76, 0, 0.1) 66%, transparent 82%)`,
            }}
          />
          <span
            className="absolute inset-x-6 top-0 h-px rounded-full"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(215, 226, 234, 0.85), transparent)',
            }}
          />
        </span>

        {/* Main content row */}
        <span className="relative z-10 w-full flex items-center justify-center gap-3">
          {/* Indicator dot */}
          <span
            aria-hidden="true"
            className="relative flex h-2.5 w-2.5 flex-shrink-0 items-center justify-center"
            style={{ transform: 'translateZ(10px)' }}
          >
            <span
              className={`absolute inline-flex h-full w-full rounded-full bg-[#B600A8] opacity-60 ${
                hovered ? '' : 'animate-ping'
              }`}
            />
            <span
              className="relative inline-flex h-2 w-2 rounded-full"
              style={{
                background: hovered
                  ? 'linear-gradient(135deg, #FFFFFF 0%, #FF7AE8 55%, #BE4C00 100%)'
                  : 'linear-gradient(135deg, #FF7AE8 0%, #B600A8 55%, #BE4C00 100%)',
              }}
            />
          </span>

          {/* 3D flipping label */}
          <span
            className="relative flex-1 overflow-hidden min-h-[2rem] sm:min-h-[2.2rem] flex items-center justify-center"
            style={{
              perspective: '480px',
              transform: 'translateZ(12px)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={ROLES[index]}
                initial={{ opacity: 0, y: 10, rotateX: -65 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -10, rotateX: 65 }}
                transition={{
                  duration: hovered ? 0.18 : 0.36,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-center text-[#D7E2EA] font-medium uppercase tracking-[0.11em] text-[10px] sm:text-[11px] md:text-xs leading-snug"
              >
                {ROLES[index]}
              </motion.span>
            </AnimatePresence>
          </span>

          {/* Compact sequence counter */}
          <span
            aria-hidden="true"
            className={`font-mono text-[10px] sm:text-[11px] tabular-nums flex-shrink-0 transition-colors duration-200 ${
              hovered ? 'text-[#E8C5E5]' : 'text-[#D7E2EA]/45'
            }`}
            style={{ transform: 'translateZ(10px)' }}
          >
            0{index + 1}/0{ROLES.length}
          </span>
        </span>

        {/* Hairline scrub track + segmented ticks */}
        <span
          aria-hidden="true"
          className="relative z-10 w-[82%] mt-1.5 flex items-center gap-1"
          style={{ transform: 'translateZ(8px)' }}
        >
          {ROLES.map((role, i) => {
            const isActive = i === index;
            const isPassed = i < index;
            return (
              <span
                key={role}
                className="h-[2.5px] flex-1 rounded-full transition-all duration-200"
                style={{
                  background: isActive
                    ? 'linear-gradient(90deg, #B600A8 0%, #BE4C00 100%)'
                    : isPassed
                      ? 'rgba(215, 226, 234, 0.5)'
                      : 'rgba(215, 226, 234, 0.14)',
                  boxShadow: isActive
                    ? '0 0 8px rgba(182, 0, 168, 0.75)'
                    : 'none',
                  opacity: hovered ? 1 : isActive ? 0.9 : 0.45,
                }}
              />
            );
          })}
        </span>
        {/* Invisible screen-reader progress value */}
        <span className="sr-only">{Math.round(progressPct)}%</span>
      </button>
    </div>
  );
};
