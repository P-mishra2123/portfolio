import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { HeroRoleCapsule } from './HeroRoleCapsule';
import { HeroFrameSequence } from './HeroFrameSequence';
import { CliTypewriter } from './CliTypewriter';
import { PROFILE } from '../data/profile';

interface HeroSectionProps {
  onContactClick?: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  const scrollRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={scrollRef}
      className="relative h-[145vh] w-full bg-[#0C0C0C] select-none"
      style={{ overflowX: 'clip' }}
    >
      {/* Sticky full-viewport Hero stage locked to 100svh for mobile stability */}
      <div className="sticky top-0 flex flex-col justify-between h-[100svh] w-full overflow-hidden bg-[#0C0C0C]">
        {/* Ambient studio backlight behind heading & portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 42% at 50% 48%, rgba(187, 204, 215, 0.09) 0%, rgba(118, 33, 176, 0.07) 48%, transparent 78%)',
          }}
        />

        {/* Hero portrait layer sits ABOVE the main heading (z-30 > z-20) */}
        <HeroFrameSequence progress={scrollYProgress} />

        {/* Top area: Navbar (z-40 clickable) + Massive Heading (z-20 behind portrait) */}
        <div className="relative flex flex-col w-full flex-shrink-0">
          <FadeIn delay={0} y={-20} as="nav" className="relative z-40 w-full px-4 sm:px-6 md:px-10 pt-5 md:pt-7">
            <div className="flex items-center justify-between w-full">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={
                    link.label === 'Contact' && onContactClick
                      ? (e) => {
                          e.preventDefault();
                          onContactClick();
                        }
                      : undefined
                  }
                  className="text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </FadeIn>

          <div className="relative z-20 w-full overflow-hidden px-2 sm:px-4 md:px-6 mt-4 sm:mt-3 md:-mt-2">
            <FadeIn delay={0.15} y={40}>
              <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.8vw] sm:text-[11.2vw] md:text-[11.6vw] lg:text-[12vw] drop-shadow-[0_8px_30px_rgba(0,0,0,0.75)]">
                Hi, i&rsquo;m {PROFILE.firstName}
              </h1>
            </FadeIn>
          </div>
        </div>

        {/* Bottom dock (z-40 above portrait): Tagline · 3D interactive role capsule · Contact Me */}
        <div className="relative z-40 flex-shrink-0 flex flex-col gap-3.5 sm:gap-5 lg:gap-0 px-4 sm:px-6 md:px-10 pb-5 sm:pb-7 md:pb-9">
          {/* Mobile/tablet: standalone capsule row clearly above bottom bar */}
          <div className="flex justify-center lg:hidden">
            <FadeIn delay={0.55} y={20} className="w-full flex justify-center">
              <HeroRoleCapsule />
            </FadeIn>
          </div>

          <div className="flex items-end lg:items-center justify-between gap-3 sm:gap-4 w-full">
            <FadeIn delay={0.35} y={20} className="flex-shrink-0">
              <CliTypewriter
                text={PROFILE.tagline}
                className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[165px] sm:max-w-[240px] lg:max-w-[250px] xl:max-w-[290px] drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
                style={{ fontSize: 'clamp(0.7rem, 1.15vw, 1.25rem)' }}
              />
            </FadeIn>

            {/* Desktop: capsule centered neatly inside the bottom bar */}
            <div className="hidden lg:flex flex-1 justify-center px-4">
              <FadeIn delay={0.55} y={20} className="w-full flex justify-center">
                <HeroRoleCapsule />
              </FadeIn>
            </div>

            <FadeIn delay={0.5} y={20} className="flex-shrink-0">
              <ContactButton onClick={onContactClick} />
            </FadeIn>
          </div>
        </div>

        {/* Subtle hairline progress indicator across bottom edge of Hero */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: progressScale,
            transformOrigin: 'left center',
            background:
              'linear-gradient(90deg, #7621B0 0%, #B600A8 55%, #BE4C00 100%)',
          }}
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] z-30 opacity-85"
        />
      </div>
    </section>
  );
};
