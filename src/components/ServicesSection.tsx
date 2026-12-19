import React from 'react';
import { FadeIn } from './FadeIn';
import { SkillCapsule } from './SkillCapsule';
import { ScrambleHeading } from './ScrambleHeading';
import { EDUCATION, SKILL_GROUPS } from '../data/profile';

interface ExpertiseItem {
  number: string;
  tag?: string;
  name: string;
  description: string;
  highlights?: string[];
}

const ITEMS: ExpertiseItem[] = [
  {
    number: '01',
    tag: 'Core Craft',
    name: 'UI & Web Automation',
    description:
      'Scalable browser automation with Python, Selenium, Robot Framework, and Pytest—plus Virtuoso-to-Conductor migration using AI-assisted JavaScript & Playwright (via Claude Code) with hands-on debugging, POM, Shadow DOM, and custom XPath strategies.',
  },
  {
    number: '02',
    tag: 'Core Craft',
    name: 'Mobile Automation (Android & iOS)',
    description:
      'End-to-end native and Flutter hybrid mobile automation using Appium, Appium Flutter Library, Appium Inspector, and Robot Framework—covering functional workflows, in-app API validations, and performance checks across devices.',
  },
  {
    number: '03',
    tag: 'Core Craft',
    name: 'API, Backend & Performance',
    description:
      'REST API test suites in Postman and Python Requests, SQL query execution and backend data verification, Selenium Grid cross-browser runs, and JMeter performance/load testing integrated with Jenkins CI/CD pipelines.',
  },
  {
    number: '04',
    tag: 'FNZ Technology · Feb 2026 – Present · Gurugram',
    name: 'Software Test Analyst',
    description:
      'FNZ Wealth Management Transformation Program covering FX Payments, Transfers Management, and Client Onboarding—end-to-end validation, API/backend & SQL verification, Virtuoso journeys, and GitHub PR workflows.',
    highlights: [
      'Contributed ~25% of the team’s Virtuoso-to-Conductor migration (JavaScript & Playwright)',
      'Leveraged Claude Code for script updates with hands-on debugging of runtime scenarios',
      'Built reusable Login & Overview extraction utilities + functional peer reviews',
    ],
  },
  {
    number: '05',
    tag: 'VVDN Technologies · Jun 2022 – Feb 2026 · Noida',
    name: 'Senior QA Automation Engineer',
    description:
      'Progressed from QA Intern & QA Automation Engineer (3 yrs 9 mos). Migrated EWS to Extreme AutoIQ with modular KeywordsBase, Singleton, WebElementHandler, AutoActions & CommonValidation architecture.',
    highlights: [
      '80%+ regression & UI automated · 50% less manual effort · 100% critical API validation',
      '95%+ test coverage · 98% bug-free releases · 35% faster Jenkins CI/CD validation · 300+ cases',
      'Companion App V9: 6 crashes / 2.5K+ downloads · 23r5: 39% RDI improvement & 29% quality gain',
    ],
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="expertise"
      className="relative w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 pb-28 sm:pb-36 md:pb-44"
    >
      <div className="max-w-5xl mx-auto">
        <ScrambleHeading
          text="Expertise"
          className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        />

        <div className="flex flex-col">
          {ITEMS.map((item, i) => (
            <FadeIn key={item.number} delay={i * 0.08} y={30}>
              <div
                className="group relative flex items-start sm:items-center gap-4 sm:gap-10 md:gap-16 py-7 sm:py-10 md:py-12 px-2 sm:px-6 -mx-2 sm:-mx-6 rounded-2xl transition-all duration-300 cursor-default hover:bg-gradient-to-r hover:from-[#B600A8]/[0.05] hover:via-[#7621B0]/[0.03] hover:to-transparent"
                style={{
                  borderTop:
                    i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
                  borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
                }}
              >
                {/* Animated gradient underline on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 right-0 bottom-[-1px] h-[2px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #B600A8 0%, #7621B0 55%, #BE4C00 100%)',
                  }}
                />

                <span
                  className="expertise-number font-black leading-none flex-shrink-0 tabular-nums origin-left will-change-transform"
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                >
                  {item.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-2.5 pt-1 sm:pt-0">
                  {item.tag && (
                    <span className="text-[#0C0C0C]/50 font-medium uppercase tracking-widest text-[11px] sm:text-xs transition-all duration-300 group-hover:text-[#B600A8] group-hover:translate-x-2">
                      {item.tag}
                    </span>
                  )}
                  <h3
                    className="expertise-title font-medium uppercase leading-tight will-change-transform"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-[#0C0C0C]/65 font-light leading-relaxed max-w-2xl transition-all duration-300 group-hover:text-[#0C0C0C] group-hover:translate-x-2"
                    style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.15rem)' }}
                  >
                    {item.description}
                  </p>
                  {item.highlights && (
                    <ul className="mt-1.5 flex flex-col gap-1.5 max-w-2xl transition-transform duration-300 group-hover:translate-x-2">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="text-[#0C0C0C]/75 font-normal text-xs sm:text-sm leading-snug flex items-start gap-2 transition-colors duration-300 group-hover:text-[#0C0C0C]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0C0C0C] flex-shrink-0 transition-all duration-300 group-hover:scale-125 group-hover:bg-[#B600A8] group-hover:shadow-[0_0_8px_rgba(182,0,168,0.65)]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Compact Tech Stack & Education strip */}
        <FadeIn delay={0.1} y={24}>
          <div className="mt-16 sm:mt-20 pt-12 border-t border-[#0C0C0C]/15 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2">
              <h4 className="text-[#0C0C0C] font-bold uppercase tracking-widest text-xs mb-5">
                Technical Stack
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <div className="text-[#0C0C0C]/55 text-xs font-medium uppercase tracking-wider mb-2">
                      {group.category}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <SkillCapsule key={skill} label={skill} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[#0C0C0C] font-bold uppercase tracking-widest text-xs mb-5">
                Education &amp; Courses
              </h4>
              <div className="text-[#0C0C0C] font-semibold text-base leading-snug">
                {EDUCATION.degree}
              </div>
              <div className="text-[#0C0C0C]/65 text-sm font-light mt-1">
                {EDUCATION.college}
              </div>
              <div className="text-[#0C0C0C]/55 text-xs font-light mt-0.5">
                {EDUCATION.university} · {EDUCATION.period}
              </div>

              <div className="mt-6">
                <div className="text-[#0C0C0C]/55 text-xs font-medium uppercase tracking-wider mb-2">
                  Completed Courses
                </div>
                <ul className="flex flex-col gap-1.5">
                  {EDUCATION.courses.map((course) => (
                    <li
                      key={course}
                      className="text-[#0C0C0C]/80 text-xs sm:text-sm font-light flex items-start gap-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0C0C0C]/50 flex-shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
