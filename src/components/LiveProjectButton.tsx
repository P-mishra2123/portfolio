import React from 'react';

interface LiveProjectButtonProps {
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href = '#projects',
  external = false,
  onClick,
  className = '',
  label = 'Live Project',
}) => {
  const baseClasses = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base transition-colors duration-200 hover:bg-[#D7E2EA]/10 whitespace-nowrap cursor-pointer select-none ${className}`;

  if (onClick && !external) {
    return (
      <button type="button" onClick={onClick} className={baseClasses}>
        {label}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={baseClasses}
    >
      {label}
    </a>
  );
};
