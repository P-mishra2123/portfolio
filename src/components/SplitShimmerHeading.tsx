import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface SplitShimmerHeadingProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const SplitShimmerHeading: React.FC<SplitShimmerHeadingProps> = ({
  text,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const [sweepKey, setSweepKey] = useState(0);
  const [hasSweptOnce, setHasSweptOnce] = useState(false);

  const words = useMemo(() => {
    const rawWords = text.split(' ');
    let idx = 0;
    return rawWords.map((word, wIdx) => {
      const chars = word.split('').map((char) => {
        const charIdx = idx;
        idx += 1;
        return { char, charIdx, key: `${wIdx}-${charIdx}` };
      });
      if (wIdx < rawWords.length - 1) idx += 1;
      return { word, chars, key: `word-${wIdx}` };
    });
  }, [text]);

  const totalChars = text.length;
  const riseEndDelay = totalChars * 0.045 + 0.55;

  useEffect(() => {
    if (!isInView || hasSweptOnce) return;
    const timer = window.setTimeout(() => {
      setHasSweptOnce(true);
      setSweepKey((k) => k + 1);
    }, riseEndDelay * 1000);
    return () => window.clearTimeout(timer);
  }, [isInView, hasSweptOnce, riseEndDelay]);

  const triggerShimmer = () => {
    if (!isInView) return;
    setSweepKey((k) => k + 1);
  };

  return (
    <h2
      ref={ref}
      aria-label={text}
      onMouseEnter={triggerShimmer}
      className={`relative cursor-pointer select-none ${className}`}
      style={style}
    >
      {/* Base split-mask rising metallic characters */}
      <span
        aria-hidden="true"
        className="relative inline-flex flex-wrap items-baseline justify-center gap-x-[0.26em]"
      >
        {words.map((wordObj) => (
          <span
            key={wordObj.key}
            className="inline-flex whitespace-nowrap overflow-hidden py-[0.06em] -my-[0.06em]"
          >
            {wordObj.chars.map((c) => (
              <motion.span
                key={c.key}
                className="hero-heading inline-block will-change-transform"
                initial={{ y: '115%', opacity: 0 }}
                animate={
                  isInView
                    ? { y: '0%', opacity: 1 }
                    : { y: '115%', opacity: 0 }
                }
                transition={{
                  duration: 0.65,
                  delay: c.charIdx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {c.char}
              </motion.span>
            ))}
          </span>
        ))}
      </span>

      {/* Synchronized silver/violet shimmer sweep overlay */}
      {sweepKey > 0 && (
        <motion.span
          key={sweepKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-wrap items-baseline justify-center gap-x-[0.26em]"
          initial={{ backgroundPosition: '150% 50%', opacity: 1 }}
          animate={{ backgroundPosition: '-60% 50%', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.05, ease: [0.25, 0.1, 0.25, 1] }}
          style={{
            backgroundImage:
              'linear-gradient(110deg, transparent 32%, rgba(255, 255, 255, 0.92) 46%, rgba(226, 178, 232, 0.72) 52%, rgba(255, 255, 255, 0.35) 57%, transparent 68%)',
            backgroundSize: '240% 100%',
            backgroundRepeat: 'no-repeat',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {words.map((wordObj) => (
            <span
              key={`shimmer-${wordObj.key}`}
              className="inline-flex whitespace-nowrap py-[0.06em] -my-[0.06em]"
            >
              {wordObj.chars.map((c) => (
                <span key={`shimmer-${c.key}`} className="inline-block">
                  {c.char}
                </span>
              ))}
            </span>
          ))}
        </motion.span>
      )}
    </h2>
  );
};
