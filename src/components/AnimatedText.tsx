import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface CharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const AnimatedChar: React.FC<CharProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 inline-block"
      >
        {char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = useMemo(() => {
    const rawWords = text.split(' ');
    let charIndex = 0;
    const totalChars = text.length;

    return rawWords.map((word, wordIdx) => {
      const chars = word.split('').map((char) => {
        const start = charIndex / totalChars;
        const end = (charIndex + 1) / totalChars;
        charIndex += 1;
        return { char, start, end, key: `${wordIdx}-${charIndex}` };
      });
      // Account for the space after each word except the last
      if (wordIdx < rawWords.length - 1) {
        charIndex += 1;
      }
      return { word, chars, key: `word-${wordIdx}` };
    });
  }, [text]);

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((wordObj, wIdx) => (
        <React.Fragment key={wordObj.key}>
          <span className="inline-block whitespace-nowrap">
            {wordObj.chars.map((charObj) => (
              <AnimatedChar
                key={charObj.key}
                char={charObj.char}
                progress={scrollYProgress}
                range={[charObj.start, charObj.end]}
              />
            ))}
          </span>
          {wIdx < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </p>
  );
};
