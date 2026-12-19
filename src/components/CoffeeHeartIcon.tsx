import React from 'react';
import { motion } from 'framer-motion';

interface CoffeeHeartIconProps {
  className?: string;
}

export const CoffeeHeartIcon: React.FC<CoffeeHeartIconProps> = ({
  className = 'w-5 h-5',
}) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`inline-block align-middle overflow-visible ${className}`}
    >
      <defs>
        <linearGradient id="ch-heart-grad" x1="10" y1="2" x2="22" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9CEE" />
          <stop offset="55%" stopColor="#B600A8" />
          <stop offset="100%" stopColor="#BE4C00" />
        </linearGradient>
        <linearGradient id="ch-cup-grad" x1="6" y1="15" x2="23" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D7E2EA" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#7C8594" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Delicate floating steam curls wrapping the rising heart */}
      <motion.path
        d="M11 14C10 12 11.4 10.6 10.6 8.8"
        stroke="#BBCCD7"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={{ opacity: 0.25, y: 1 }}
        animate={{ opacity: [0.25, 0.8, 0.25], y: [1, -1.5, 1] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M21 14C22 12 20.6 10.6 21.4 8.8"
        stroke="#BBCCD7"
        strokeWidth="1.2"
        strokeLinecap="round"
        initial={{ opacity: 0.25, y: 1 }}
        animate={{ opacity: [0.25, 0.8, 0.25], y: [1, -1.5, 1] }}
        transition={{ duration: 2.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Glowing pulsing heart rising from the cup */}
      <motion.path
        d="M16 12.6C16 12.6 11.5 9.8 11.5 6.8C11.5 5.2 12.7 4 14.2 4C15 4 15.6 4.4 16 5C16.4 4.4 17 4 17.8 4C19.3 4 20.5 5.2 20.5 6.8C20.5 9.8 16 12.6 16 12.6Z"
        fill="url(#ch-heart-grad)"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={{ scale: [1, 1.16, 1], y: [0, -1, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Cute ceramic coffee cup body */}
      <path
        d="M7 15.5H21.5V21C21.5 24.6 18.6 27.5 15 27.5H13.5C9.9 27.5 7 24.6 7 21V15.5Z"
        fill="url(#ch-cup-grad)"
      />
      {/* Coffee surface inside cup */}
      <ellipse cx="14.25" cy="15.5" rx="7.25" ry="1.8" fill="#5A331C" />
      <ellipse cx="14.25" cy="15.5" rx="5.2" ry="1" fill="#A86B3E" fillOpacity="0.65" />

      {/* Cup handle */}
      <path
        d="M21.5 17.5H23.2C24.9 17.5 26.2 18.8 26.2 20.4C26.2 22 24.9 23.3 23.2 23.3H21.2"
        stroke="url(#ch-cup-grad)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Saucer */}
      <path
        d="M6.5 29H22.2"
        stroke="#BBCCD7"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Tiny warm blush sparkle */}
      <motion.circle
        cx="11.2"
        cy="20.6"
        r="1.1"
        fill="#FF9CEE"
        animate={{ opacity: [0.3, 0.85, 0.3] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
};
