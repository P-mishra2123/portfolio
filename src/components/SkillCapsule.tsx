import React, { useRef, useState } from 'react';

interface SkillCapsuleProps {
  label: string;
}

export const SkillCapsule: React.FC<SkillCapsuleProps> = ({ label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 26;
    const rotateX = (0.5 - y) * 22;

    setTilt({
      rx: rotateX,
      ry: rotateY,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <span
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-flex items-center justify-center rounded-full px-3 py-1.5 text-[11px] font-medium select-none cursor-pointer"
      style={{
        transformStyle: 'preserve-3d',
        transform: hovered
          ? `perspective(420px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px) scale(1.07)`
          : 'perspective(420px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
        transition: hovered
          ? 'transform 0.08s ease-out, box-shadow 0.2s ease-out, background-color 0.2s ease-out, color 0.2s ease-out, border-color 0.2s ease-out'
          : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease-out, background-color 0.25s ease-out, color 0.25s ease-out, border-color 0.25s ease-out',
        backgroundColor: hovered ? '#0C0C0C' : 'rgba(12, 12, 12, 0.03)',
        color: hovered ? '#FFFFFF' : 'rgba(12, 12, 12, 0.85)',
        border: hovered
          ? '1px solid rgba(182, 0, 168, 0.7)'
          : '1px solid rgba(12, 12, 12, 0.16)',
        boxShadow: hovered
          ? '0 5px 0 0 #2A1230, 0 12px 22px -6px rgba(118, 33, 176, 0.48), 0 6px 14px -4px rgba(12, 12, 12, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.28)'
          : '0 1px 0 0 rgba(12, 12, 12, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
        willChange: 'transform',
        zIndex: hovered ? 10 : 1,
      }}
    >
      {/* Clipped sheen layer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
      >
        <span
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.32) 0%, rgba(182, 0, 168, 0.22) 38%, rgba(190, 76, 0, 0.12) 65%, transparent 82%)`,
          }}
        />
        <span
          className="absolute inset-x-2 top-0 h-px rounded-full transition-opacity duration-200"
          style={{
            opacity: hovered ? 0.75 : 0,
            background:
              'linear-gradient(90deg, transparent, rgba(215, 226, 234, 0.9), transparent)',
          }}
        />
      </span>
      <span
        className="relative z-10"
        style={{
          transform: hovered ? 'translateZ(10px)' : 'translateZ(0px)',
          transition: 'transform 0.2s ease-out',
        }}
      >
        {label}
      </span>
    </span>
  );
};
