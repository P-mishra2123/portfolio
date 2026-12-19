import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

interface ScrambleHeadingProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

const GLYPHS = ['#', '_', '/', '0', '1', '$', '*', '%', '>', '=', '+', '^', '[', ']'];

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

export const ScrambleHeading: React.FC<ScrambleHeadingProps> = ({
  text,
  className = '',
  style,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const timerRef = useRef<number | null>(null);
  const isRunningRef = useRef(false);

  const [chars, setChars] = useState<string[]>(() => text.split(''));
  const [lockedCount, setLockedCount] = useState<number>(text.length);
  const [isDecoding, setIsDecoding] = useState(false);

  const runDecode = useCallback(() => {
    if (isRunningRef.current) return;
    isRunningRef.current = true;
    setIsDecoding(true);
    setLockedCount(0);

    const targetChars = text.split('');
    const totalFrames = targetChars.length * 4 + 6;
    let frame = 0;

    // Immediately show an initial scrambled frame
    setChars(targetChars.map((ch) => (ch === ' ' ? ' ' : randomGlyph())));

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    timerRef.current = window.setInterval(() => {
      frame += 1;
      const nextLocked = Math.min(
        targetChars.length,
        Math.floor(frame / 4)
      );

      setLockedCount(nextLocked);
      setChars(
        targetChars.map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < nextLocked) return ch;
          // Slightly slow down scramble right before lock for crisp snap
          if (idx === nextLocked && frame % 2 === 0) return ch;
          return randomGlyph();
        })
      );

      if (frame >= totalFrames || nextLocked >= targetChars.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setChars(targetChars);
        setLockedCount(targetChars.length);
        setIsDecoding(false);
        isRunningRef.current = false;
      }
    }, 34);
  }, [text]);

  useEffect(() => {
    if (isInView) {
      runDecode();
    }
  }, [isInView, runDecode]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <h2
      ref={ref}
      aria-label={text}
      onMouseEnter={runDecode}
      className={`cursor-pointer select-none ${className}`}
      style={style}
    >
      <span aria-hidden="true" className="relative inline-flex items-baseline justify-center">
        {text.split('').map((targetChar, idx) => {
          const isLocked = idx < lockedCount;
          const isCurrent = isDecoding && idx === lockedCount;
          const displayChar = chars[idx] ?? targetChar;

          return (
            <span
              key={idx}
              className="relative inline-block"
              style={{
                whiteSpace: targetChar === ' ' ? 'pre' : undefined,
              }}
            >
              {/* Invisible width-locking placeholder prevents jitter */}
              <span className="opacity-0">{targetChar}</span>
              <span
                className="absolute inset-0 flex items-center justify-center transition-all duration-150"
                style={{
                  color: isCurrent
                    ? '#B600A8'
                    : isLocked
                      ? '#0C0C0C'
                      : '#7621B0',
                  opacity: isLocked ? 1 : isCurrent ? 1 : 0.78,
                  transform: isCurrent
                    ? 'translateY(-4px) scale(1.06)'
                    : 'translateY(0px) scale(1)',
                  textShadow: isCurrent
                    ? '0 8px 22px rgba(182, 0, 168, 0.35)'
                    : 'none',
                  fontFamily: isLocked
                    ? undefined
                    : 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                  fontSize: isLocked ? undefined : '0.82em',
                }}
              >
                {displayChar}
              </span>
            </span>
          );
        })}
        {/* Subtle terminal cursor during active decode */}
        <span
          className="absolute left-full ml-1.5 bottom-[0.1em] rounded-sm transition-opacity duration-200 pointer-events-none"
          style={{
            width: '0.09em',
            height: '0.78em',
            background: 'linear-gradient(180deg, #B600A8 0%, #BE4C00 100%)',
            opacity: isDecoding ? 1 : 0,
          }}
        />
      </span>
    </h2>
  );
};
