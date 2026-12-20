import React, { useCallback, useEffect, useRef, useState } from 'react';

interface CliTypewriterProps {
  text: string;
  delayMs?: number;
  charMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const CliTypewriter: React.FC<CliTypewriterProps> = ({
  text,
  delayMs = 420,
  charMs = 28,
  className = '',
  style,
}) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const timerRef = useRef<number | null>(null);
  const startTimerRef = useRef<number | null>(null);

  const startTyping = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);

    setCount(0);
    setDone(false);

    startTimerRef.current = window.setTimeout(() => {
      let current = 0;
      timerRef.current = window.setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= text.length) {
          if (timerRef.current !== null) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
          }
          setDone(true);
        }
      }, charMs);
    }, delayMs);
  }, [text, delayMs, charMs]);

  useEffect(() => {
    startTyping();
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      if (startTimerRef.current !== null) window.clearTimeout(startTimerRef.current);
    };
  }, [startTyping]);

  const typed = text.slice(0, count);

  return (
    <p
      aria-label={text}
      onClick={startTyping}
      title="Click to replay CLI print"
      className={`relative cursor-pointer ${className}`}
      style={style}
    >
      {/* Invisible placeholder locks exact bounding box so layout never jumps */}
      <span aria-hidden="true" className="opacity-0 select-none">
        <span className="font-mono mr-1">&gt;_</span>
        {text}
      </span>

      {/* Live CLI output */}
      <span aria-hidden="true" className="absolute inset-0">
        <span
          className="font-mono font-semibold mr-1.5"
          style={{
            background: 'linear-gradient(135deg, #FF7AE8 0%, #B600A8 55%, #BE4C00 100%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          &gt;_
        </span>
        <span>{typed}</span>
        <span
          className={`inline-block align-middle ml-1 rounded-[1px] mq-blink ${
            done ? 'opacity-70' : 'opacity-100'
          }`}
          style={{
            width: '0.45em',
            height: '0.95em',
            background: 'linear-gradient(180deg, #D7E2EA 0%, #B600A8 100%)',
          }}
        />
      </span>
    </p>
  );
};
