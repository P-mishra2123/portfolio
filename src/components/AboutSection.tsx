import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { SplitShimmerHeading } from './SplitShimmerHeading';
import { Magnet } from './Magnet';
import { ABOUT_TEXT, QUICK_STATS } from '../data/profile';

interface AboutSectionProps {
  onContactClick?: () => void;
}

interface ScatteredObject {
  src: string;
  alt: string;
  posClass: string;
  glow: string;
  xRange: [number, number];
  yRange: [number, number];
  rotateRange: [number, number];
}

const PERSONAL_OBJECTS: ScatteredObject[] = [
  {
    src: `${import.meta.env.BASE_URL}images/about-bug.png`,
    alt: '3D magnifying glass inspecting a glowing robotic bug',
    posClass:
      'top-[3%] sm:top-[8%] left-[3%] md:left-[3.5%] w-[84px] sm:w-[175px] md:w-[215px] lg:w-[245px] opacity-55 sm:opacity-100',
    glow: 'rgba(182, 0, 168, 0.24)',
    // Travels from upper-left down toward lower-left
    xRange: [-10, 46],
    yRange: [-40, 340],
    rotateRange: [-11, 12],
  },
  {
    src: `${import.meta.env.BASE_URL}images/about-coffee.png`,
    alt: '3D obsidian developer coffee mug with glowing steam',
    posClass:
      'bottom-[3%] sm:bottom-auto sm:top-[68%] left-[4%] sm:left-[7%] md:left-[9%] w-[78px] sm:w-[155px] md:w-[190px] lg:w-[215px] opacity-55 sm:opacity-100',
    glow: 'rgba(190, 76, 0, 0.2)',
    // Travels from lower-left up toward upper-left
    xRange: [28, -42],
    yRange: [40, -350],
    rotateRange: [9, -10],
  },
  {
    src: `${import.meta.env.BASE_URL}images/about-automation.png`,
    alt: '3D coding laptop with robot hand automating tests',
    posClass:
      'top-[3%] sm:top-[18%] right-[3%] sm:right-[6%] md:right-[8%] w-[88px] sm:w-[180px] md:w-[225px] lg:w-[255px] opacity-55 sm:opacity-100',
    glow: 'rgba(118, 33, 176, 0.28)',
    // Travels from upper-right down toward lower-right
    xRange: [-24, 38],
    yRange: [-50, 310],
    rotateRange: [8, -11],
  },
  {
    src: `${import.meta.env.BASE_URL}images/about-code.png`,
    alt: '3D beveled code brackets icon',
    posClass:
      'bottom-[3%] sm:bottom-auto sm:top-[74%] right-[3%] md:right-[3.5%] w-[82px] sm:w-[165px] md:w-[205px] lg:w-[235px] opacity-55 sm:opacity-100',
    glow: 'rgba(187, 204, 215, 0.22)',
    // Travels from lower-right up toward upper-right
    xRange: [18, -50],
    yRange: [50, -370],
    rotateRange: [-13, 10],
  },
];

interface ScrollObjectProps {
  obj: ScatteredObject;
  progress: MotionValue<number>;
}

const ScrollPositionedObject: React.FC<ScrollObjectProps> = ({
  obj,
  progress,
}) => {
  const x = useTransform(progress, [0, 1], obj.xRange);
  const y = useTransform(progress, [0, 1], obj.yRange);
  const rotate = useTransform(progress, [0, 1], obj.rotateRange);

  return (
    <motion.div
      style={{ x, y, rotate, willChange: 'transform' }}
      className={`absolute z-10 pointer-events-auto select-none ${obj.posClass}`}
    >
      <Magnet
        padding={85}
        strength={6}
        activeTransition="transform 0.25s ease-out"
        inactiveTransition="transform 0.6s ease-in-out"
        wrapperClassName="w-full"
        innerClassName="w-full"
      >
        <div className="transition-transform duration-300 hover:scale-110">
          <img
            src={obj.src}
            alt={obj.alt}
            loading="lazy"
            className="w-full h-auto object-contain block"
            style={{
              filter: `drop-shadow(0 20px 30px rgba(0, 0, 0, 0.72)) drop-shadow(0 0 26px ${obj.glow})`,
            }}
            draggable={false}
          />
        </div>
      </Magnet>
    </motion.div>
  );
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-28 sm:py-24 overflow-hidden"
    >
      {/* Asymmetrically scattered 3D icons that trade places on scroll (no auto-floating) */}
      {PERSONAL_OBJECTS.map((obj) => (
        <ScrollPositionedObject
          key={obj.src}
          obj={obj}
          progress={scrollYProgress}
        />
      ))}

      {/* Main centered content */}
      <div className="relative z-20 flex flex-col items-center gap-12 sm:gap-16 md:gap-20 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <SplitShimmerHeading
            text="About me"
            className="font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          />

          <AnimatedText
            text={ABOUT_TEXT}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[600px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        {/* Verified snapshot strip */}
        <FadeIn delay={0.15} y={20} className="w-full max-w-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {QUICK_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#D7E2EA]/15 bg-[#121215]/80 backdrop-blur-sm px-4 py-4 text-center"
              >
                <div className="text-[#D7E2EA] font-bold uppercase tracking-tight text-lg sm:text-xl leading-none">
                  {stat.value}
                </div>
                <div className="text-[#D7E2EA]/55 font-light text-xs mt-1.5 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <div id="contact">
          <FadeIn delay={0.2} y={20}>
            <ContactButton onClick={onContactClick} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
